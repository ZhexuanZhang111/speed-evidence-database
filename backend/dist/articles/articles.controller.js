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
exports.ArticlesController = void 0;
const common_1 = require("@nestjs/common");
const swagger_1 = require("@nestjs/swagger");
const articles_service_1 = require("./articles.service");
const create_article_dto_1 = require("./dto/create-article.dto");
class RateArticleDto {
}
__decorate([
    (0, swagger_1.ApiProperty)({ example: 5 }),
    __metadata("design:type", Number)
], RateArticleDto.prototype, "rating", void 0);
class UpdateStatusDto {
}
__decorate([
    (0, swagger_1.ApiProperty)({ example: 'approved' }),
    __metadata("design:type", String)
], UpdateStatusDto.prototype, "status", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ example: '审核通过', required: false }),
    __metadata("design:type", String)
], UpdateStatusDto.prototype, "notes", void 0);
let ArticlesController = class ArticlesController {
    constructor(articlesService) {
        this.articlesService = articlesService;
    }
    async create(createArticleDto) {
        return this.articlesService.create(createArticleDto);
    }
    async findAll(sePractice, claim, yearFrom, yearTo, researchType, evidenceResult, status) {
        const yearFromNum = yearFrom ? parseInt(yearFrom) : undefined;
        const yearToNum = yearTo ? parseInt(yearTo) : undefined;
        return this.articlesService.findAll({
            sePractice,
            claim,
            yearFrom: yearFromNum,
            yearTo: yearToNum,
            researchType,
            evidenceResult,
            status,
        });
    }
    async getPractices() {
        return this.articlesService.getPractices();
    }
    async getClaims(practice) {
        return this.articlesService.getClaims(practice);
    }
    async getStats() {
        return this.articlesService.getStats();
    }
    async findOne(id) {
        return this.articlesService.findOne(id);
    }
    async rateArticle(id, rating) {
        return this.articlesService.rateArticle(id, rating);
    }
    async updateStatus(id, updateStatusDto) {
        return this.articlesService.updateStatus(id, updateStatusDto.status, updateStatusDto.notes);
    }
    async remove(id) {
        return this.articlesService.remove(id);
    }
};
exports.ArticlesController = ArticlesController;
__decorate([
    (0, common_1.Post)(),
    (0, swagger_1.ApiOperation)({ summary: '提交新文章' }),
    (0, swagger_1.ApiResponse)({ status: 201, description: '文章提交成功' }),
    (0, swagger_1.ApiResponse)({ status: 400, description: '请求参数错误' }),
    (0, swagger_1.ApiResponse)({ status: 409, description: '文章DOI已存在' }),
    __param(0, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [create_article_dto_1.CreateArticleDto]),
    __metadata("design:returntype", Promise)
], ArticlesController.prototype, "create", null);
__decorate([
    (0, common_1.Get)(),
    (0, swagger_1.ApiOperation)({ summary: '搜索文章' }),
    (0, swagger_1.ApiQuery)({ name: 'sePractice', required: false, description: '软件工程实践' }),
    (0, swagger_1.ApiQuery)({ name: 'claim', required: false, description: '相关主张' }),
    (0, swagger_1.ApiQuery)({ name: 'yearFrom', required: false, description: '起始年份' }),
    (0, swagger_1.ApiQuery)({ name: 'yearTo', required: false, description: '结束年份' }),
    (0, swagger_1.ApiQuery)({ name: 'researchType', required: false, description: '研究类型' }),
    (0, swagger_1.ApiQuery)({ name: 'evidenceResult', required: false, description: '证据结果' }),
    (0, swagger_1.ApiQuery)({ name: 'status', required: false, description: '文章状态' }),
    (0, swagger_1.ApiResponse)({ status: 200, description: '返回文章列表' }),
    __param(0, (0, common_1.Query)('sePractice')),
    __param(1, (0, common_1.Query)('claim')),
    __param(2, (0, common_1.Query)('yearFrom')),
    __param(3, (0, common_1.Query)('yearTo')),
    __param(4, (0, common_1.Query)('researchType')),
    __param(5, (0, common_1.Query)('evidenceResult')),
    __param(6, (0, common_1.Query)('status')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, String, String, String, String, String, String]),
    __metadata("design:returntype", Promise)
], ArticlesController.prototype, "findAll", null);
__decorate([
    (0, common_1.Get)('practices'),
    (0, swagger_1.ApiOperation)({ summary: '获取所有软件工程实践列表' }),
    (0, swagger_1.ApiResponse)({ status: 200, description: '返回实践列表' }),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", []),
    __metadata("design:returntype", Promise)
], ArticlesController.prototype, "getPractices", null);
__decorate([
    (0, common_1.Get)('claims'),
    (0, swagger_1.ApiOperation)({ summary: '根据实践获取相关主张列表' }),
    (0, swagger_1.ApiQuery)({ name: 'practice', required: true, description: '软件工程实践' }),
    (0, swagger_1.ApiResponse)({ status: 200, description: '返回主张列表' }),
    __param(0, (0, common_1.Query)('practice')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", Promise)
], ArticlesController.prototype, "getClaims", null);
__decorate([
    (0, common_1.Get)('stats'),
    (0, swagger_1.ApiOperation)({ summary: '获取统计信息' }),
    (0, swagger_1.ApiResponse)({ status: 200, description: '返回统计信息' }),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", []),
    __metadata("design:returntype", Promise)
], ArticlesController.prototype, "getStats", null);
__decorate([
    (0, common_1.Get)(':id'),
    (0, swagger_1.ApiOperation)({ summary: '根据ID获取文章详情' }),
    (0, swagger_1.ApiResponse)({ status: 200, description: '返回文章详情' }),
    (0, swagger_1.ApiResponse)({ status: 404, description: '文章未找到' }),
    __param(0, (0, common_1.Param)('id')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", Promise)
], ArticlesController.prototype, "findOne", null);
__decorate([
    (0, common_1.Post)(':id/rate'),
    (0, swagger_1.ApiOperation)({ summary: '为文章评分' }),
    (0, swagger_1.ApiBody)({ type: RateArticleDto }),
    (0, swagger_1.ApiResponse)({ status: 200, description: '评分成功' }),
    (0, swagger_1.ApiResponse)({ status: 404, description: '文章未找到' }),
    __param(0, (0, common_1.Param)('id')),
    __param(1, (0, common_1.Body)('rating')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, Number]),
    __metadata("design:returntype", Promise)
], ArticlesController.prototype, "rateArticle", null);
__decorate([
    (0, common_1.Put)(':id/status'),
    (0, swagger_1.ApiOperation)({ summary: '更新文章状态（审核）' }),
    (0, swagger_1.ApiBody)({ type: UpdateStatusDto }),
    (0, swagger_1.ApiResponse)({ status: 200, description: '状态更新成功' }),
    (0, swagger_1.ApiResponse)({ status: 404, description: '文章未找到' }),
    (0, swagger_1.ApiResponse)({ status: 400, description: '状态值无效' }),
    __param(0, (0, common_1.Param)('id')),
    __param(1, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, UpdateStatusDto]),
    __metadata("design:returntype", Promise)
], ArticlesController.prototype, "updateStatus", null);
__decorate([
    (0, common_1.Delete)(':id'),
    (0, common_1.HttpCode)(common_1.HttpStatus.NO_CONTENT),
    (0, swagger_1.ApiOperation)({ summary: '删除文章' }),
    (0, swagger_1.ApiResponse)({ status: 204, description: '删除成功' }),
    (0, swagger_1.ApiResponse)({ status: 404, description: '文章未找到' }),
    __param(0, (0, common_1.Param)('id')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", Promise)
], ArticlesController.prototype, "remove", null);
exports.ArticlesController = ArticlesController = __decorate([
    (0, swagger_1.ApiTags)('articles'),
    (0, common_1.Controller)('articles'),
    __metadata("design:paramtypes", [articles_service_1.ArticlesService])
], ArticlesController);
//# sourceMappingURL=articles.controller.js.map