package org.springframework.samples.petclinic.teamrecovery;

import static org.assertj.core.api.Assertions.assertThat;

import java.io.IOException;
import java.net.ProxySelector;
import java.net.URI;
import java.net.http.HttpClient;
import java.net.http.HttpRequest;
import java.net.http.HttpResponse;
import java.nio.charset.StandardCharsets;
import java.nio.file.Files;
import java.nio.file.Path;
import java.nio.file.StandardOpenOption;
import java.time.Duration;
import java.util.Base64;
import java.util.List;
import java.util.Map;
import java.util.UUID;
import javax.sql.DataSource;

import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.context.SpringBootTest;
import org.springframework.boot.test.web.server.LocalServerPort;
import org.springframework.context.annotation.Import;
import org.springframework.jdbc.core.JdbcTemplate;
import org.springframework.jdbc.datasource.SingleConnectionDataSource;
import org.springframework.samples.petclinic.PetClinicApplication;
import org.springframework.samples.petclinic.model.Pet;
import org.springframework.samples.petclinic.repository.PetRepository;
import org.springframework.samples.petclinic.teamrecovery.MemberCRecoveryFaultConfiguration.Observation;
import org.springframework.samples.petclinic.teamrecovery.MemberCRecoveryFaultConfiguration.PetSaveFault;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.test.annotation.DirtiesContext;
import org.springframework.test.context.ActiveProfiles;
import org.springframework.transaction.support.TransactionSynchronizationManager;
import tools.jackson.databind.JsonNode;
import tools.jackson.databind.json.JsonMapper;

@SpringBootTest(classes = PetClinicApplication.class, webEnvironment = SpringBootTest.WebEnvironment.RANDOM_PORT)
@ActiveProfiles({"h2", "spring-data-jpa", "member-c-recovery"})
@Import(MemberCRecoveryFaultConfiguration.class)
@DirtiesContext
class MemberCAddPetRecoveryTest {

    private static final String BIRTH_DATE = "2020-01-01";
    private static final int OWNER_ID = 1;
    private static final int TYPE_ID = 1;
    private static final String SERVICE_TRANSACTION =
            "org.springframework.samples.petclinic.service.ClinicServiceImpl.savePet";
    private static final String ROUTE = "/petclinic/api/owners/1/pets";
    private static final String TEST_ACCOUNT = "recovery-owner";
    private final JsonMapper json = JsonMapper.builder().build();

    @Autowired JdbcTemplate jdbc;
    @Autowired DataSource dataSource;
    @Autowired PasswordEncoder passwordEncoder;
    @Autowired PetRepository pets;
    @Autowired PetSaveFault fault;
    @LocalServerPort int port;

