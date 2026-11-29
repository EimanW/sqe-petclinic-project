import { readFile } from 'node:fs/promises';
import { createServer } from 'node:http';

const pages = new Map(await Promise.all(['before', 'after'].map(async state => [
  `/${state}.html`, await readFile(new URL(`./demo/${state}.html`, import.meta.url)),
])));
createServer((request, response) => {
  const page = pages.get(request.url === '/' ? '/before.html' : request.url);
  if (request.method !== 'GET' || !page) {
    response.writeHead(404).end();
    return;
  }
  response.writeHead(200, { 'Content-Type': 'text/html; charset=utf-8' }).end(page);
}).listen(4210, '127.0.0.1');
