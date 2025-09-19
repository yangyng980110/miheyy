# Cloudflare Pages 部署指南

## 问题说明
Cloudflare Pages 有25MB的文件大小限制，但我们可以通过Git LFS（Large File Storage）来解决这个问题。

## 解决方案：使用Git LFS + GitHub + Cloudflare Pages

### 前提条件
1. 安装Git：https://git-scm.com/download/win
2. 安装Git LFS：https://git-lfs.github.io/
3. 拥有GitHub账号：https://github.com
4. 拥有Cloudflare账号：https://cloudflare.com

### 自动部署步骤

1. **运行部署脚本**
   ```
   双击运行 deploy_to_cloudflare.bat
   ```

2. **创建GitHub仓库**
   - 登录GitHub
   - 点击右上角"+"号，选择"New repository"
   - 输入仓库名称（如：yangyang-website）
   - 选择"Public"（免费用户必须选择公开）
   - 点击"Create repository"

3. **推送代码到GitHub**
   ```bash
   git remote add origin https://github.com/你的用户名/你的仓库名.git
   git branch -M main
   git push -u origin main
   ```

4. **在Cloudflare Pages中部署**
   - 访问：https://pages.cloudflare.com/
   - 点击"Create a project"
   - 选择"Connect to Git"
   - 授权GitHub访问权限
   - 选择你刚创建的仓库
   - 配置设置：
     - Framework preset: None
     - Build command: 留空
     - Build output directory: /
   - 点击"Save and Deploy"

### Git LFS 工作原理
- `.gitattributes` 文件配置了哪些文件类型使用LFS
- 大文件（视频、图片等）存储在Git LFS服务器上
- GitHub仓库只存储文件的指针，不存储实际文件内容
- Cloudflare在构建时会自动下载LFS文件

### 支持的大文件类型
- 视频：.mp4, .MP4, .avi, .mov, .wmv
- 图片：.png, .jpg, .jpeg, .gif, .bmp
- 音频：.mp3, .wav, .flac
- 压缩包：.zip, .rar, .7z, .tar.gz

### 注意事项
1. GitHub免费用户的Git LFS存储限制为1GB
2. 如果超过限制，可以考虑升级GitHub账号或使用其他方案
3. 首次部署可能需要较长时间，因为需要下载所有LFS文件

### 故障排除
1. **Git LFS推送失败**：检查网络连接，或尝试使用VPN
2. **Cloudflare构建失败**：检查仓库是否为公开状态
3. **文件无法访问**：确保所有大文件都已正确配置在.gitattributes中

### 替代方案
如果Git LFS方案不适合，还可以考虑：
1. 使用Netlify（推荐，限制更宽松）
2. 使用Vercel
3. 将大文件托管在CDN上，修改网站链接指向外部资源