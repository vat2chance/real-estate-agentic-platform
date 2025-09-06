#!/bin/bash

echo "🛑 Stopping NestLink Production Server..."

docker compose -f docker-compose.prod.yml down

echo "✅ NestLink production server stopped!"
