"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.AnalyticsService = void 0;
const common_1 = require("@nestjs/common");
const typeorm_1 = require("typeorm");
let AnalyticsService = class AnalyticsService {
    constructor(dataSource) {
        this.dataSource = dataSource;
    }
    async getPerformance(vehicleId) {
        // First, get vehicle data
        const vehicleResult = await this.dataSource.query(`
      SELECT
        SUM(kwh_delivered_dc) AS total_dc,
        AVG(battery_temp) AS avg_temp
      FROM vehicle_history
      WHERE vehicle_id = $1
        AND timestamp >= NOW() - INTERVAL '24 hours'
    `, [vehicleId]);
        // Then, get meter data (if available, joined by closest timestamp)
        const meterResult = await this.dataSource.query(`
      SELECT
        SUM(m.kwh_consumed_ac) AS total_ac
      FROM meter_history m
      WHERE timestamp >= NOW() - INTERVAL '24 hours'
      LIMIT 1
    `);
        const ac = Number(meterResult?.[0]?.total_ac || 0);
        const dc = Number(vehicleResult?.[0]?.total_dc || 0);
        return {
            totalAcConsumed: ac,
            totalDcDelivered: dc,
            efficiencyRatio: ac === 0 ? 0 : dc / ac,
            avgBatteryTemp: Number(vehicleResult?.[0]?.avg_temp || 0),
        };
    }
};
exports.AnalyticsService = AnalyticsService;
exports.AnalyticsService = AnalyticsService = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [typeorm_1.DataSource])
], AnalyticsService);
