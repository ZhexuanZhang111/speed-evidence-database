import { 
  Injectable, 
  NotFoundException, 
  BadRequestException,
  ConflictException 
} from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model, Types } from 'mongoose';
import { Article, ArticleDocument } from './schemas/article.schema';
import { CreateArticleDto } from './dto/create-article.dto';

@Injectable()
export class ArticlesService {  // 确保这里有 export 关键字
  constructor(
    @InjectModel(Article.name) private articleModel: Model<ArticleDocument>,
  ) {}

  async create(createArticleDto: CreateArticleDto): Promise<Article> {
    // 检查DOI是否已存在
    const existingArticle = await this.articleModel.findOne({ 
      doi: createArticleDto.doi 
    });
    
    if (existingArticle) {
      throw new ConflictException('Article with this DOI already exists');
    }

    const createdArticle = new this.articleModel(createArticleDto);
    return createdArticle.save();
  }

  async findAll(filters: {
    sePractice?: string;
    claim?: string;
    yearFrom?: number;
    yearTo?: number;
    researchType?: string;
    evidenceResult?: string;
    status?: string;
  } = {}): Promise<Article[]> {
    const query: any = {};

    // 构建查询条件
    if (filters.sePractice) {
      query.sePractice = filters.sePractice;
    }
    
    if (filters.claim) {
      query.claim = { $regex: filters.claim, $options: 'i' };
    }
    
    if (filters.yearFrom || filters.yearTo) {
      query.year = {};
      if (filters.yearFrom) query.year.$gte = filters.yearFrom;
      if (filters.yearTo) query.year.$lte = filters.yearTo;
    }
    
    if (filters.researchType) {
      query.researchType = filters.researchType;
    }
    
    if (filters.evidenceResult) {
      query.evidenceResult = filters.evidenceResult;
    }
    
    if (filters.status) {
      query.status = filters.status;
    } else {
      // 默认只返回已审核通过的文章
      query.status = 'approved';
    }

    return this.articleModel
      .find(query)
      .sort({ year: -1, rating: -1 })
      .exec();
  }

  async findOne(id: string): Promise<Article> {
    // 验证ID格式
    if (!Types.ObjectId.isValid(id)) {
      throw new BadRequestException('Invalid article ID');
    }

    const article = await this.articleModel.findById(id).exec();
    if (!article) {
      throw new NotFoundException('Article not found');
    }
    return article;
  }

  async getPractices(): Promise<string[]> {
    const practices = await this.articleModel.distinct('sePractice', { 
      status: 'approved' 
    });
    return practices.sort();
  }

  async getClaims(practice: string): Promise<string[]> {
    const claims = await this.articleModel.distinct('claim', { 
      sePractice: practice, 
      status: 'approved' 
    });
    return claims.sort();
  }

  async rateArticle(id: string, rating: number): Promise<Article> {
    // 验证评分范围
    if (rating < 1 || rating > 5) {
      throw new BadRequestException('Rating must be between 1 and 5');
    }

    const article = await this.findOne(id);
    
    const newRatingCount = article.ratingCount + 1;
    const newRating = ((article.rating * article.ratingCount) + rating) / newRatingCount;
    
    // 使用 updateOne 更新
    const result = await this.articleModel.updateOne(
      { _id: id },
      { 
        $set: { 
          rating: Math.round(newRating * 100) / 100,
          ratingCount: newRatingCount
        } 
      }
    ).exec();

    if (result.modifiedCount === 0) {
      throw new NotFoundException('Article not found or not modified');
    }

    // 返回更新后的文章
    return this.findOne(id);
  }

  async updateStatus(id: string, status: string, notes?: string): Promise<Article> {
    // 验证ID格式
    if (!Types.ObjectId.isValid(id)) {
      throw new BadRequestException('Invalid article ID');
    }

    const article = await this.articleModel.findById(id).exec();
    if (!article) {
      throw new NotFoundException('Article not found');
    }
    
    const validStatuses = ['pending', 'approved', 'rejected'];
    if (!validStatuses.includes(status)) {
      throw new BadRequestException('Invalid status. Must be: pending, approved, or rejected');
    }
    
    // 构建更新数据
    const updateData: any = { status };
    
    if (status === 'approved' || status === 'rejected') {
      updateData.moderatedAt = new Date();
      if (notes) {
        updateData.moderatorNotes = notes;
      }
    }
    
    const result = await this.articleModel.updateOne(
      { _id: id },
      { $set: updateData }
    ).exec();

    if (result.modifiedCount === 0) {
      throw new NotFoundException('Article not found or not modified');
    }

    // 返回更新后的文章
    return this.articleModel.findById(id).exec();
  }

  async remove(id: string): Promise<void> {
    const result = await this.articleModel.deleteOne({ _id: id }).exec();
    if (result.deletedCount === 0) {
      throw new NotFoundException('Article not found');
    }
  }

  async getStats(): Promise<any> {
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
}