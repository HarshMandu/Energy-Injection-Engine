import { Entity, PrimaryGeneratedColumn, Column } from 'typeorm';

@Entity('meter_history')
export class MeterHistory {
  @PrimaryGeneratedColumn()
  id?: number;

  @Column({ name: 'meter_id' })
  meterId?: string;

  @Column({ type: 'numeric', name: 'kwh_consumed_ac' })
  kwhConsumedAc?: number;

  @Column({ type: 'numeric' })
  voltage?: number;

  @Column()
  timestamp?: Date;
}
