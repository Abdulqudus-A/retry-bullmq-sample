# retry-bullmq-sample

Minimal NestJS + TypeScript sample demonstrating a BullMQ retry mechanism with exponential backoff.

Requirements
- Node 18+
- Redis running locally (default: redis://localhost:6379)

Quick start

1. Install dependencies

```bash
npm install
```

2. Start Redis (if you don't have it)

On macOS with Homebrew:

```bash
brew services start redis
```

3. Run in development mode

```bash
npm run start:dev
```

What it demonstrates

- A `ProducerService` that adds jobs to a BullMQ queue with retry/backoff options.
- A `WorkerService` that processes jobs and demonstrates retries using exponential backoff configured on each job.

Files of interest
- `src/producer.service.ts` - job producer.
- `src/worker.service.ts` - job worker that may fail and triggers retries.

Notes
- This is a minimal sample. For production use, integrate proper lifecycle handling, logging, and graceful shutdown.

How retry works

This sample adds jobs with these options: attempts=5 and backoff.type=exponential with a base delay of 1000ms. That means on the first failure the job will be retried after ~1s, then ~2s, ~4s, etc., up to the number of attempts.

Quick smoke test

1. Start Redis locally (see above).
2. Run the app in dev mode:

```bash
npm run start:dev
```

You should see the worker logging failed attempts and eventually a completed job when the simulated transient error does not happen.

Run in Docker

You can run the sample and Redis in Docker for an isolated local environment.

Build and start both services:

```bash
docker-compose up --build
```

The app will use the `redis` service from the compose network. To stop:

```bash
docker-compose down
```

Run development mode in Docker

To run the project in dev mode (uses ts-node inside the container and waits for Redis):

```bash
docker-compose up --build dev
```

This builds the image with dev dependencies and runs `node wait-for-redis.js && npm run start:dev` so the container waits for Redis before starting the ts-node dev entry.
