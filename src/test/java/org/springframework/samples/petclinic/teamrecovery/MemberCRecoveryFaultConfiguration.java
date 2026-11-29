package org.springframework.samples.petclinic.teamrecovery;

import java.util.List;
import java.util.concurrent.CopyOnWriteArrayList;
import java.util.concurrent.atomic.AtomicBoolean;
import java.util.concurrent.atomic.AtomicInteger;

import org.aspectj.lang.ProceedingJoinPoint;
import org.aspectj.lang.annotation.Around;
import org.aspectj.lang.annotation.Aspect;
import org.springframework.boot.test.context.TestConfiguration;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.EnableAspectJAutoProxy;
import org.springframework.dao.TransientDataAccessResourceException;
import org.springframework.jdbc.core.JdbcTemplate;
import org.springframework.samples.petclinic.model.Pet;
import org.springframework.transaction.support.TransactionSynchronization;
import org.springframework.transaction.support.TransactionSynchronizationManager;

@TestConfiguration(proxyBeanMethods = false)
@EnableAspectJAutoProxy
class MemberCRecoveryFaultConfiguration {

    @Bean
    PetSaveFault petSaveFault(JdbcTemplate jdbc) {
        return new PetSaveFault(jdbc);
    }

    @Aspect
    static class PetSaveFault {
        static final String PET_NAME = "Phase8RecoveryPet";
        static final String FAILURE_MESSAGE = "Member C test-only Pet repository failure after insert";

        private final JdbcTemplate jdbc;
        private final AtomicBoolean enabled = new AtomicBoolean();
        private final AtomicInteger invocations = new AtomicInteger();
        private final AtomicInteger faults = new AtomicInteger();
        private final List<Observation> observations = new CopyOnWriteArrayList<>();

        PetSaveFault(JdbcTemplate jdbc) {
            this.jdbc = jdbc;
        }

        void setEnabled(boolean active) {
            enabled.set(active);
        }

        boolean isEnabled() {
            return enabled.get();
        }

        int invocations() {
            return invocations.get();
        }

        int faults() {
            return faults.get();
        }

        List<Observation> observations() {
            return List.copyOf(observations);
        }

        @Around(value = "bean(springDataPetRepository) && execution(* save(..)) && args(pet)",
                argNames = "write,pet")
        public Object afterRealSave(ProceedingJoinPoint write, Pet pet) throws Throwable {
            if (!PET_NAME.equals(pet.getName())) {
                return write.proceed();
            }
            invocations.incrementAndGet();
            boolean active = enabled.get();
            if (!TransactionSynchronizationManager.isActualTransactionActive()
                    || !TransactionSynchronizationManager.isSynchronizationActive()) {
                throw new IllegalStateException("Pet repository save was outside the service transaction");
            }
            String transaction = TransactionSynchronizationManager.getCurrentTransactionName();
            Object saved = write.proceed();
            Integer insertedId = pet.getId();
            Integer visibleRows = jdbc.queryForObject(
                    "select count(*) from pets where id = ? and owner_id = ? and name = ?",
                    Integer.class, insertedId, pet.getOwner().getId(), PET_NAME);
            if (insertedId == null || visibleRows == null || visibleRows != 1) {
                throw new IllegalStateException("A real insert was not visible inside the save transaction");
            }
            TransactionSynchronizationManager.registerSynchronization(new TransactionSynchronization() {
                @Override
                public void afterCompletion(int status) {
                    String completion = switch (status) {
                        case STATUS_COMMITTED -> "COMMITTED";
                        case STATUS_ROLLED_BACK -> "ROLLED_BACK";
                        default -> "UNKNOWN";
                    };
                    observations.add(new Observation(transaction, insertedId, visibleRows, active, completion));
                }
            });
            if (active) {
                faults.incrementAndGet();
                throw new TransientDataAccessResourceException(FAILURE_MESSAGE);
            }
            return saved;
        }
    }

    record Observation(String transaction, int insertedId, int rowsVisibleBeforeCompletion,
                       boolean faultEnabled, String completion) {
    }
}
