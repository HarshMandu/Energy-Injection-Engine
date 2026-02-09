import { Entity, PrimaryGeneratedColumn, Column } from 'typeorm';

@Entity('vehicle_history')
export class VehicleHistory {
  @PrimaryGeneratedColumn()
  id?: number;

  @Column({ name: 'vehicle_id' })
  vehicleId?: string;

  @Column({ type: 'numeric' })
  soc?: number;

  @Column({ type: 'numeric', name: 'battery_temp' })
  batteryTemp?: number;

  @Column({ type: 'numeric', name: 'kwh_delivered_dc' })
  kwhDeliveredDc?: number;

  @Column()
  timestamp?: Date;
}
