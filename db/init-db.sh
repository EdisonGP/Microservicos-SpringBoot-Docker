#!/bin/bash
set -e

psql -v ON_ERROR_STOP=1 --username "$POSTGRES_USER" --dbname "$POSTGRES_DB" <<-EOSQL
    CREATE DATABASE core_service;
    CREATE DATABASE match_service;
    CREATE DATABASE finance_service;
EOSQL

# Optional: You could also run the .sql files provided by the user here
# for each database if they were in a known location relative to this script.
# For example:
# psql -v ON_ERROR_STOP=1 --username "$POSTGRES_USER" --dbname "core_service" -f /path/to/core_service.sql
