.PHONY: dev up down seed test

dev:
	@echo "Starting dev stack..."
	docker compose -f ops/docker-compose.yml up --build

up:
	docker compose -f ops/docker-compose.yml up -d --build

down:
	docker compose -f ops/docker-compose.yml down -v

seed:
	python apps/app-server/scripts/seed.py

test:
	pytest -q apps/app-server/tests
