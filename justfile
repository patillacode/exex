set dotenv-load
set shell := ["bash", "-cu"]

import 'just/service.just'

# Show available recipes
default:
    @just --list

# Run dev server with reload
[group('dev')]
dev:
    uv run flask --app app run --debug --port 5054

# Python + JS tests
[group('dev')]
test:
    uv run pytest -q
    node --test tests/

# Lint and format check
[group('dev')]
lint:
    uv run ruff check . && uv run ruff format --check .
