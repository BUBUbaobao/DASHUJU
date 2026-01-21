# GitHub Pages 快速部署指南

## 🚀 快速开始

### 第一步：准备文件

确保你有以下4个文件：
- ✅ `index.html`
- ✅ `styles.css`
- ✅ `app.js`
- ✅ `questions.json`

### 第二步：创建GitHub仓库

1. 访问 https://github.com/new
2. 填写仓库信息：
   - **Repository name**: `bigdata-quiz` (或任意名称)
   - **Description**: 大数据知识测试系统
   - **Public**: 选择公开
3. 点击 **Create repository**

### 第三步：上传文件

#### 方法A：网页上传（推荐新手）

1. 在新建的仓库页面，点击 **uploading an existing file**
2. 拖拽以下4个文件到页面：
   - `index.html`
   - `styles.css`
   - `app.js`
   - `questions.json`
3. 在底部填写提交信息：`添加大数据测试系统`
4. 点击 **Commit changes**

#### 方法B：Git命令行

```bash
# 1. 进入项目目录
cd 111

# 2. 初始化Git
git init

# 3. 添加文件
git add index.html styles.css app.js questions.json

# 4. 提交
git commit -m "添加大数据测试系统"

# 5. 关联远程仓库（替换成你的用户名和仓库名）
git remote add origin https://github.com/你的用户名/bigdata-quiz.git

# 6. 推送到GitHub
git branch -M main
git push -u origin main
```

### 第四步：启用GitHub Pages

1. 进入仓库页面，点击 **Settings** (设置)
2. 在左侧菜单找到 **Pages**
3. 在 **Source** 部分：
   - Branch: 选择 `main`
   - Folder: 选择 `/ (root)`
4. 点击 **Save**
5. 等待1-2分钟，页面会显示：
   ```
   ✅ Your site is published at https://你的用户名.github.io/bigdata-quiz/
   ```

### 第五步：访问你的网站

点击上面的链接，就可以访问你的在线测试系统了！🎉

## 📱 分享链接

将链接分享给其他人：
```
https://你的用户名.github.io/bigdata-quiz/
```

## 🔄 更新内容

如果需要修改题目或样式：

1. 修改本地文件
2. 重新上传到GitHub（覆盖原文件）
3. 等待几分钟，网站会自动更新

## ❓ 常见问题

### Q: 为什么访问链接显示404？
A: 需要等待1-5分钟让GitHub Pages部署完成。

### Q: 页面显示但没有题目？
A: 确保 `questions.json` 文件已经上传。

### Q: 如何修改题目？
A: 修改Word文档后，运行 `python extract_questions.py` 重新生成 `questions.json`，然后上传到GitHub。

### Q: 可以使用自定义域名吗？
A: 可以！在GitHub Pages设置中添加自定义域名。

## 📞 需要帮助？

如果遇到问题，可以：
1. 检查浏览器控制台的错误信息（F12）
2. 确认所有文件都已正确上传
3. 查看GitHub仓库的Actions标签页，确认部署状态

---

祝你部署顺利！🎊

