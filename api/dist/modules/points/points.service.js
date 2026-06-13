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
exports.PointsService = void 0;
const common_1 = require("@nestjs/common");
const typeorm_1 = require("@nestjs/typeorm");
const typeorm_2 = require("typeorm");
const point_entity_1 = require("./point.entity");
let PointsService = class PointsService {
    constructor(pointsRepo) {
        this.pointsRepo = pointsRepo;
    }
    async findAll() {
        return this.pointsRepo.find({
            where: { isActive: true },
            order: { createdAt: 'DESC' },
        });
    }
    async findOne(id) {
        const point = await this.pointsRepo.findOne({ where: { id, isActive: true } });
        if (!point)
            throw new common_1.NotFoundException('Ponto de coleta não encontrado');
        return point;
    }
    async create(dto) {
        const point = this.pointsRepo.create(dto);
        return this.pointsRepo.save(point);
    }
    async update(id, dto) {
        const point = await this.findOne(id);
        Object.assign(point, dto);
        return this.pointsRepo.save(point);
    }
    async remove(id) {
        const point = await this.findOne(id);
        point.isActive = false;
        await this.pointsRepo.save(point);
    }
};
exports.PointsService = PointsService;
exports.PointsService = PointsService = __decorate([
    (0, common_1.Injectable)(),
    __param(0, (0, typeorm_1.InjectRepository)(point_entity_1.CollectionPoint)),
    __metadata("design:paramtypes", [typeorm_2.Repository])
], PointsService);
//# sourceMappingURL=points.service.js.map