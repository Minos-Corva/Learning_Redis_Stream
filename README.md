# Learning Redis Streams

A hands-on Node.js project exploring **Redis Streams**, asynchronous event processing, and real-time analytics.

The project uses a simple click-tracking application to understand how events can be produced, stored, consumed, and processed using Redis Streams.

## Overview

Imagine a web application where users generate thousands of click events. Processing every event directly inside the HTTP request can make the application slower and tightly couple event generation with analytics.

Redis Streams provides a way to decouple these operations.

In this project:

1. The application generates click events.
2. Events are added to a Redis Stream.
3. A consumer reads events asynchronously.
4. Click events are processed and aggregated into time-based buckets.
5. The aggregated data can be used for analytics.

## Architecture

```mermaid
flowchart TD
    A[Client] --> B[Express Application]
    B --> C[Redis Stream]
    C --> D[Stream Consumer]
    D --> E[Event Processing]
    E --> F[Time-based Aggregation]
```

### Event Processing Flow

- **Producer:** Receives application events and publishes them to Redis Streams.
- **Redis Stream:** Stores events as an append-only log of entries.
- **Consumer:** Reads events independently of the producer.
- **Aggregation:** Processes click events and groups them into time-based buckets for analytics.

## Tech Stack

| Technology | Purpose |
|---|---|
| Node.js | JavaScript runtime |
| Express.js | Application server |
| Redis 8 | Stream storage and event processing |
| Redis Streams | Event-driven communication |
| Docker Compose | Running Redis locally |

## Redis Concepts Explored

This project is intended to explore the following Redis concepts through practical implementation:

- **Redis Streams:** Append-only data structure for storing event records.
- **XADD:** Adding new events to a stream.
- **XREAD:** Reading entries from a stream, including blocking reads.
- **Consumer Processing:** Processing events independently from event generation.
- **Event Aggregation:** Transforming individual events into time-based analytics.

## Project Structure

```text
Learning_Redis_Stream/
│
├── src/
│   ├── consumer.js
│   └── repository/
│       └── RTConsumer.js
│
├── app.js
├── compose.yaml
├── package.json
├── package-lock.json
└── .gitignore
```

## Getting Started

### Prerequisites

- Node.js
- npm
- Docker
- Docker Compose

### 1. Clone the repository

```bash
git clone https://github.com/Minos-Corva/Learning_Redis_Stream.git

cd Learning_Redis_Stream
```

### 2. Install dependencies

```bash
npm install
```

### 3. Start Redis

Redis is configured through Docker Compose.

```bash
docker compose up -d
```

Redis will be available on port `6379`.

### 4. Run the application

```bash
node app.js
```

## Learning Objectives

The main objective of this project is to understand how Redis Streams can be used in backend systems.

Key takeaways:

- Understanding asynchronous event-driven architecture.
- Decoupling event producers from consumers.
- Working with Redis Streams instead of simple key-value operations.
- Understanding blocking reads and stream consumption.
- Processing high-volume events through aggregation.
- Exploring how event streaming can support analytics pipelines.

## Why Redis Streams?

Redis Streams are useful when an application needs to process events asynchronously without making the producer wait for the consumer.

Some practical use cases include:

- Clickstream analytics
- Background job processing
- Activity tracking
- Application event logging
- Real-time data processing

## License

This project is licensed under the ISC License.
