import { TypeOrmModuleOptions } from '@nestjs/typeorm';
import { MeterLive } from '../entities/hot/meter_live.entity';
import { VehicleLive } from '../entities/hot/vehicle_live.entity';
import { MeterHistory } from '../entities/cold/meter_history.entity';
import { VehicleHistory } from '../entities/cold/vehicle_history.entity';

const databaseConfig: TypeOrmModuleOptions = {
  type: 'postgres',
  host: process.env.DB_HOST || 'localhost',
  port: parseInt(process.env.DB_PORT || '5432', 10),
  username: process.env.DB_USER || 'postgres',
  password: process.env.DB_PASSWORD || 'password',
  database: process.env.DB_NAME || 'energy_db',
  entities: [
    MeterLive,
    VehicleLive,
    MeterHistory,
    VehicleHistory,
  ],
  synchronize: true,
};

export default databaseConfig;
