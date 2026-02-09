import { Controller, Post, Body } from '@nestjs/common';
import { IngestionService } from './ingestion.service';
import { IngestionDto } from './dto/ingestion.dto';

@Controller('/v1/ingest')
export class IngestionController {
  constructor(private readonly ingestionService: IngestionService) {}

  @Post()
  ingest(@Body() dto: IngestionDto) {
    return this.ingestionService.ingest(dto);
  }
}
