import { Injectable, BadRequestException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { MeterLive } from '../entities/hot/meter_live.entity';
import { MeterHistory } from '../entities/cold/meter_history.entity';
import { VehicleLive } from '../entities/hot/vehicle_live.entity';
import { VehicleHistory } from '../entities/cold/vehicle_history.entity';
import { IngestionDto } from './dto/ingestion.dto';
import { MeterTelemetryDto } from './dto/meter-telemetry.dto';
import { VehicleTelemetryDto } from './dto/vehicle-telemetry.dto';
import { TelemetryType } from '../common/enums/telemetry-type.enum';

@Injectable()
export class IngestionService {
  constructor(
    @InjectRepository(MeterLive)
    private meterLiveRepo: Repository<MeterLive>,
    @InjectRepository(MeterHistory)
    private meterHistoryRepo: Repository<MeterHistory>,
    @InjectRepository(VehicleLive)
    private vehicleLiveRepo: Repository<VehicleLive>,
    @InjectRepository(VehicleHistory)
    private vehicleHistoryRepo: Repository<VehicleHistory>,
  ) {}

  async ingest(dto: IngestionDto) {
    if (dto.type === TelemetryType.METER) {
      return this.handleMeter(dto.payload);
    }

    if (dto.type === TelemetryType.VEHICLE) {
      return this.handleVehicle(dto.payload);
    }

    throw new BadRequestException('Invalid telemetry type');
  }

  private async handleMeter(data: MeterTelemetryDto) {
    // Cold path (INSERT)
    await this.meterHistoryRepo.insert({
      meterId: data.meterId,
      kwhConsumedAc: data.kwhConsumedAc,
      voltage: data.voltage,
      timestamp: new Date(data.timestamp!),
    });

    // Hot path (UPSERT)
    await this.meterLiveRepo.upsert(
      {
        meterId: data.meterId,
        voltage: data.voltage,
        kwhConsumedAc: data.kwhConsumedAc,
      },
      ['meterId'],
    );
  }

  private async handleVehicle(data: VehicleTelemetryDto) {
    await this.vehicleHistoryRepo.insert({
      vehicleId: data.vehicleId,
      soc: data.soc,
      batteryTemp: data.batteryTemp,
      kwhDeliveredDc: data.kwhDeliveredDc,
      timestamp: new Date(data.timestamp!),
    });

    await this.vehicleLiveRepo.upsert(
      {
        vehicleId: data.vehicleId,
        soc: data.soc,
        batteryTemp: data.batteryTemp,
        kwhDeliveredDc: data.kwhDeliveredDc,
      },
      ['vehicleId'],
    );
    return { message: "Vehicle data inserted successfully" };
  }
}
