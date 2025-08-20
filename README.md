# Real-Time-Business-Insights-Platform-with-Serverless-Analytics
A cloud-native, open-source analytics platform that combines CockroachDB and OpenFaaS to deliver real-time business insights, automated recommendations, and dashboards. Designed for SMBs, it scales globally, reduces costs with serverless, and empowers Business Analysts.



# Real-Time-Business-Insights-Platform-with-Serverless-Analytics
A cloud-native, open-source analytics platform that combines CockroachDB and OpenFaaS to deliver real-time business insights, automated recommendations, and dashboards. Designed for SMBs, it scales globally, reduces costs with serverless, and empowers Business Analysts.

## Project Structure

```
├── infrastructure          # Contains Docker Compose configurations
│   ├── cockroachdb-compose.yml
│   ├── redpanda-compose.yml
│   ├── prometheus-compose.yml
│   ├── grafana-compose.yml
│   ├── cert-manager-compose.yml
│   └── nginx-ingress-compose.yml
├── functions              # OpenFaaS functions
│   └── sample-function
│       ├── handler.js
│       └── function.yml
├── services               # Microservices for ingestion, authentication, and ML
│   ├── ingestion-api
│   │   ├── src
│   │   │   └── index.ts
│   │   ├── package.json
│   │   └── tsconfig.json
│   ├── auth
│   │   ├── src
│   │   │   └── index.ts
│   │   ├── package.json
│   │   └── tsconfig.json
│   └── ml-microservice
│       ├── src
│       │   └── index.py
│       ├── requirements.txt
│       └── README.md
├── dashboard              # React dashboard for visualizing KPIs
│   ├── src
│   │   ├── App.tsx
│   │   └── index.tsx
│   ├── public
│   │   └── index.html
│   ├── package.json
│   └── tsconfig.json
├── docs                   # Documentation
│   └── architecture.md
├── scripts                # Setup scripts
│   └── setup.sh
├── ci                     # CI/CD configurations
│   └── pipeline.yml
└── README.md              # Project documentation
```

## Infrastructure

Each core infrastructure component has its own Docker Compose file in the `infrastructure/` directory:

- `cockroachdb-compose.yml` – CockroachDB (distributed SQL database)
- `redpanda-compose.yml` – Redpanda (Kafka-compatible streaming)
- `prometheus-compose.yml` – Prometheus (monitoring)
- `grafana-compose.yml` – Grafana (dashboard/visualization)
- `cert-manager-compose.yml` – Cert-manager (certificate management, demo only)
- `nginx-ingress-compose.yml` – NGINX Ingress Controller (demo only)

## Getting Started

### Prerequisites
- Node.js (for services and dashboard)
- Python (for ML microservice)
- Docker (for containerization)

### Setup Instructions

1. **Clone the repository:**
   ```
   git clone <repository-url>
   cd Real-Time-Business-Insights-Platform-with-Serverless-Analytics
   ```

2. **Install dependencies for each service:**
   - For Ingestion API:
     ```
     cd services/ingestion-api
     npm install
     ```
   - For Auth Service:
     ```
     cd ../auth
     npm install
     ```
   - For ML Microservice:
     ```
     cd ../ml-microservice
     pip install -r requirements.txt
     ```
   - For Dashboard:
     ```
     cd ../../dashboard
     npm install
     ```

3. **Start infrastructure services (example for CockroachDB):**
   ```
   docker compose -f infrastructure/cockroachdb-compose.yml up -d
   ```
   Replace the compose file as needed for other services (e.g., `redpanda-compose.yml`, `prometheus-compose.yml`, etc.).

4. **Build and run the application services and dashboard as needed.**

## Usage

- The ingestion API allows you to send transaction data via a RESTful endpoint.
- The dashboard provides real-time insights into sales trends and inventory alerts.

