import { 
  Controller, 
  Get, 
  Post, 
  Body, 
  Param, 
  Query, 
  Put, 
  Delete,
  HttpCode,
  HttpStatus,
} from '@nestjs/common';
import { ApiTags, ApiOperation, ApiResponse, ApiQuery, ApiBody, ApiProperty } from '@nestjs/swagger';
import { ArticlesService } from './articles.service';
import { CreateArticleDto } from './dto/create-article.dto';
import { Article } from './schemas/article.schema';

// DTO 类
class RateArticleDto {
  @ApiProperty({ example: 5 })
  rating: number;
}

class UpdateStatusDto {
  @ApiProperty({ example: 'approved' })
  status: string;

  @ApiProperty({ example: '审核通过', required: false })
  notes?: string;
}

@ApiTags('articles')
@Controller('articles')
export class ArticlesController {
  constructor(private readonly articlesService: ArticlesService) {}

  @Post()
  @ApiOperation({ summary: '提交新文章' })
  @ApiResponse({ status: 201, description: '文章提交成功' })
  @ApiResponse({ status: 400, description: '请求参数错误' })
  @ApiResponse({ status: 409, description: '文章DOI已存在' })
  async create(@Body() createArticleDto: CreateArticleDto): Promise<Article> {
    return this.articlesService.create(createArticleDto);
  }

  @Get()
  @ApiOperation({ summary: '搜索文章' })
  @ApiQuery({ name: 'sePractice', required: false, description: '软件工程实践' })
  @ApiQuery({ name: 'claim', required: false, description: '相关主张' })
  @ApiQuery({ name: 'yearFrom', required: false, description: '起始年份' })
  @ApiQuery({ name: 'yearTo', required: false, description: '结束年份' })
  @ApiQuery({ name: 'researchType', required: false, description: '研究类型' })
  @ApiQuery({ name: 'evidenceResult', required: false, description: '证据结果' })
  @ApiQuery({ name: 'status', required: false, description: '文章状态' })
  @ApiResponse({ status: 200, description: '返回文章列表' })
  async findAll(
    @Query('sePractice') sePractice?: string,
    @Query('claim') claim?: string,
    @Query('yearFrom') yearFrom?: string,
    @Query('yearTo') yearTo?: string,
    @Query('researchType') researchType?: string,
    @Query('evidenceResult') evidenceResult?: string,
    @Query('status') status?: string,
  ): Promise<Article[]> {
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

  @Get('practices')
  @ApiOperation({ summary: '获取所有软件工程实践列表' })
  @ApiResponse({ status: 200, description: '返回实践列表' })
  async getPractices(): Promise<string[]> {
    return this.articlesService.getPractices();
  }

  @Get('claims')
  @ApiOperation({ summary: '根据实践获取相关主张列表' })
  @ApiQuery({ name: 'practice', required: true, description: '软件工程实践' })
  @ApiResponse({ status: 200, description: '返回主张列表' })
  async getClaims(@Query('practice') practice: string): Promise<string[]> {
    return this.articlesService.getClaims(practice);
  }

  @Get('stats')
  @ApiOperation({ summary: '获取统计信息' })
  @ApiResponse({ status: 200, description: '返回统计信息' })
  async getStats() {
    return this.articlesService.getStats();
  }

  @Get(':id')
  @ApiOperation({ summary: '根据ID获取文章详情' })
  @ApiResponse({ status: 200, description: '返回文章详情' })
  @ApiResponse({ status: 404, description: '文章未找到' })
  async findOne(@Param('id') id: string): Promise<Article> {
    return this.articlesService.findOne(id);
  }

  @Post(':id/rate')
  @ApiOperation({ summary: '为文章评分' })
  @ApiBody({ type: RateArticleDto })
  @ApiResponse({ status: 200, description: '评分成功' })
  @ApiResponse({ status: 404, description: '文章未找到' })
  async rateArticle(
    @Param('id') id: string, 
    @Body('rating') rating: number,
  ): Promise<Article> {
    return this.articlesService.rateArticle(id, rating);
  }

  @Put(':id/status')
  @ApiOperation({ summary: '更新文章状态（审核）' })
  @ApiBody({ type: UpdateStatusDto })
  @ApiResponse({ status: 200, description: '状态更新成功' })
  @ApiResponse({ status: 404, description: '文章未找到' })
  @ApiResponse({ status: 400, description: '状态值无效' })
  async updateStatus(
    @Param('id') id: string,
    @Body() updateStatusDto: UpdateStatusDto,
  ): Promise<Article> {
    return this.articlesService.updateStatus(id, updateStatusDto.status, updateStatusDto.notes);
  }

  @Delete(':id')
  @HttpCode(HttpStatus.NO_CONTENT)
  @ApiOperation({ summary: '删除文章' })
  @ApiResponse({ status: 204, description: '删除成功' })
  @ApiResponse({ status: 404, description: '文章未找到' })
  async remove(@Param('id') id: string): Promise<void> {
    return this.articlesService.remove(id);
  }
}