@echo off
echo ========================================
echo Cloudflare Pages 部署脚本
echo ========================================

echo 步骤1: 检查Git是否已安装
git --version >nul 2>&1
if errorlevel 1 (
    echo 错误: 请先安装Git
    echo 下载地址: https://git-scm.com/download/win
    pause
    exit /b 1
)

echo 步骤2: 检查Git LFS是否已安装
git lfs version >nul 2>&1
if errorlevel 1 (
    echo 错误: 请先安装Git LFS
    echo 下载地址: https://git-lfs.github.io/
    pause
    exit /b 1
)

echo 步骤3: 初始化Git仓库
if not exist ".git" (
    git init
    echo Git仓库已初始化
) else (
    echo Git仓库已存在
)

echo 步骤4: 安装Git LFS
git lfs install

echo 步骤5: 添加所有文件到Git
git add .

echo 步骤6: 提交文件
git commit -m "Initial commit with Git LFS for large files"

echo ========================================
echo 接下来的步骤需要手动完成:
echo ========================================
echo 1. 在GitHub上创建新仓库
echo 2. 将本地仓库推送到GitHub:
echo    git remote add origin https://github.com/你的用户名/你的仓库名.git
echo    git branch -M main
echo    git push -u origin main
echo.
echo 3. 在Cloudflare Pages中:
echo    - 登录 https://pages.cloudflare.com/
echo    - 点击 "Create a project"
echo    - 选择 "Connect to Git"
echo    - 选择你的GitHub仓库
echo    - 设置构建命令为空
echo    - 设置输出目录为 "/"
echo    - 点击 "Save and Deploy"
echo.
echo 4. 等待部署完成即可访问你的网站
echo ========================================

pause