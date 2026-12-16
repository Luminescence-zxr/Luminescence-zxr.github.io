# Luminescence Lab · 零成本全链路云端上线指南

本项目已为你完整配齐：
- **主站工程**：Vite + 构建期 Markdown 引擎（支持 KaTeX 公式、代码高亮一键复制、自动汇总 Top 6 技术栈、严格按完整月自适应活跃度热力图、重庆默认中文天气、迷你示波器、6 合一硬件工具箱、个人简历页）
- **云端自动构建**：`.github/workflows/deploy.yml`
- **网页端写稿与简历后台**：`.pages.yml`（Pages CMS）
- **匿名楼层评论样式**：自动 `1楼/2楼` 编号 + `博主` 认证徽章（适配 Twikoo）

---

## 第一步：备份旧仓库并推送新博客上线（约 2 分钟）

在本地打开终端（PowerShell / Git Bash），先进入本项目目录：

```powershell
cd "d:\@AntigravityWorkspace\01MyBlog\方案设计\luminescence-site"
```

### 1.1 先把 GitHub 旧仓库内容备份到 `backup-old` 分支（可选但推荐）
在 GitHub 网页打开 `https://github.com/Luminescence-zxr/Luminescence-zxr.github.io`：
1. 点击左上角分支下拉框（通常是 `main` 或 `master`）；
2. 输入 `backup-old`，点击 **Create branch: backup-old**，旧的 Hexo 半成品就安全存档了。

### 1.2 将新博客推送到 `main` 分支
在 `luminescence-site` 目录下执行：

```powershell
git init
git branch -M main
git add .
git commit -m "feat: 初始化 Luminescence Lab 知识库博客"
git remote add origin https://github.com/Luminescence-zxr/Luminescence-zxr.github.io.git
git push -u origin main --force
```

---

## 第二步：开启 GitHub Pages 自动部署（约 1 分钟）

1. 打开仓库的 **Settings** → 左侧菜单 **Pages**；
2. 在 **Build and deployment → Source** 下拉框中，选择 **`GitHub Actions`**；
3. 切到仓库顶部的 **Actions** 标签页，等待绿色对勾完成（约 40 秒）；
4. 打开 **`https://luminescence-zxr.github.io/`**，你的全新博客就已经正式上线了！

---

## 第三步：接入 Cloudflare Pages 免费全球加速（约 2 分钟）

为了让国内各地区与手机端访问更快更稳（且方便以后绑定自定义域名）：
1. 登录 [Cloudflare Dashboard](https://dash.cloudflare.com/)（免费注册）；
2. 左侧进入 **Workers & Pages** → 点击 **Create** → 选择 **Pages** → **Connect to Git**；
3. 授权并选中 `Luminescence-zxr/Luminescence-zxr.github.io` 仓库；
4. 构建设置填写：
   - **Production branch**：`main`
   - **Build command**：`npm run build`
   - **Build output directory**：`dist`
5. 点击 **Save and Deploy**，约 1 分钟即可获得一个免费的全球 CDN 加速网址（后续买了域名直接在 **Custom domains** 里一键绑定）。

---

## 第四步：开启纯网页端写稿、存草稿与简历管理（Pages CMS · 0 本地依赖）

以后你可以彻底脱离本地电脑，在任何设备的浏览器里写笔记、传图片、改简历：
1. 打开 [https://app.pagescms.org](https://app.pagescms.org)；
2. 点击 **Sign in with GitHub** 登录，并选择 `Luminescence-zxr/Luminescence-zxr.github.io` 仓库；
3. 它会自动识别项目里的 `.pages.yml`，左侧立刻出现你的全部管理面板：
   - **⚙️ 站点与评论配置**：修改欢迎语、默认城市、填入 Twikoo 评论地址；
   - **👤 个人资料与简历**：随时完善你的教育背景、项目经历、联系方式、更换头像；
   - **📐 基础数模电 / ⚡ 电源 / 🔌 嵌入式 / 🧩 硬件设计 / 🟢 PCB设计 / 🛠️ DIY项目 / 💼 求职面经**：直接新建笔记、粘贴图片、勾选「存为草稿」暂存、取消草稿点「Save」保存，1 分钟后自动发布上线！

---

## 第五步：接入 0 元 Twikoo 云端匿名评论（自动 1楼/2楼 + 博主徽章）

1. **免费申请云数据库（MongoDB Atlas）**：
   - 打开 [MongoDB Atlas](https://www.mongodb.com/atlas) 免费注册，创建一个 **M0 Free（512MB 永久免费）** 集群；
   - 在 **Database Access** 创建一个数据库用户名和密码；
   - 在 **Network Access** 添加 IP `0.0.0.0/0`（允许云函数访问）；
   - 点击 **Connect → Drivers**，复制连接字符串（把里面的 `<password>` 换成你刚设的密码），记为 `MONGODB_URI`。
2. **一键免费部署 Twikoo 到 Vercel**：
   - 登录 [Vercel](https://vercel.com/)（用 GitHub 账号一键登录）；
   - 打开 Twikoo 官方一键部署链接（在 Twikoo 官网 `twikoo.js.org` 点击「Vercel 一键部署」）；
   - 在环境变量（Environment Variables）中添加：`MONGODB_URI` = 刚才复制的连接字符串；
   - 点击 Deploy，部署完成后复制生成的域名（例如 `https://twikoo-xxx.vercel.app`）。
3. **填回博客生效**：
   - 打开你的 **Pages CMS 网页后台** → **⚙️ 站点与评论配置** → 将刚才的域名填入 **`Twikoo 云端评论地址`** → 点击保存；
   - 1 分钟后打开任意博客文章，点击评论区右上角齿轮设置你的博主管理密码与博主邮箱，之后路人无需登录即可匿名评论（自动生成 `1楼/2楼`），你登录后台回复就会自动带上醒目的 **博主** 认证徽章！

---

## 本地调试（可选）

如果你想在自己电脑上预览修改（需要安装 Node.js 18+）：

```powershell
cd "d:\@AntigravityWorkspace\01MyBlog\方案设计\luminescence-site"
npm install
npm run dev
```
