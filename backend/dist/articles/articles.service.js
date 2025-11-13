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
exports.ArticlesService = void 0;
const common_1 = require("@nestjs/common");
const mongoose_1 = require("@nestjs/mongoose");
const mongoose_2 = require("mongoose");
const article_schema_1 = require("./schemas/article.schema");
let ArticlesService = class ArticlesService {
    constructor(articleModel) {
        this.articleModel = articleModel;
    }
    async create(createArticleDto) {
        const existingArticle = await this.articleModel.findOne({
            doi: createArticleDto.doi
        });
        if (existingArticle) {
            throw new common_1.ConflictException('Article with this DOI already exists');
        }
        const createdArticle = new this.articleModel(createArticleDto);
        return createdArticle.save();
    }
    async findAll(filters = {}) {
        const query = {};
        if (filters.sePractice) {
            query.sePractice = filters.sePractice;
        }
        if (filters.claim) {
            query.claim = { $regex: filters.claim, $options: 'i' };
        }
        if (filters.yearFrom || filters.yearTo) {
            query.year = {};
            if (filters.yearFrom)
                query.year.$gte = filters.yearFrom;
            if (filters.yearTo)
                query.year.$lte = filters.yearTo;
        }
        if (filters.researchType) {
            query.researchType = filters.researchType;
        }
        if (filters.evidenceResult) {
            query.evidenceResult = filters.evidenceResult;
        }
        if (filters.status) {
            query.status = filters.status;
        }
        else {
            query.status = 'approved';
        }
        return this.articleModel
            .find(query)
            .sort({ year: -1, rating: -1 })
            .exec();
    }
    async findOne(id) {
        if (!mongoose_2.Types.ObjectId.isValid(id)) {
            throw new common_1.BadRequestException('Invalid article ID');
        }
        const article = await this.articleModel.findById(id).exec();
        if (!article) {
            throw new common_1.NotFoundException('Article not found');
        }
        return article;
    }
    async getPractices() {
        const practices = await this.articleModel.distinct('sePractice', {
            status: 'approved'
        });
        return practices.sort();
    }
    async getClaims(practice) {
        const claims = await this.articleModel.distinct('claim', {
            sePractice: practice,
            status: 'approved'
        });
        return claims.sort();
    }
    async rateArticle(id, rating) {
        if (rating < 1 || rating > 5) {
            throw new common_1.BadRequestException('Rating must be between 1 and 5');
        }
        const article = await this.findOne(id);
        const newRatingCount = article.ratingCount + 1;
        const newRating = ((article.rating * article.ratingCount) + rating) / newRatingCount;
        const result = await this.articleModel.updateOne({ _id: id }, {
            $set: {
                rating: Math.round(newRating * 100) / 100,
                ratingCount: newRatingCount
            }
        }).exec();
        if (result.modifiedCount === 0) {
            throw new common_1.NotFoundException('Article not found or not modified');
        }
        return this.findOne(id);
    }
    async updateStatus(id, status, notes) {
        if (!mongoose_2.Types.ObjectId.isValid(id)) {
            throw new common_1.BadRequestException('Invalid article ID');
        }
        const article = await this.articleModel.findById(id).exec();
        if (!article) {
            throw new common_1.NotFoundException('Article not found');
        }
        const validStatuses = ['pending', 'approved', 'rejected'];
        if (!validStatuses.includes(status)) {
            throw new common_1.BadRequestException('Invalid status. Must be: pending, approved, or rejected');
        }
        const updateData = { status };
        if (status === 'approved' || status === 'rejected') {
            updateData.moderatedAt = new Date();
            if (notes) {
                updateData.moderatorNotes = notes;
            }
        }
        const result = await this.articleModel.updateOne({ _id: id }, { $set: updateData }).exec();
        if (result.modifiedCount === 0) {
            throw new common_1.NotFoundException('Article not found or not modified');
        }
        return this.articleModel.findById(id).exec();
    }
    async remove(id) {
        const result = await this.articleModel.deleteOne({ _id: id }).exec();
        if (result.deletedCount === 0) {
            throw new common_1.NotFoundException('Article not found');
        }
    }
    async getStats() {
        const totalArticles = await this.articleModel.countDocuments();
        const approvedArticles = await this.articleModel.countDocuments({ status: 'approved' });
        const pendingArticles = await this.articleModel.countDocuments({ status: 'pending' });
        const rejectedArticles = await this.articleModel.countDocuments({ status: 'rejected' });
        const practiceStats = await this.articleModel.aggregate([
            { $match: { status: 'approved' } },
            { $group: { _id: '$sePractice', count: { $sum: 1 } } },
            { $sort: { count: -1 } }
        ]);
        const evidenceStats = await this.articleModel.aggregate([
            { $match: { status: 'approved' } },
            { $group: { _id: '$evidenceResult', count: { $sum: 1 } } }
        ]);
        const statusStats = await this.articleModel.aggregate([
            { $group: { _id: '$status', count: { $sum: 1 } } }
        ]);
        return {
            total: totalArticles,
            approved: approvedArticles,
            pending: pendingArticles,
            rejected: rejectedArticles,
            practices: practiceStats,
            evidence: evidenceStats,
            status: statusStats,
        };
    }
};
exports.ArticlesService = ArticlesService;
exports.ArticlesService = ArticlesService = __decorate([
    (0, common_1.Injectable)(),
    __param(0, (0, mongoose_1.InjectModel)(article_schema_1.Article.name)),
    __metadata("design:paramtypes", [mongoose_2.Model])
], ArticlesService);
//# sourceMappingURL=articles.service.js.map