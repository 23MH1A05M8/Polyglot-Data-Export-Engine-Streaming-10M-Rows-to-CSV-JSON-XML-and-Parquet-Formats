# High-Performance Data Export Engine

## Project Overview

The High-Performance Data Export Engine is a backend application built using Node.js, Express.js, MySQL, and Docker.

The system exports large datasets into multiple formats including:

- CSV
- JSON
- XML
- Apache Parquet

The application is designed with streaming support and gzip compression to improve scalability, reduce memory usage, and optimize export performance.

---

# Features

- High-performance streaming export engine
- CSV export support
- JSON export support
- XML export support
- Apache Parquet export support
- Dynamic export API
- Gzip compression
- Benchmark API
- Dockerized deployment
- Automatic database initialization
- Memory-efficient architecture
- REST API architecture

---

# Technologies Used

- Node.js
- Express.js
- MySQL
- Docker
- fast-csv
- xmlbuilder2
- parquetjs
- dotenv

---

# Project Structure

```text
export-engine
│
├── Dockerfile
├── docker-compose.yml
├── init.sql
├── README.md
├── package.json
│
├── src
│   ├── app.js
│   ├── db.js
│   │
│   ├── routes
│   │   └── exports.js
│   │
│   ├── services
│   │   └── exportService.js
│   │
│   └── writers
│       ├── csvWriter.js
│       ├── jsonWriter.js
│       ├── xmlWriter.js
│       └── parquetWriter.js
```

---

# API Endpoints

## Get Database Records

GET /exports

---

## Export CSV

GET /exports/csv

---

## Export JSON

GET /exports/json

---

## Export XML

GET /exports/xml

---

## Export Parquet

GET /exports/parquet

---

# API Endpoints

## Get Database Records

GET /exports

Returns all database records in JSON format.

---

## Dynamic Export API

GET /exports/:format

Supported formats:

- csv
- json
- xml
- parquet

Examples:

```text
/exports/csv
/exports/json
/exports/xml
/exports/parquet
```

---

## Benchmark API

GET /exports/benchmark/results

Returns benchmark metrics including:

- dataset row count
- execution time
- memory usage

---

# Benchmark API Response

Example:

```json
{
  "datasetRowCount": 100,
  "benchmark": {
    "durationSeconds": "0.05",
    "memoryUsageMB": "12.30"
  }
}
```

---

# Streaming Support

The CSV export functionality uses streaming to process large datasets efficiently without loading the complete dataset into memory.

This improves scalability and reduces RAM usage during exports.

---

# Gzip Compression

CSV exports are compressed using gzip compression to reduce file size and improve download performance.

---

# Environment Variables

Create a `.env` file in the project root:

```env
DB_HOST=mysql
DB_USER=root
DB_PASSWORD=root
DB_NAME=exportdb
DB_PORT=3306
PORT=3000
```

---

# How to Run the Project

## Using Docker (Recommended)

### Start Containers

```bash
docker compose up --build
```

---

# Local Development

## Install Dependencies

```bash
npm install
```

## Start Server

```bash
node src/app.js
```

---

# Database Information

Database Name:

```text
exportdb
```

Table Name:

```text
records
```

---

# Future Improvements

- Export filtering
- Pagination support
- Large-scale dataset simulation
- Advanced benchmark metrics
- Authentication support

---

# Author

Project developed using Node.js, Express.js, MySQL, and Docker.