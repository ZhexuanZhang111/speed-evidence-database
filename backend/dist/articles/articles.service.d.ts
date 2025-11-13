import { Model } from 'mongoose';
import { Article, ArticleDocument } from './schemas/article.schema';
import { CreateArticleDto } from './dto/create-article.dto';
export declare class ArticlesService {
    private articleModel;
    constructor(articleModel: Model<ArticleDocument>);
    create(createArticleDto: CreateArticleDto): Promise<Article>;
    findAll(filters?: {
        sePractice?: string;
        claim?: string;
        yearFrom?: number;
        yearTo?: number;
        researchType?: string;
        evidenceResult?: string;
        status?: string;
    }): Promise<Article[]>;
    findOne(id: string): Promise<Article>;
    getPractices(): Promise<string[]>;
    getClaims(practice: string): Promise<string[]>;
    rateArticle(id: string, rating: number): Promise<Article>;
    updateStatus(id: string, status: string, notes?: string): Promise<Article>;
    remove(id: string): Promise<void>;
    getStats(): Promise<any>;
}
