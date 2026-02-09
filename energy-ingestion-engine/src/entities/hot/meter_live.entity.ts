import { Entity, PrimaryColumn, Column, UpdateDateColumn } from 'typeorm';

@Entity('meter_live')
export class MeterLive {
  @PrimaryColumn({ name: 'meter_id' })
  meterId?: string;

  @Column({ type: 'numeric' })
  voltage?: number;

  @Column({ type: 'numeric', name: 'kwh_consumed_ac' })
  kwhConsumedAc?: number;

  @UpdateDateColumn({ name: 'updated_at' })
  updatedAt?: Date;
}