    @Test
    void rollsBackFailedInsertAndReplaysExactlyOnce() throws Exception {
        String requestedEvidence = System.getProperty("memberc.recovery.evidence", "");
        Path evidence = requestedEvidence.isBlank() ? Files.createTempDirectory("member-c-recovery-")
                : Files.createDirectories(Path.of(requestedEvidence));
        System.out.println("Member C recovery evidence: " + evidence.toAbsolutePath());
        String password = UUID.randomUUID().toString();
        jdbc.update("insert into users(username, password, enabled) values (?, ?, true)",
                TEST_ACCOUNT, passwordEncoder.encode(password));
        jdbc.update("insert into roles(username, role) values (?, 'ROLE_OWNER_ADMIN')", TEST_ACCOUNT);
        String auth = "Basic " + Base64.getEncoder().encodeToString(
                (TEST_ACCOUNT + ":" + password).getBytes(StandardCharsets.UTF_8));
        String requestBody = json.writeValueAsString(Map.of("name", PetSaveFault.PET_NAME, "birthDate", BIRTH_DATE,
                "type", Map.of("id", TYPE_ID, "name", "cat")));
        URI endpoint = URI.create("http://127.0.0.1:" + port + ROUTE);
        HttpRequest request = HttpRequest.newBuilder(endpoint).timeout(Duration.ofSeconds(10))
                .header("Authorization", auth).header("Content-Type", "application/json")
                .POST(HttpRequest.BodyPublishers.ofString(requestBody)).build();
        write(evidence, "request.json", Map.of("method", "POST", "uri", endpoint.toString(),
                "role", "ROLE_OWNER_ADMIN", "body", json.readTree(requestBody)));

        Snapshot initial = snapshot(evidence, "01-initial");
        assertThat(initial.datasource()).startsWith("jdbc:h2:mem:member_c_recovery");
        assertThat(initial.owners()).hasSize(10);
        assertThat(initial.pets()).hasSize(13);
        assertThat(initial.visits()).hasSize(4);
        assertThat(initial.owners().get(0)).containsEntry("ID", OWNER_ID)
                .containsEntry("FIRST_NAME", "George").containsEntry("LAST_NAME", "Franklin");
        assertThat(initial.pets().stream().filter(row -> row.get("OWNER_ID").equals(OWNER_ID)))
                .singleElement().satisfies(row -> assertThat(row).containsEntry("ID", 1).containsEntry("NAME", "Leo"));
        assertThat(initial.intended()).isEmpty();
        assertNoOrphans(initial);

        HttpClient http = HttpClient.newBuilder().proxy(ProxySelector.of(null))
                .version(HttpClient.Version.HTTP_1_1).connectTimeout(Duration.ofSeconds(5)).build();
        fault.setEnabled(true);
        HttpResponse<String> failed = http.send(request, HttpResponse.BodyHandlers.ofString());
        saveResponse(evidence, "failure-response", failed);
        Snapshot failedState = snapshot(evidence, "02-after-failure");
        write(evidence, "failure-transaction.json", fault.observations());
        assertThat(fault.isEnabled()).isTrue();
        assertThat(fault.invocations()).isEqualTo(1);
        assertThat(fault.faults()).isEqualTo(1);
        assertThat(fault.observations()).singleElement().satisfies(observation -> {
            assertThat(observation.transaction()).isEqualTo(SERVICE_TRANSACTION);
            assertThat(observation.insertedId()).isPositive();
            assertThat(observation.rowsVisibleBeforeCompletion()).isEqualTo(1);
            assertThat(observation.faultEnabled()).isTrue();
            assertThat(observation.completion()).isEqualTo("ROLLED_BACK");
        });
        assertThat(failed.statusCode()).isEqualTo(500);
        assertThat(json.readTree(failed.body()).path("title").asText())
                .isEqualTo("TransientDataAccessResourceException");
        assertThat(failedState).isEqualTo(initial);

        fault.setEnabled(false);
        Pet baselinePet = pets.findById(1);
        Snapshot restored = snapshot(evidence, "03-dependency-restored");
        assertThat(baselinePet).isNotNull();
        write(evidence, "dependency-restoration.json", Map.of("faultEnabled", fault.isEnabled(),
                "repositoryFoundPetId", baselinePet.getId(), "repositoryFoundPetName", baselinePet.getName(),
                "writeInvocationsBeforeReplay", fault.invocations()));
        assertThat(fault.isEnabled()).isFalse();
        assertThat(baselinePet.getName()).isEqualTo("Leo");
        assertThat(restored).isEqualTo(initial);
        assertThat(restored.intended()).isEmpty();

        HttpResponse<String> retry = http.send(request, HttpResponse.BodyHandlers.ofString());
        saveResponse(evidence, "retry-response", retry);
        Snapshot finalState = snapshot(evidence, "04-after-one-retry");
        write(evidence, "transactions-final.json", fault.observations());
        assertThat(retry.statusCode()).isEqualTo(201);
        JsonNode created = json.readTree(retry.body());
        int petId = created.path("id").asInt();
        assertThat(petId).isPositive();
        assertThat(retry.headers().firstValue("Location")).contains("/api/pets/" + petId);
        assertThat(created.path("ownerId").asInt()).isEqualTo(OWNER_ID);
        assertThat(created.path("name").asText()).isEqualTo(PetSaveFault.PET_NAME);
        assertThat(created.path("birthDate").asText()).isEqualTo(BIRTH_DATE);
        assertThat(created.path("type").path("id").asInt()).isEqualTo(TYPE_ID);
        assertThat(fault.invocations()).isEqualTo(2);
        assertThat(fault.faults()).isEqualTo(1);
        assertThat(fault.observations()).hasSize(2);
        assertThat(fault.observations().get(1)).isEqualTo(new Observation(SERVICE_TRANSACTION, petId, 1, false, "COMMITTED"));
        assertThat(finalState.owners()).isEqualTo(initial.owners());
        assertThat(finalState.visits()).isEqualTo(initial.visits());
        assertThat(finalState.types()).isEqualTo(initial.types());
        assertThat(finalState.pets().stream().filter(row -> !row.get("ID").equals(petId)))
                .containsExactlyElementsOf(initial.pets());
        assertThat(finalState.intended()).singleElement().satisfies(row -> {
            assertThat(row).containsEntry("ID", petId).containsEntry("OWNER_ID", OWNER_ID)
                    .containsEntry("TYPE_ID", TYPE_ID).containsEntry("NAME", PetSaveFault.PET_NAME);
            assertThat(row.get("BIRTH_DATE").toString()).isEqualTo(BIRTH_DATE);
        });
        assertNoOrphans(finalState);

        HttpRequest readback = HttpRequest.newBuilder(URI.create(endpoint + "/" + petId))
                .timeout(Duration.ofSeconds(10)).header("Authorization", auth).GET().build();
        HttpResponse<String> found = http.send(readback, HttpResponse.BodyHandlers.ofString());
        saveResponse(evidence, "scoped-pet-readback", found);
        assertThat(found.statusCode()).isEqualTo(200);
        JsonNode stored = json.readTree(found.body());
        assertThat(stored.path("id").asInt()).isEqualTo(petId);
        assertThat(stored.path("ownerId").asInt()).isEqualTo(OWNER_ID);
        assertThat(stored.path("name").asText()).isEqualTo(PetSaveFault.PET_NAME);
        assertThat(stored.path("birthDate").asText()).isEqualTo(BIRTH_DATE);
        assertThat(stored.path("type").path("name").asText()).isEqualTo("cat");
        assertThat(stored.path("visits").size()).isZero();
        write(evidence, "outcome.json", Map.of("failureStatus", failed.statusCode(), "retryStatus", retry.statusCode(),
                "readbackStatus", found.statusCode(), "faultInvocations", fault.faults(), "postInvocations", fault.invocations(),
                "retryInvocations", 1, "storedPetId", petId, "intendedCounts", List.of(0, 0, 0, 1),
                "orphanPets", finalState.orphanPets(), "orphanVisits", finalState.orphanVisits()));
    }

