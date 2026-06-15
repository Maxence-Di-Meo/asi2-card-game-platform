# ASI2 Card Game Platform

Academic distributed application around a collectible-card game marketplace with chat, real-time Node.js services and AI-assisted card generation.

This repository is a cleaned public archive of the coursework project. It keeps the runnable source code and removes local build artifacts, IDE files, generated databases, logs and bundled nginx binaries.

## Modules

- `repoMono`: Spring Boot monolithic backend for cards, users and marketplace logic.
- `SpecPromptService`: Spring Boot service that receives card-generation prompts and communicates through ActiveMQ.
- `CardGeneratorService`: Spring Boot service dedicated to generated-card data.
- `chatservice`: Spring Boot chat persistence service. It depends on the monolith jar being installed locally.
- `com`: Spring Boot logging/message service.
- `node_server`: Express / Socket.IO real-time layer.
- `asi-atelier1-front`: React + TypeScript + Vite frontend.
- `nginx`: minimal reverse proxy configuration for Docker Compose.

## Tech Stack

- Java 17, Spring Boot, Maven
- React 18, TypeScript, Vite, MUI
- Node.js, Express, Socket.IO
- ActiveMQ
- H2
- Docker Compose
- nginx

## Run With Docker

```bash
docker compose up --build
```

Main exposed ports:

- `80`: nginx reverse proxy
- `3000`: Node.js Socket.IO server
- `8084`: prompt service
- `8085`: card generator service
- `8086`: backend market service
- `8087`: logger service

## Validate Locally

Java modules:

```bash
(cd repoMono && mvn test)
(cd com && mvn test)
(cd CardGeneratorService && mvn test)
(cd SpecPromptService && mvn test)
(cd repoMono && mvn -DskipTests install)
(cd chatservice && mvn test)
```

Frontend:

```bash
cd asi-atelier1-front
npm ci
npm run build
```

Node server syntax check:

```bash
cd node_server
npm ci
find . -name '*.js' -print0 | xargs -0 -n1 node --check
```

## Notes

- `SpecPromptService` expects ActiveMQ to be available in the full Docker Compose stack. Its Spring Boot test passes locally, but logs connection retries when the broker is not running.
- The frontend build currently emits a Vite chunk-size warning, not a build failure.
- npm audit reports vulnerabilities in the historical dependency tree; they were not auto-fixed to avoid breaking the coursework stack.
