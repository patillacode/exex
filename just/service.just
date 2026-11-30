# Start services
[group('service')]
up:
    docker compose up -d

# Stop services
[group('service')]
down:
    docker compose down

# Restart services
[group('service')]
restart:
    docker compose restart

# Pull latest code, rebuild the image and recreate the container
[group('service')]
update:
    git pull --ff-only && docker compose up -d --build

# Follow container logs (optionally pass a service name)
[group('service')]
logs *args:
    docker compose logs -f {{args}}

# Rebuild and restart (for code changes)
[group('service')]
rebuild:
    docker compose down && docker compose build && docker compose up -d
