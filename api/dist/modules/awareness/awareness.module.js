"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.AwarenessModule = void 0;
const common_1 = require("@nestjs/common");
const typeorm_1 = require("@nestjs/typeorm");
const awareness_entity_1 = require("./awareness.entity");
const awareness_service_1 = require("./awareness.service");
const awareness_controller_1 = require("./awareness.controller");
let AwarenessModule = class AwarenessModule {
};
exports.AwarenessModule = AwarenessModule;
exports.AwarenessModule = AwarenessModule = __decorate([
    (0, common_1.Module)({
        imports: [typeorm_1.TypeOrmModule.forFeature([awareness_entity_1.AwarenessArticle])],
        providers: [awareness_service_1.AwarenessService],
        controllers: [awareness_controller_1.AwarenessController],
        exports: [awareness_service_1.AwarenessService],
    })
], AwarenessModule);
//# sourceMappingURL=awareness.module.js.map