    private Snapshot snapshot(Path evidence, String phase) throws Exception {
        assertThat(TransactionSynchronizationManager.isActualTransactionActive()).isFalse();
        try (var connection = dataSource.getConnection()) {
            assertThat(connection.getAutoCommit()).isTrue();
            JdbcTemplate read = new JdbcTemplate(new SingleConnectionDataSource(connection, true));
            Snapshot state = new Snapshot(connection.getMetaData().getURL(),
                    read.queryForList("select * from owners order by id"),
                    read.queryForList("select * from pets order by id"),
                    read.queryForList("select * from visits order by id"),
                    read.queryForList("select * from types order by id"),
                    read.queryForObject("select count(*) from pets p left join owners o on o.id = p.owner_id where o.id is null",
                            Integer.class),
                    read.queryForObject("select count(*) from visits v left join pets p on p.id = v.pet_id where p.id is null",
                            Integer.class));
            write(evidence, phase + ".json", Map.of("checkpoint", phase, "autoCommit", true,
                    "activeTestTransaction", false, "intendedCount", state.intended().size(), "state", state));
            return state;
        }
    }

    private void saveResponse(Path evidence, String name, HttpResponse<String> response) throws IOException {
        write(evidence, name + ".json", Map.of("status", response.statusCode(), "body", response.body(),
                "location", response.headers().firstValue("Location").orElse(""),
                "contentType", response.headers().firstValue("Content-Type").orElse("")));
    }

    private void write(Path directory, String name, Object data) throws IOException {
        Files.writeString(directory.resolve(name), json.writerWithDefaultPrettyPrinter().writeValueAsString(data) + "\n",
                StandardOpenOption.CREATE_NEW);
    }

    private static void assertNoOrphans(Snapshot state) {
        assertThat(state.orphanPets()).isZero();
        assertThat(state.orphanVisits()).isZero();
    }

    private record Snapshot(String datasource, List<Map<String, Object>> owners, List<Map<String, Object>> pets,
                            List<Map<String, Object>> visits, List<Map<String, Object>> types, int orphanPets, int orphanVisits) {
        List<Map<String, Object>> intended() {
            return pets.stream().filter(row -> PetSaveFault.PET_NAME.equals(row.get("NAME"))).toList();
        }
    }
}
