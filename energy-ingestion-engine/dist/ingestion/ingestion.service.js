"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
var __param = (this && this.__param) || function (paramIndex, decorator) {
    return function (target, key) { decorator(target, key, paramIndex); }
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.IngestionService = void 0;
const common_1 = require("@nestjs/common");
const typeorm_1 = require("@nestjs/typeorm");
const typeorm_2 = require("typeorm");
const meter_live_entity_1 = require("../entities/hot/meter_live.entity");
const meter_history_entity_1 = require("../entities/cold/meter_history.entity");
const vehicle_live_entity_1 = require("../entities/hot/vehicle_live.entity");
const vehicle_history_entity_1 = require("../entities/cold/vehicle_history.entity");
const telemetry_type_enum_1 = require("../common/enums/telemetry-type.enum");
let IngestionService = class IngestionService {
    constructor(meterLiveRepo, meterHistoryRepo, vehicleLiveRepo, vehicleHistoryRepo) {
        this.meterLiveRepo = meterLiveRepo;
        this.meterHistoryRepo = meterHistoryRepo;
        this.vehicleLiveRepo = vehicleLiveRepo;
        this.vehicleHistoryRepo = vehicleHistoryRepo;
    }
    async ingest(dto) {
        if (dto.type === telemetry_type_enum_1.TelemetryType.METER) {
            return this.handleMeter(dto.payload);
        }
        if (dto.type === telemetry_type_enum_1.TelemetryType.VEHICLE) {
            return this.handleVehicle(dto.payload);
        }
        throw new common_1.BadRequestException('Invalid telemetry type');
    }
    async handleMeter(data) {
        // Cold path (INSERT)
        await this.meterHistoryRepo.insert({
            meterId: data.meterId,
            kwhConsumedAc: data.kwhConsumedAc,
            voltage: data.voltage,
            timestamp: new Date(data.timestamp),
        });
        // Hot path (UPSERT)
        await this.meterLiveRepo.upsert({
            meterId: data.meterId,
            voltage: data.voltage,
            kwhConsumedAc: data.kwhConsumedAc,
        }, ['meterId']);
    }
    async handleVehicle(data) {
        await this.vehicleHistoryRepo.insert({
            vehicleId: data.vehicleId,
            soc: data.soc,
            batteryTemp: data.batteryTemp,
            kwhDeliveredDc: data.kwhDeliveredDc,
            timestamp: new Date(data.timestamp),
        });
        await this.vehicleLiveRepo.upsert({
            vehicleId: data.vehicleId,
            soc: data.soc,
            batteryTemp: data.batteryTemp,
            kwhDeliveredDc: data.kwhDeliveredDc,
        }, ['vehicleId']);
        return { message: "Vehicle data inserted successfully" };
    }
};
exports.IngestionService = IngestionService;
exports.IngestionService = IngestionService = __decorate([
    (0, common_1.Injectable)(),
    __param(0, (0, typeorm_1.InjectRepository)(meter_live_entity_1.MeterLive)),
    __param(1, (0, typeorm_1.InjectRepository)(meter_history_entity_1.MeterHistory)),
    __param(2, (0, typeorm_1.InjectRepository)(vehicle_live_entity_1.VehicleLive)),
    __param(3, (0, typeorm_1.InjectRepository)(vehicle_history_entity_1.VehicleHistory)),
    __metadata("design:paramtypes", [typeorm_2.Repository,
        typeorm_2.Repository,
        typeorm_2.Repository,
        typeorm_2.Repository])
], IngestionService);
