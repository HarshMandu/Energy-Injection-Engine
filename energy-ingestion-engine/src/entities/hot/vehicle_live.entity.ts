import { Entity, PrimaryColumn, Column, UpdateDateColumn } from 'typeorm';

@Entity('vehicle_live')
export class VehicleLive {
  @PrimaryColumn({ name: 'vehicle_id' })
  vehicleId?: string;

  @Column({ type: 'numeric' })
  soc?: number;

  @Column({ type: 'numeric', name: 'battery_temp' })
  batteryTemp?: number;

  @Column({ type: 'numeric', name: 'kwh_delivered_dc' })
  kwhDeliveredDc?: number;

  @UpdateDateColumn({ name: 'updated_at' })
  updatedAt?: Date;
}
