#!/bin/bash

echo "💾 Creating NestLink backup..."

BACKUP_DIR="backups/$(date +%Y%m%d_%H%M%S)"
mkdir -p "$BACKUP_DIR"

# Backup MongoDB data
echo "Backing up MongoDB data..."
docker compose -f docker-compose.prod.yml exec mongo mongodump --out /tmp/backup
docker compose -f docker-compose.prod.yml cp mongo:/tmp/backup "$BACKUP_DIR/mongodb"

# Backup configuration files
echo "Backing up configuration files..."
cp docker-compose.prod.yml "$BACKUP_DIR/"
cp nginx.conf "$BACKUP_DIR/"
cp .env.production "$BACKUP_DIR/"

echo "✅ Backup created in: $BACKUP_DIR"
