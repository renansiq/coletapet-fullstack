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
Object.defineProperty(exports, "__esModule", { value: true });
exports.AwarenessArticle = exports.ArticleCategory = void 0;
const typeorm_1 = require("typeorm");
var ArticleCategory;
(function (ArticleCategory) {
    ArticleCategory["DOG"] = "dog";
    ArticleCategory["CAT"] = "cat";
    ArticleCategory["GENERAL"] = "general";
})(ArticleCategory || (exports.ArticleCategory = ArticleCategory = {}));
let AwarenessArticle = class AwarenessArticle {
};
exports.AwarenessArticle = AwarenessArticle;
__decorate([
    (0, typeorm_1.PrimaryGeneratedColumn)('uuid'),
    __metadata("design:type", String)
], AwarenessArticle.prototype, "id", void 0);
__decorate([
    (0, typeorm_1.Column)({ length: 200 }),
    __metadata("design:type", String)
], AwarenessArticle.prototype, "title", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'text' }),
    __metadata("design:type", String)
], AwarenessArticle.prototype, "content", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'enum', enum: ArticleCategory }),
    __metadata("design:type", String)
], AwarenessArticle.prototype, "category", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'breed_specific', length: 100, nullable: true }),
    __metadata("design:type", String)
], AwarenessArticle.prototype, "breedSpecific", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'text', array: true, default: [] }),
    __metadata("design:type", Array)
], AwarenessArticle.prototype, "tags", void 0);
__decorate([
    (0, typeorm_1.CreateDateColumn)({ name: 'created_at' }),
    __metadata("design:type", Date)
], AwarenessArticle.prototype, "createdAt", void 0);
exports.AwarenessArticle = AwarenessArticle = __decorate([
    (0, typeorm_1.Entity)('awareness_articles')
], AwarenessArticle);
//# sourceMappingURL=awareness.entity.js.map