# SPEED - Software Practice Empirical Evidence Database

![SPEED Logo](https://img.shields.io/badge/SPEED-Evidence--Based%20SE-blue)
![Node.js](https://img.shields.io/badge/Node.js-18+-green)
![React](https://img.shields.io/badge/React-18-blue)

一个基于证据的软件工程实践数据库系统，帮助开发者基于实证研究做出技术决策。

## 🚀 功能特性

- **证据搜索** - 按软件工程实践和主张搜索实证研究
- **文章提交** - 提交新的研究文章到数据库
- **用户评分** - 社区驱动的文章质量评价
- **数据统计** - 可视化的证据分布分析
- **审核流程** - 完整的文章审核工作流

## 🛠️ 技术栈

### 后端
- **Framework**: Nest.js
- **Database**: MongoDB
- **Language**: TypeScript
- **API Docs**: Swagger/OpenAPI

### 前端
- **Framework**: React 18
- **UI Library**: Material-UI (MUI)
- **Build Tool**: Vite
- **State Management**: Context API

## 📦 快速开始

### 环境要求
- Node.js 16+
- MongoDB 4.4+
- npm 或 yarn

### 安装和运行

1. **克隆项目**
   ```bash
   git clone https://github.com/你的用户名/speed-evidence-database.git
   cd speed-evidence-database
   ```

2. **安装依赖**
   ```bash
   # 后端依赖
   cd backend && npm install
   
   # 前端依赖  
   cd ../frontend && npm install
   ```

3. **环境配置**
   ```bash
   # 复制后端环境文件
   cd backend
   cp .env.example .env
   # 编辑 .env 文件配置数据库连接
   ```

4. **启动服务**
   ```bash
   # 启动 MongoDB
   docker run -d --name mongodb -p 27017:27017 mongo:latest
   
   # 启动后端 (端口 3000)
   cd backend && npm run start:dev
   
   # 启动前端 (端口 5173)  
   cd frontend && npm run dev
   ```

5. **访问应用**
   - 前端: http://localhost:5173
   - API文档: http://localhost:3000/api

## 🗂️ 项目结构

```
speed-evidence-database/
├── backend/                 # Nest.js 后端
│   ├── src/
│   │   ├── articles/       # 文章模块
│   │   ├── filters/        # 异常过滤器
│   │   └── main.ts         # 应用入口
│   ├── package.json
│   └── tsconfig.json
├── frontend/               # React 前端
│   ├── src/
│   │   ├── components/     # 公共组件
│   │   ├── pages/          # 页面组件
│   │   ├── services/       # API 服务
│   │   └── context/        # 状态管理
│   ├── package.json
│   └── vite.config.js
└── README.md
```

## 🔧 API 接口

### 文章管理
- `GET /articles` - 搜索文章
- `POST /articles` - 提交新文章
- `GET /articles/practices` - 获取实践列表
- `POST /articles/:id/rate` - 文章评分

### 完整 API 文档
启动后访问: http://localhost:3000/api

## 🤝 贡献指南

1. Fork 本仓库
2. 创建功能分支: `git checkout -b feature/AmazingFeature`
3. 提交更改: `git commit -m 'Add some AmazingFeature'`
4. 推送分支: `git push origin feature/AmazingFeature`
5. 提交 Pull Request

## 📄 许可证

本项目采用 MIT 许可证 - 查看 [LICENSE](LICENSE) 文件了解详情

## 🙏 致谢

- [Nest.js](https://nestjs.com/) - 渐进式 Node.js 框架
- [React](https://reactjs.org/) - 用户界面库
- [Material-UI](https://mui.com/) - React UI 组件库
- [MongoDB](https://www.mongodb.com/) - 文档数据库