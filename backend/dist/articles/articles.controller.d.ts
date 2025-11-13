import { ArticlesService } from './articles.service';
import { CreateArticleDto } from './dto/create-article.dto';
import { Article } from './schemas/article.schema';
declare class UpdateStatusDto {
    status: string;
    notes?: string;
}
export declare class ArticlesController {
    private readonly articlesService;
    constructor(articlesService: ArticlesService);
    create(createArticleDto: CreateArticleDto): Promise<Article>;
    findAll(sePractice?: string, claim?: string, yearFrom?: string, yearTo?: string, researchType?: string, evidenceResult?: string, status?: string): Promise<Article[]>;
    getPractices(): Promise<string[]>;
    getClaims(practice: string): Promise<string[]>;
    getStats(): Promise<any>;
    findOne(id: string): Promise<Article>;
    rateArticle(id: string, rating: number): Promise<Article>;
    updateStatus(id: string, updateStatusDto: UpdateStatusDto): Promise<Article>;
    remove(id: string): Promise<void>;
}
export {};
