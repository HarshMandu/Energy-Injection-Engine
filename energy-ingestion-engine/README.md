# ⚡ Energy Ingestion Engine

Welcome to the **Energy Ingestion Engine** – your go-to solution for seamlessly ingesting and analyzing energy telemetry data! Built with NestJS, this engine handles real-time data from vehicles and meters, powering insights for smarter energy management.

## 🚀 Features

- **Real-Time Ingestion**: Ingest telemetry data for vehicles and meters via simple API calls.
- **Analytics Power**: Get performance analytics for vehicles with ease.
- **Scalable Architecture**: Modular design with NestJS and TypeORM for robust data handling.
- **Database Ready**: Integrated with PostgreSQL for hot (live) and cold (historical) data storage.
- **Docker Support**: Run everything in containers for quick setup.

## 🛠️ Installation

1. **Clone the repo**:
   ```bash
   git clone <your-repo-url>
   cd energy-ingestion-engine
   ```

2. **Install dependencies**:
   ```bash
   npm install
   ```

3. **Set up the database**:
   - Ensure PostgreSQL is running.
   - Update `src/config/database.config.ts` with your DB credentials.

4. **Run with Docker** (optional):
   ```bash
   docker-compose up --build
   ```

## ▶️ Usage

- **Development Mode**:
  ```bash
  npm run start:dev
  ```
  The app runs on `http://localhost:3000`.

- **Production Build**:
  ```bash
  npm run build
  npm run start
  ```

## 📡 API Endpoints

- **Ingest Data**: `POST /v1/ingest`
  - Body: JSON with telemetry data (e.g., vehicle or meter readings).
  
- **Get Vehicle Performance**: `GET /v1/analytics/performance/:vehicleId`
  - Returns analytics for the specified vehicle.

Check the DTOs in `src/ingestion/dto/` for request formats.

## 🏗️ Project Structure

- `src/analytics/`: Handles performance analytics.
- `src/ingestion/`: Manages data ingestion.
- `src/entities/`: Database entities for live and historical data.
- `src/config/`: Database and validation configs.

## 🤝 Contributing

Got ideas? Fork the repo, make your changes, and submit a PR. Let's make energy data smarter together!

## 📄 License

This project is licensed under the MIT License. Feel free to use and modify!

---

*Fuel your apps with real-time energy insights! 🔋*
