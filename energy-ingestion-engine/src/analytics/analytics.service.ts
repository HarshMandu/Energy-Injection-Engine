import { Injectable } from '@nestjs/common';
import { DataSource } from 'typeorm';

@Injectable()
export class AnalyticsService {
  constructor(private dataSource: DataSource) {}

  async getPerformance(vehicleId: string) {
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
}
