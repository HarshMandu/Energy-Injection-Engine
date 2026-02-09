"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const meter_live_entity_1 = require("../entities/hot/meter_live.entity");
const vehicle_live_entity_1 = require("../entities/hot/vehicle_live.entity");
const meter_history_entity_1 = require("../entities/cold/meter_history.entity");
const vehicle_history_entity_1 = require("../entities/cold/vehicle_history.entity");
const databaseConfig = {
    type: 'postgres',
    host: process.env.DB_HOST || 'localhost',
    port: parseInt(process.env.DB_PORT || '5432', 10),
    username: process.env.DB_USER || 'postgres',
    password: process.env.DB_PASSWORD || 'password',
    database: process.env.DB_NAME || 'energy_db',
    entities: [
        meter_live_entity_1.MeterLive,
        vehicle_live_entity_1.VehicleLive,
        meter_history_entity_1.MeterHistory,
        vehicle_history_entity_1.VehicleHistory,
    ],
    synchronize: true,
};
exports.default = databaseConfig;
