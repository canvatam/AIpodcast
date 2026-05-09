# AI播客代运营平台

全AI驱动的自媒体运营解决方案，让每个创作者都能拥有专属AI团队。

## 项目简介

这是一个纯前端静态网站，基于Vue 3（CDN版本）开发，无需后端服务器，可直接部署到GitHub Pages。

### 核心功能

- 🔍 **选题策划** - AI实时扫描全网热点，输出高转化选题清单
- ✍️ **内容创作** - 自动生成播客脚本、视频文案、爆款标题
- 🎬 **剪辑制作** - AI自动完成音视频剪辑、字幕、封面生成
- 📊 **数据运营** - 多平台数据监控，AI输出复盘报告
- 💼 **客户管理** - 订阅收费、分成对账、服务跟踪
- 🤖 **AI员工团队** - 4位专业AI员工协同工作

## 项目结构

```
ai-podcast-web/
├── index.html          # 主页面
├── css/
│   └── style.css      # 样式文件
├── js/
│   └── app.js         # Vue 3应用逻辑
├── assets/            # 静态资源（图片等）
└── README.md          # 项目说明
```

## 本地预览

由于是纯静态网站，可以直接在浏览器中打开 `index.html` 文件进行预览。

或者使用简单的HTTP服务器：

```bash
# Python 3
python -m http.server 8000

# 然后访问 http://localhost:8000
```

## 部署到GitHub Pages

### 方法一：通过GitHub网站（推荐）

1. 登录GitHub，创建一个新的仓库（Repository）
2. 仓库名称建议：`ai-podcast-platform` 或 `你的用户名.github.io`
3. 将本项目所有文件上传到仓库
4. 进入仓库设置（Settings）→ Pages
5. 在 Source 中选择 `main` 分支和 `/ (root)` 文件夹
6. 点击 Save，等待1-2分钟即可访问

### 方法二：通过Git命令行

```bash
# 克隆你的仓库
git clone https://github.com/你的用户名/仓库名.git

# 进入仓库目录
cd 仓库名

# 复制所有文件到仓库目录
copy /Y * .

# 提交并推送
git add .
git commit -m "Initial commit: AI播客代运营平台"
git push origin main
```

### 访问你的网站

- 如果仓库名是 `你的用户名.github.io`，直接访问 `https://你的用户名.github.io`
- 否则访问 `https://你的用户名.github.io/仓库名`

## 自定义配置

### 修改颜色主题

编辑 `css/style.css` 文件中的 `:root` 部分：

```css
:root {
    --primary: #6366f1;    /* 主色调 */
    --secondary: #06b6d4;  /* 辅助色 */
    --accent: #f59e0b;     /* 强调色 */
    /* ... 其他变量 */
}
```

### 修改定价方案

编辑 `js/app.js` 文件中的 `pricingPlans` 数组。

### 修改联系方式

编辑 `index.html` 中的联系信息部分。

## 技术栈

- **前端框架**: Vue 3 (CDN)
- **样式**: 原生CSS（CSS变量）
- **图标**: Font Awesome 6
- **部署**: GitHub Pages

## 浏览器兼容性

- Chrome 90+
- Firefox 88+
- Safari 14+
- Edge 90+

## 注意事项

1. 本项目为前端演示版本，AI功能为模拟演示
2. 实际部署时需要连接真实AI API（如GPT-4、文心一言等）
3. 需要后端服务器支持的地方，建议使用Node.js + Express
4. 数据持久化需要连接数据库（MySQL、MongoDB等）

## 后续开发建议

1. **接入真实AI API**：替换演示中的模拟数据为真实API调用
2. **添加用户系统**：注册、登录、个人中心
3. **实现支付功能**：接入支付宝、微信支付
4. **多语言支持**：添加英文、日文等语言版本
5. **PWA支持**：添加Service Worker，支持离线访问

## 开源协议

MIT License

## 联系方式

- 邮箱：support@aipodcast.com
- 电话：400-xxx-xxxx

---

**Powered by Vue 3 + GitHub Pages**
