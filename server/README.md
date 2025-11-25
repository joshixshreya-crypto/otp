# OTP Server - Docker Setup

This is a FastAPI-based OTP verification service with Redis for storage and rate limiting.

## Prerequisites

- Docker
- Docker Compose

## Getting Started

### 1. Build and Start the Services

```bash
docker-compose up --build
```

Or run in detached mode:

```bash
docker-compose up -d --build
```

### 2. Access the Application

- **API**: http://localhost:8000
- **API Documentation**: http://localhost:8000/docs
- **Redis**: localhost:6379

### 3. Stop the Services

```bash
docker-compose down
```

To remove volumes as well:

```bash
docker-compose down -v
```

## Services

### FastAPI Application (app)
- Container name: `otp-server`
- Port: 8000
- Endpoints:
  - `POST /add-creds` - Add user credentials and send OTP
  - `POST /verify-otp` - Verify OTP
  - `GET /get-creds` - Get all credentials

### Redis
- Container name: `otp-redis`
- Port: 6379
- Used for OTP storage and rate limiting

## Development

The application code is mounted as a volume, so changes will be reflected immediately with hot-reload enabled.

## Environment Variables

- `REDIS_HOST`: Redis host (default: localhost)
- `REDIS_PORT`: Redis port (default: 6379)

## Notes

- The credentials are stored in `credentials.json` which is mounted as a volume
- OTPs expire after 600 seconds (10 minutes)
- Rate limiting is applied to prevent spam
