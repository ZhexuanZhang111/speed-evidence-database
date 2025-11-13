import { Document, Types } from 'mongoose';
export type ArticleDocument = Article & Document;
export declare class Article {
    title: string;
    authors: string[];
    year: number;
    journal: string;
    volume: string;
    issue: string;
    pages: string;
    doi: string;
    sePractice: string;
    claim: string;
    evidenceResult: string;
    researchType: string;
    participantTypes: string[];
    rating: number;
    ratingCount: number;
    status: string;
    submittedAt: Date;
    moderatedAt: Date;
    analyzedAt: Date;
    moderatorNotes: string;
    analystNotes: string;
    save?: () => Promise<ArticleDocument>;
}
export declare const ArticleSchema: import("mongoose").Schema<Article, import("mongoose").Model<Article, any, any, any, Document<unknown, any, Article> & Article & {
    _id: Types.ObjectId;
}, any>, {}, {}, {}, {}, import("mongoose").DefaultSchemaOptions, Article, Document<unknown, {}, import("mongoose").FlatRecord<Article>> & import("mongoose").FlatRecord<Article> & {
    _id: Types.ObjectId;
}>;
