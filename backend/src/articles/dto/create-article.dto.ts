import { 
  IsString, 
  IsArray, 
  IsNumber, 
  IsOptional, 
  IsEnum, 
  IsNotEmpty,
  Min,
  Max,
  ArrayNotEmpty 
} from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';

export class CreateArticleDto {
  @ApiProperty({ description: '文章标题', example: 'The Effects of Test-Driven Development on Code Quality' })
  @IsString()
  @IsNotEmpty()
  title: string;

  @ApiProperty({ description: '作者列表', example: ['John Doe', 'Jane Smith'] })
  @IsArray()
  @ArrayNotEmpty()
  @IsString({ each: true })
  authors: string[];

  @ApiProperty({ description: '出版年份', example: 2023 })
  @IsNumber()
  @Min(1900)
  @Max(new Date().getFullYear())
  year: number;

  @ApiProperty({ description: '期刊/会议名称', example: 'IEEE Transactions on Software Engineering' })
  @IsString()
  @IsOptional()
  journal?: string;

  @ApiProperty({ description: '卷号', example: '15' })
  @IsString()
  @IsOptional()
  volume?: string;

  @ApiProperty({ description: '期号', example: '3' })
  @IsString()
  @IsOptional()
  issue?: string;

  @ApiProperty({ description: '页码', example: '123-145' })
  @IsString()
  @IsOptional()
  pages?: string;

  @ApiProperty({ description: 'DOI标识', example: '10.1007/s10664-023-12345-6' })
  @IsString()
  @IsNotEmpty()
  doi: string;

  @ApiProperty({ 
    description: '软件工程实践', 
    enum: ['TDD', 'BDD', 'Agile', 'Scrum', 'CI/CD', 'Code Review', 'Pair Programming', 'Mob Programming'],
    example: 'TDD'
  })
  @IsEnum(['TDD', 'BDD', 'Agile', 'Scrum', 'CI/CD', 'Code Review', 'Pair Programming', 'Mob Programming'])
  sePractice: string;

  @ApiProperty({ description: '相关主张', example: 'improves code quality' })
  @IsString()
  @IsNotEmpty()
  claim: string;

  @ApiProperty({ 
    description: '证据结果', 
    enum: ['agree', 'disagree', 'mixed', 'neutral'],
    example: 'agree'
  })
  @IsEnum(['agree', 'disagree', 'mixed', 'neutral'])
  evidenceResult: string;

  @ApiProperty({ 
    description: '研究类型', 
    enum: ['case study', 'experiment', 'survey', 'systematic review', 'meta-analysis'],
    example: 'experiment'
  })
  @IsEnum(['case study', 'experiment', 'survey', 'systematic review', 'meta-analysis'])
  researchType: string;

  @ApiProperty({ description: '参与者类型', example: ['students', 'professionals'] })
  @IsArray()
  @IsString({ each: true })
  @IsOptional()
  participantTypes?: string[];
}