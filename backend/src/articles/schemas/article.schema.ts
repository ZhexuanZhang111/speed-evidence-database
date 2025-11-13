import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Document, Types } from 'mongoose';

export type ArticleDocument = Article & Document;

@Schema({ timestamps: true })
export class Article {
  @Prop({ required: true, trim: true })
  title: string;

  @Prop({ type: [String], required: true })
  authors: string[];

  @Prop({ required: true, min: 1900, max: new Date().getFullYear() })
  year: number;

  @Prop({ trim: true })
  journal: string;

  @Prop()
  volume: string;

  @Prop()
  issue: string;

  @Prop()
  pages: string;

  @Prop({ required: true, unique: true, trim: true })
  doi: string;

  @Prop({ 
    required: true,
    enum: ['TDD', 'BDD', 'Agile', 'Scrum', 'CI/CD', 'Code Review', 'Pair Programming', 'Mob Programming']
  })
  sePractice: string;

  @Prop({ required: true, trim: true })
  claim: string;

  @Prop({ 
    required: true,
    enum: ['agree', 'disagree', 'mixed', 'neutral'],
    default: 'neutral'
  })
  evidenceResult: string;

  @Prop({
    enum: ['case study', 'experiment', 'survey', 'systematic review', 'meta-analysis'],
    required: true
  })
  researchType: string;

  @Prop({ type: [String] })
  participantTypes: string[];

  @Prop({ default: 0, min: 0, max: 5 })
  rating: number;

  @Prop({ default: 0 })
  ratingCount: number;

  @Prop({ 
    enum: ['pending', 'approved', 'rejected'],
    default: 'pending'
  })
  status: string;

  @Prop({ default: Date.now })
  submittedAt: Date;

  @Prop()
  moderatedAt: Date;

  @Prop()
  analyzedAt: Date;

  @Prop()
  moderatorNotes: string;

  @Prop()
  analystNotes: string;

  // 添加 save 方法声明
  save?: () => Promise<ArticleDocument>;
}

export const ArticleSchema = SchemaFactory.createForClass(Article);

// 创建索引以提高查询性能
ArticleSchema.index({ sePractice: 1, claim: 1 });
ArticleSchema.index({ status: 1 });
ArticleSchema.index({ year: -1 });
ArticleSchema.index({ rating: -1 });