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
exports.CampaignsService = void 0;
const common_1 = require("@nestjs/common");
const typeorm_1 = require("@nestjs/typeorm");
const typeorm_2 = require("typeorm");
const campaign_entity_1 = require("./campaign.entity");
let CampaignsService = class CampaignsService {
    constructor(campaignsRepo) {
        this.campaignsRepo = campaignsRepo;
    }
    async findAll(type) {
        const query = this.campaignsRepo
            .createQueryBuilder('campaign')
            .leftJoinAndSelect('campaign.createdBy', 'user')
            .where('campaign.is_active = true');
        if (type)
            query.andWhere('campaign.type = :type', { type });
        return query.orderBy('campaign.created_at', 'DESC').getMany();
    }
    async findOne(id) {
        const campaign = await this.campaignsRepo.findOne({
            where: { id, isActive: true },
            relations: ['createdBy'],
        });
        if (!campaign)
            throw new common_1.NotFoundException('Campanha não encontrada');
        return campaign;
    }
    async create(dto, user) {
        const campaign = this.campaignsRepo.create({
            ...dto,
            createdBy: user,
            createdById: user.id,
        });
        return this.campaignsRepo.save(campaign);
    }
    async update(id, dto) {
        const campaign = await this.findOne(id);
        Object.assign(campaign, dto);
        return this.campaignsRepo.save(campaign);
    }
    async remove(id) {
        const campaign = await this.findOne(id);
        campaign.isActive = false;
        await this.campaignsRepo.save(campaign);
    }
};
exports.CampaignsService = CampaignsService;
exports.CampaignsService = CampaignsService = __decorate([
    (0, common_1.Injectable)(),
    __param(0, (0, typeorm_1.InjectRepository)(campaign_entity_1.Campaign)),
    __metadata("design:paramtypes", [typeorm_2.Repository])
], CampaignsService);
//# sourceMappingURL=campaigns.service.js.map