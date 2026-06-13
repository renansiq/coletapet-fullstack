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
exports.AwarenessController = void 0;
const common_1 = require("@nestjs/common");
const swagger_1 = require("@nestjs/swagger");
const awareness_service_1 = require("./awareness.service");
const awareness_entity_1 = require("./awareness.entity");
let AwarenessController = class AwarenessController {
    constructor(awarenessService) {
        this.awarenessService = awarenessService;
    }
    findAll(category) {
        return this.awarenessService.findAll(category);
    }
    findOne(id) {
        return this.awarenessService.findOne(id);
    }
};
exports.AwarenessController = AwarenessController;
__decorate([
    (0, common_1.Get)(),
    (0, swagger_1.ApiOperation)({ summary: 'Listar artigos de conscientização' }),
    (0, swagger_1.ApiQuery)({ name: 'category', enum: awareness_entity_1.ArticleCategory, required: false }),
    __param(0, (0, common_1.Query)('category')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", void 0)
], AwarenessController.prototype, "findAll", null);
__decorate([
    (0, common_1.Get)(':id'),
    (0, swagger_1.ApiOperation)({ summary: 'Detalhe de um artigo' }),
    __param(0, (0, common_1.Param)('id')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", void 0)
], AwarenessController.prototype, "findOne", null);
exports.AwarenessController = AwarenessController = __decorate([
    (0, swagger_1.ApiTags)('awareness'),
    (0, common_1.Controller)('awareness'),
    __metadata("design:paramtypes", [awareness_service_1.AwarenessService])
], AwarenessController);
//# sourceMappingURL=awareness.controller.js.map