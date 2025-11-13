@echo off
chcp 65001 >nul
title SPEED Application (No Docker) - With Admin Features
color 0A

echo ========================================
echo    SPEED Application - With Admin Features
echo ========================================
echo.

echo [1/4] 检查系统环境...
where node >nul 2>&1
if %errorlevel% neq 0 (
    echo ❌ 错误: 未找到 Node.js
    echo 请先安装 Node.js: https://nodejs.org/
    pause
    exit /b 1
)

echo ✅ Node.js 检查通过
echo.

echo [2/4] 检查 MongoDB 服务...
sc query MongoDB >nul 2>&1
if %errorlevel% equ 0 (
    echo ✅ MongoDB 服务正在运行
) else (
    echo ❌ MongoDB 服务未运行
    echo.
    echo 请执行以下操作：
    echo 1. 下载 MongoDB Community Server
    echo 2. 安装时勾选 'Install MongoDB as a Service'
    echo 3. 或手动启动服务：net start MongoDB
    echo.
    echo 现在尝试自动启动 MongoDB 服务...
    net start MongoDB >nul 2>&1
    if %errorlevel% equ 0 (
        echo ✅ MongoDB 服务启动成功
    ) else (
        echo ❌ 无法启动 MongoDB 服务
        echo 请手动安装 MongoDB 或使用 Docker 版本
        pause
        exit /b 1
    )
)

echo [3/4] 检查项目依赖...
if not exist "backend\node_modules" (
    echo 📦 安装后端依赖...
    cd backend
    call npm install
    cd ..
)

if not exist "frontend\node_modules" (
    echo 📦 安装前端依赖...
    cd frontend
    call npm install
    cd ..
)

echo ✅ 依赖检查完成
echo.

echo [4/4] 启动应用服务...
echo 🚀 启动后端服务 (端口 3000)...
start "SPEED Backend" cmd /k "cd /d %~dp0backend && echo Starting Backend... && echo ✅ 管理员审核功能已启用 && npm run start:dev"

timeout /t 5 /nobreak >nul

echo 🎨 启动前端服务 (端口 5173)...
start "SPEED Frontend" cmd /k "cd /d %~dp0frontend && echo Starting Frontend... && echo ✅ 管理员审核页面已添加 && npm run dev"

timeout /t 8 /nobreak >nul

echo.
echo ========================================
echo 🎉 SPEED 应用启动完成！
echo.
echo 📍 访问地址：
echo   前端应用: http://localhost:5173
echo   API文档: http://localhost:3000/api
echo   审核管理: http://localhost:5173/admin
echo.
echo 🆕 新增功能：
echo   ✅ 文章提交和待审核状态
echo   ✅ 管理员审核界面
echo   ✅ 文章状态管理 (待审核/已通过/已拒绝)
echo   ✅ 审核意见记录
echo.
echo 🗄️  数据库: MongoDB 本地服务
echo ========================================
echo.

echo 🌐 正在打开浏览器...
timeout /t 2 /nobreak >nul
start "" "http://localhost:5173"
timeout /t 1 /nobreak >nul
start "" "http://localhost:5173/admin"
timeout /t 1 /nobreak >nul
start "" "http://localhost:3000/api"

echo.
echo 按任意键退出启动器（应用会继续运行）...
pause >nul