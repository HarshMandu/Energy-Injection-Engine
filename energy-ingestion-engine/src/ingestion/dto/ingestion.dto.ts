import { TelemetryType } from '../../common/enums/telemetry-type.enum';

export class IngestionDto {
  type?: TelemetryType;
  payload?: any;
}
