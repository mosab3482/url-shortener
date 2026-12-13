<div align="center">

# 🔗 URL Shortener

**A fast URL shortener with Redis cache-aside redirects, MongoDB persistence and click analytics — one command to run.**

![Node.js](https://img.shields.io/badge/Node.js-339933?logo=nodedotjs&logoColor=white)
![Express](https://img.shields.io/badge/Express_5-000000?logo=express&logoColor=white)
![MongoDB](https://img.shields.io/badge/MongoDB-47A248?logo=mongodb&logoColor=white)
![Redis](https://img.shields.io/badge/Redis-DC382D?logo=redis&logoColor=white)
![Docker](https://img.shields.io/badge/Docker_Compose-2496ED?logo=docker&logoColor=white)
![License](https://img.shields.io/badge/license-MIT-blue)


[![CI](https://github.com/mosab3482/url-shortener/actions/workflows/ci.yml/badge.svg?branch=main)](https://github.com/mosab3482/url-shortener/actions/workflows/ci.yml)
</div>

## Overview

Paste a long URL, get a short link. Redirects are served from **Redis** when possible (cache hit) and fall back to **MongoDB** (cache miss), which then repopulates the cache. Every redirect increments a click counter, so you can see which links are used.

## Features

- Create short links from any URL via a small server-rendered UI (EJS)
- **Cache-aside redirects** — Redis first, MongoDB fallback, 24h TTL
- **Click tracking** per link
- Input validation and graceful error responses
- Fully containerized: app + MongoDB + Redis with Docker Compose

## How a redirect works

```mermaid
sequenceDiagram
    participant U as User
    participant A as Express app
    participant R as Redis
    participant M as MongoDB
    U->>A: GET /abc123
    A->>R: GET abc123
    alt cache hit
        R-->>A: full URL
        A-->>M: increment clicks (async)
    else cache miss
        A->>M: find short link
        M-->>A: full URL
        A->>R: SETEX abc123 (24h)
    end
    A-->>U: 302 redirect to full URL
```

## Tech Stack

Node.js · Express 5 · MongoDB (Mongoose) · Redis · EJS · Bootstrap 5 · Docker Compose

## Getting Started

```bash
git clone https://github.com/mosab3482/url-shortener.git
cd url-shortener
docker compose up --build
```

Open <http://localhost:5000>.

### Configuration

| Variable | Default | Description |
|---|---|---|
| `PORT` | `5000` | HTTP port |
| `MONGO_URL` | `mongodb://127.0.0.1:27017/urlShortener` | MongoDB connection string |
| `REDIS_URL` | `redis://127.0.0.1:6379` | Redis connection string |

### Run locally without Docker

```bash
npm install
npm start      # requires MongoDB and Redis running locally
```

## Endpoints

| Method | Path | Description |
|---|---|---|
| GET | `/` | UI with the list of short links |
| POST | `/shortUrls` | Create a short link (`fullUrl` form field) |
| GET | `/:short` | Redirect to the original URL and count the click |

## Project Structure

```
.
├── server.js            # Express app, Redis + Mongo wiring, routes
├── models/shortUrl.js   # Mongoose schema (fullUrl, shortUrl, clicks)
├── views/index.ejs      # UI
├── Dockerfile
└── docker-compose.yaml
```

## Tests

```bash
npm install
npm test
```

Tests cover URL validation and short-id generation in the Mongoose model; no running database is required.

## Roadmap

- [ ] Custom aliases and expiry dates
- [ ] URL validation / allow-list of protocols
- [ ] Rate limiting and tests

## Author

[Mosab Mohammed Alawad](https://github.com/mosab3482) · [LinkedIn](https://www.linkedin.com/in/mosab3482/) · [MIT License](LICENSE)
