import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { IngestionController } from './ingestion.controller';
import { IngestionService } from './ingestion.service';
import { MeterLive } from '../entities/hot/meter_live.entity';
import { MeterHistory } from '../entities/cold/meter_history.entity';
import { VehicleLive } from '../entities/hot/vehicle_live.entity';
import { VehicleHistory } from '../entities/cold/vehicle_history.entity';

@Module({
  imports: [
    TypeOrmModule.forFeature([MeterLive, MeterHistory, VehicleLive, VehicleHistory]),
  ],
  controllers: [IngestionController],
  providers: [IngestionService],
})
export class IngestionModule {}
