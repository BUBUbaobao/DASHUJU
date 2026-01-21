# 🎓 大数据知识测试系统 - 完整项目

## 📦 项目概述

这是一个完整的在线选择题测试系统，包含94道大数据相关的选择题。系统采用纯前端技术开发，可以直接部署到GitHub Pages，完全免费且易于使用。

## ✨ 核心特性

- 📚 **94道精选题目**：涵盖大数据计算、存储、NoSQL、HBase等6个主题
- 🎨 **现代化设计**：独特的深色主题，橙金渐变配色，流畅动画效果
- 📱 **响应式布局**：完美支持PC、平板、手机等各种设备
- 🎯 **智能测试**：题目随机打乱，实时进度显示，详细结果统计
- 🔄 **错题回顾**：自动收集错题，显示正确答案，便于学习
- 🚀 **一键部署**：上传4个文件即可部署到GitHub Pages

## 📁 文件说明

### 🔴 必需文件（必须上传到GitHub）

```
index.html          # 主页面文件（包含所有HTML结构）
styles.css          # 样式文件（包含所有CSS样式和动画）
app.js              # JavaScript逻辑（包含所有交互功能）
questions.json      # 题目数据（94道选择题的JSON格式数据）
```

### 🟢 文档文件（建议阅读）

```
README.md           # 项目说明文档
DEPLOY.md           # GitHub Pages部署详细指南
CHECKLIST.md        # 部署检查清单
PROJECT_SUMMARY.md  # 项目完成总结
guide.html          # 可视化使用指南（可在浏览器中打开）
```

### 🟡 工具文件（本地使用）

```
extract_questions.py    # 从Word文档提取题目的Python脚本
debug_docx.py          # 调试Word文档内容的脚本
verify_data.py         # 验证题目数据完整性的脚本
requirements.txt       # Python依赖包列表
.gitignore            # Git忽略文件配置
```

### 🔵 原始文件（不需要上传）

```
大数据计算作业.docx
大数据知识点测试题.docx
大数据存储基础作业.docx
NoSQL作业.docx
多维数据分析作业.docx
HBase作业.docx
```

## 🚀 快速开始

### 方案1：本地测试（推荐先测试）

1. 打开命令行，进入项目目录：
```bash
cd 111
```

2. 启动本地服务器：
```bash
python -m http.server 8000
```

3. 在浏览器中访问：
```
http://localhost:8000
```

4. 或者直接打开使用指南：
```
http://localhost:8000/guide.html
```

### 方案2：部署到GitHub Pages

#### 第一步：准备文件
确保你有这4个文件：
- ✅ index.html
- ✅ styles.css
- ✅ app.js
- ✅ questions.json

#### 第二步：创建GitHub仓库
1. 访问：https://github.com/new
2. 仓库名称：`bigdata-quiz`（或任意名称）
3. 选择：Public（公开）
4. 点击：Create repository

#### 第三步：上传文件
1. 点击：uploading an existing file
2. 拖拽上传4个必需文件
3. 点击：Commit changes

#### 第四步：启用GitHub Pages
1. 进入：Settings → Pages
2. Source：选择 main 分支
3. 点击：Save
4. 等待1-2分钟

#### 第五步：访问网站
```
https://你的用户名.github.io/bigdata-quiz/
```

**详细步骤请查看：`DEPLOY.md`**

## 📊 题目分布

| 分类 | 题目数量 |
|------|---------|
| 大数据计算作业 | 14题 |
| 大数据知识点测试题 | 21题 |
| 大数据存储基础作业 | 12题 |
| NoSQL作业 | 14题 |
| 多维数据分析作业 | 12题 |
| HBase作业 | 21题 |
| **总计** | **94题** |

## 🎯 功能说明

### 首页功能
- 显示6个测试分类卡片
- 每个卡片显示该分类的题目数量
- 点击卡片开始该分类的测试
- "开始全部测试"按钮可测试所有94道题

### 测试功能
- 题目随机打乱顺序
- 实时显示当前题号和总题数
- 进度条显示答题进度
- 支持上一题/下一题导航
- 选中的选项高亮显示
- 最后一题显示"提交答案"按钮

### 结果功能
- 圆环动画显示分数（0-100分）
- 统计答对数、答错数、正确率
- 错题详细列表（显示你的答案和正确答案）
- 可以重新测试或返回首页

## 🎨 设计特色

### 配色方案
- 主色：橙色 (#ff6b35)
- 辅色：金色 (#f7b801)
- 背景：深蓝色 (#0a0e27, #1a1f3a)
- 强调色：青色 (#00d9a5)、红色 (#ff4757)

### 字体选择
- 中文：Noto Sans SC（优雅的无衬线字体）
- 代码：JetBrains Mono（等宽字体）

### 动画效果
- 页面淡入动画
- 卡片缩放动画
- 按钮波纹效果
- 进度条平滑过渡
- 分数圆环动画

## 🔄 更新题目

如果需要修改或添加题目：

1. 编辑Word文档（添加或修改题目）
2. 运行提取脚本：
```bash
python extract_questions.py
```
3. 新的 `questions.json` 会自动生成
4. 将新的 `questions.json` 上传到GitHub
5. 等待几分钟，网站自动更新

## 💻 技术栈

- **HTML5**：语义化标签，结构清晰
- **CSS3**：CSS变量、渐变、动画、响应式设计
- **JavaScript**：原生ES6+，无框架依赖
- **JSON**：数据存储格式
- **Python**：题目提取工具（python-docx）

## 📱 浏览器支持

- ✅ Chrome/Edge（推荐）
- ✅ Firefox
- ✅ Safari
- ✅ 移动端浏览器

## ❓ 常见问题

### Q: 为什么直接打开index.html没有题目？
A: 浏览器安全限制，需要使用本地服务器。运行 `python -m http.server 8000`

### Q: GitHub Pages显示404？
A: 需要等待1-5分钟部署时间，请耐心等待。

### Q: 如何修改样式？
A: 编辑 `styles.css` 文件，修改CSS变量即可改变配色。

### Q: 如何添加新的题目分类？
A: 在 `questions.json` 中添加新的分类，系统会自动识别。

### Q: 可以导出测试结果吗？
A: 当前版本不支持，但可以截图保存结果页面。

## 📚 相关文档

- 📖 [README.md](README.md) - 项目说明
- 🚀 [DEPLOY.md](DEPLOY.md) - 部署指南
- ✅ [CHECKLIST.md](CHECKLIST.md) - 检查清单
- 📊 [PROJECT_SUMMARY.md](PROJECT_SUMMARY.md) - 项目总结
- 🌐 [guide.html](guide.html) - 可视化指南

## 🎉 项目亮点

1. **零成本部署**：使用GitHub Pages完全免费
2. **无需后端**：纯前端实现，维护简单
3. **响应式设计**：任何设备都能完美显示
4. **独特设计**：避免常见AI设计模式，配色独特
5. **易于更新**：修改题目只需更新JSON文件
6. **完整文档**：提供详细的使用和部署文档

## 📞 获取帮助

如果遇到问题：
1. 查看 [DEPLOY.md](DEPLOY.md) 部署指南
2. 查看 [CHECKLIST.md](CHECKLIST.md) 检查清单
3. 打开浏览器控制台（F12）查看错误信息
4. 确认所有必需文件都已正确上传

## 📄 许可证

MIT License - 可自由使用、修改和分发

## 👨‍💻 作者

Created with ❤️ for 大数据学习

---

**祝你使用愉快！如有问题，请查看相关文档。** 🎊

