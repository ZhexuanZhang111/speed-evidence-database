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
exports.CreateArticleDto = void 0;
const class_validator_1 = require("class-validator");
const swagger_1 = require("@nestjs/swagger");
class CreateArticleDto {
}
exports.CreateArticleDto = CreateArticleDto;
__decorate([
    (0, swagger_1.ApiProperty)({ description: '文章标题', example: 'The Effects of Test-Driven Development on Code Quality' }),
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.IsNotEmpty)(),
    __metadata("design:type", String)
], CreateArticleDto.prototype, "title", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: '作者列表', example: ['John Doe', 'Jane Smith'] }),
    (0, class_validator_1.IsArray)(),
    (0, class_validator_1.ArrayNotEmpty)(),
    (0, class_validator_1.IsString)({ each: true }),
    __metadata("design:type", Array)
], CreateArticleDto.prototype, "authors", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: '出版年份', example: 2023 }),
    (0, class_validator_1.IsNumber)(),
    (0, class_validator_1.Min)(1900),
    (0, class_validator_1.Max)(new Date().getFullYear()),
    __metadata("design:type", Number)
], CreateArticleDto.prototype, "year", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: '期刊/会议名称', example: 'IEEE Transactions on Software Engineering' }),
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.IsOptional)(),
    __metadata("design:type", String)
], CreateArticleDto.prototype, "journal", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: '卷号', example: '15' }),
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.IsOptional)(),
    __metadata("design:type", String)
], CreateArticleDto.prototype, "volume", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: '期号', example: '3' }),
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.IsOptional)(),
    __metadata("design:type", String)
], CreateArticleDto.prototype, "issue", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: '页码', example: '123-145' }),
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.IsOptional)(),
    __metadata("design:type", String)
], CreateArticleDto.prototype, "pages", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'DOI标识', example: '10.1007/s10664-023-12345-6' }),
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.IsNotEmpty)(),
    __metadata("design:type", String)
], CreateArticleDto.prototype, "doi", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: '软件工程实践',
        enum: ['TDD', 'BDD', 'Agile', 'Scrum', 'CI/CD', 'Code Review', 'Pair Programming', 'Mob Programming'],
        example: 'TDD'
    }),
    (0, class_validator_1.IsEnum)(['TDD', 'BDD', 'Agile', 'Scrum', 'CI/CD', 'Code Review', 'Pair Programming', 'Mob Programming']),
    __metadata("design:type", String)
], CreateArticleDto.prototype, "sePractice", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: '相关主张', example: 'improves code quality' }),
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.IsNotEmpty)(),
    __metadata("design:type", String)
], CreateArticleDto.prototype, "claim", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: '证据结果',
        enum: ['agree', 'disagree', 'mixed', 'neutral'],
        example: 'agree'
    }),
    (0, class_validator_1.IsEnum)(['agree', 'disagree', 'mixed', 'neutral']),
    __metadata("design:type", String)
], CreateArticleDto.prototype, "evidenceResult", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: '研究类型',
        enum: ['case study', 'experiment', 'survey', 'systematic review', 'meta-analysis'],
        example: 'experiment'
    }),
    (0, class_validator_1.IsEnum)(['case study', 'experiment', 'survey', 'systematic review', 'meta-analysis']),
    __metadata("design:type", String)
], CreateArticleDto.prototype, "researchType", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: '参与者类型', example: ['students', 'professionals'] }),
    (0, class_validator_1.IsArray)(),
    (0, class_validator_1.IsString)({ each: true }),
    (0, class_validator_1.IsOptional)(),
    __metadata("design:type", Array)
], CreateArticleDto.prototype, "participantTypes", void 0);
//# sourceMappingURL=create-article.dto.js.map