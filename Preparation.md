# MVP Scope: Transaction Analytics Platform

## Requirements

### 1. Ingest Transactions via API
- Develop a RESTful API endpoint to receive transaction data.
- Validate and parse incoming transaction payloads.
- Ensure secure and reliable ingestion (authentication, error handling).

### 2. Store Transactions in CockroachDB
- Design a schema to store transaction records efficiently.
- Implement data persistence using CockroachDB.
- Ensure data integrity and support for concurrent writes.

### 3. Real-Time Analytics: Sales Trends
- Implement a real-time analytics function to calculate and expose sales trends (e.g., sales volume over time, top-selling products).
- Provide an API endpoint or websocket for live analytics data.

### 4. Scheduled Function: Inventory Alerts
- Implement a scheduled job (e.g., using cron or a task scheduler) to monitor inventory levels.
- Trigger alerts when inventory falls below predefined thresholds.
- Store and expose alert data for dashboard consumption.

### 5. React Dashboard: KPIs & Live Updates
- Build a simple React dashboard to display key performance indicators (KPIs) such as total sales, sales trends, and inventory alerts.
- Implement live updates for real-time analytics and alerts (e.g., using websockets or polling).
- Ensure a clean and user-friendly UI.

---

**Summary:**  
The MVP will enable ingestion and storage of transaction data, provide real-time and scheduled analytics, and present actionable insights via a React dashboard.