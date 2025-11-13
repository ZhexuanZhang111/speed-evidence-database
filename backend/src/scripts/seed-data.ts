import { NestFactory } from '@nestjs/core';
import { AppModule } from '../app.module';
import { ArticlesService } from '../articles/articles.service';

const sampleData = [
  {
    title: "The Effects of Test-Driven Development on External Quality and Productivity",
    authors: ["David S. Janzen", "Hossein Saiedian"],
    year: 2008,
    journal: "Empirical Software Engineering",
    volume: "13",
    issue: "3",
    pages: "289-302",
    doi: "10.1007/s10664-008-9062-z",
    sePractice: "TDD",
    claim: "improves code quality",
    evidenceResult: "agree",
    researchType: "experiment",
    participantTypes: ["students", "professionals"],
    status: "approved"
  },
  {
    title: "A Case Study of the Impact of Test-Driven Development on Program Design and Test Coverage",
    authors: ["Emanuelsson, P.", "Nilsson, U."],
    year: 2008,
    journal: "Empirical Software Engineering",
    volume: "13",
    issue: "6",
    pages: "645-676",
    doi: "10.1007/s10664-008-9082-8",
    sePractice: "TDD",
    claim: "improves code quality",
    evidenceResult: "mixed",
    researchType: "case study",
    participantTypes: ["students"],
    status: "approved"
  },
  {
    title: "The Impact of Pair Programming on Code Quality",
    authors: ["Laurie Williams", "Robert R. Kessler"],
    year: 2000,
    journal: "Proceedings of the 22nd International Conference on Software Engineering",
    pages: "230-239",
    doi: "10.1145/337180.337242",
    sePractice: "Pair Programming",
    claim: "reduces bugs",
    evidenceResult: "agree",
    researchType: "experiment",
    participantTypes: ["students"],
    status: "approved"
  }
];

async function bootstrap() {
  const app = await NestFactory.createApplicationContext(AppModule);
  const articlesService = app.get(ArticlesService);
  
  try {
    console.log('开始导入示例数据...');
    
    for (const data of sampleData) {
      try {
        await articlesService.create(data as any);
        console.log(`已导入: ${data.title}`);
      } catch (error) {
        if (error.message.includes('already exists')) {
          console.log(`已存在: ${data.title}`);
        } else {
          console.error(`导入失败: ${data.title}`, error.message);
        }
      }
    }
    
    console.log('示例数据导入完成！');
  } catch (error) {
    console.error('数据导入失败:', error);
  } finally {
    await app.close();
  }
}

bootstrap();