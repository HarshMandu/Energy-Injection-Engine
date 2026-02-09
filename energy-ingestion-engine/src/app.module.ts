import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { AnalyticsModule } from './analytics/analytics.module';
import { IngestionModule } from './ingestion/ingestion.module';
import databaseConfig from './config/database.config';

@Module({
  imports: [TypeOrmModule.forRoot(databaseConfig), AnalyticsModule, IngestionModule],
})
export class AppModule {}
