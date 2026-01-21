# 大数据知识测试系统

一个美观的在线选择题测试系统，包含94道大数据相关的选择题。

## 功能特点

- 📚 6个测试分类：大数据计算、知识点测试、存储基础、NoSQL、多维数据分析、HBase
- 🎯 支持单独测试某个分类或全部测试
- 🎨 现代化的UI设计，流畅的动画效果
- 📊 详细的测试结果统计和错题回顾
- 📱 响应式设计，支持移动端访问

## 文件结构

```
111/
├── index.html          # 主页面
├── styles.css          # 样式文件
├── app.js              # JavaScript逻辑
├── questions.json      # 题目数据
├── extract_questions.py # 题目提取脚本
├── requirements.txt    # Python依赖
└── README.md          # 说明文档
```

## 部署到GitHub Pages

### 方法一：通过GitHub网页操作

1. **创建GitHub仓库**
   - 登录GitHub，点击右上角的 "+" 号，选择 "New repository"
   - 仓库名称可以是任意名称，例如：`bigdata-quiz`
   - 选择 "Public"（公开仓库）
   - 点击 "Create repository"

2. **上传文件**
   - 在新创建的仓库页面，点击 "uploading an existing file"
   - 将以下文件拖拽上传：
     - `index.html`
     - `styles.css`
     - `app.js`
     - `questions.json`
   - 点击 "Commit changes"

3. **启用GitHub Pages**
   - 进入仓库的 "Settings" 页面
   - 在左侧菜单找到 "Pages"
   - 在 "Source" 下拉菜单中选择 "main" 分支
   - 点击 "Save"
   - 等待几分钟后，页面会显示访问链接：`https://你的用户名.github.io/bigdata-quiz/`

### 方法二：通过Git命令行

1. **初始化Git仓库**
```bash
cd 111
git init
git add index.html styles.css app.js questions.json README.md
git commit -m "Initial commit: 大数据知识测试系统"
```

2. **关联远程仓库**
```bash
# 在GitHub上创建一个新仓库后，执行以下命令
git remote add origin https://github.com/你的用户名/bigdata-quiz.git
git branch -M main
git push -u origin main
```

3. **启用GitHub Pages**
   - 按照方法一的第3步操作

## 本地测试

由于浏览器的安全限制，直接打开 `index.html` 可能无法加载 `questions.json`。建议使用本地服务器：

### 使用Python启动本地服务器

```bash
# Python 3
cd 111
python -m http.server 8000
```

然后在浏览器访问：`http://localhost:8000`

### 使用Node.js启动本地服务器

```bash
# 安装http-server
npm install -g http-server

# 启动服务器
cd 111
http-server
```

## 更新题目

如果需要更新Word文档中的题目：

1. 修改或添加Word文档
2. 运行提取脚本：
```bash
python extract_questions.py
```
3. 新的 `questions.json` 会自动生成
4. 将更新后的文件推送到GitHub

## 技术栈

- **前端**: HTML5, CSS3, JavaScript (原生)
- **字体**: Noto Sans SC, JetBrains Mono
- **数据格式**: JSON
- **提取工具**: Python + python-docx

## 浏览器兼容性

- Chrome/Edge (推荐)
- Firefox
- Safari
- 移动端浏览器

## 许可证

MIT License

## 作者

Created with ❤️ for 大数据学习

