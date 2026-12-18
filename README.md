# ⚡ Luminescence Lab

> 面向 **嵌入式硬件 / 开关电源 / 电子 DIY** 方向打造的纯云端个人知识库、开源项目展示与求职面经平台。  
> **全程 0 元托管 · 0 本地环境依赖 · 纯网页端写稿与草稿管理 · 多端自适应**

<p align="left">
  <a href="https://luminescence-zxr.github.io/"><img src="https://img.shields.io/badge/Live%20Site-GitHub%20Pages-0ea5e9?style=flat-square&logo=github" alt="GitHub Pages" /></a>
  <a href="https://luminescence-zxr-github-io.pages.dev/"><img src="https://img.shields.io/badge/CDN-Cloudflare%20Pages-f59e0b?style=flat-square&logo=cloudflare" alt="Cloudflare Pages" /></a>
  <img src="https://img.shields.io/badge/Build-Vite%206-6366f1?style=flat-square&logo=vite" alt="Vite" />
  <img src="https://img.shields.io/badge/CMS-Pages%20CMS-10b981?style=flat-square" alt="Pages CMS" />
  <img src="https://img.shields.io/badge/Comment-Twikoo%20v2.0.20-a855f7?style=flat-square" alt="Twikoo" />
  <img src="https://img.shields.io/badge/Cost-0%E5%85%83%E5%85%8D%E8%B4%B9-ef4444?style=flat-square" alt="Zero Cost" />
</p>

---

## 🌐 在线访问

- **主站地址（GitHub Pages）**：https://luminescence-zxr.github.io/
- **全球加速地址（Cloudflare Pages）**：https://luminescence-zxr-github-io.pages.dev/

---

## ✨ 核心特性与功能模块

### 1. 五大独立顶层板块
- **🏠 首页仪表盘**：
  - 自动扫描全站笔记标签，实时汇总 **Top 6 核心技术栈**（点击直达对应笔记）；
  - **仿 GitHub 博客更新活跃度日历热力图**：严格按完整月份边界展示（宽屏 7 个月完整月视图 / 窄屏自动切换 3 个月季度视图），支持历史周期翻页、当月剩余天数补齐、**今日琥珀金脉冲高亮**，右侧联动展示周期活跃天数、单日最高发布与最活跃月份；
  - **笔记动态流**：支持按 `最新发布` / `最多阅读` / `最多点赞` 实时切换；
  - **创意右侧插件栏**：实时数字时钟、中文天气（默认重庆市，支持自定义城市）、**迷你实时示波器画布**（可切换 PWM 方波含开关振铃 / Buck 电感三角波 / 正弦波 + 实验室在线状态）、硬件避坑小贴士。
- **📚 体系化知识库（7 大专业板块，左侧独立目录树）**：
  1. `📐 电路与信号基础`
  2. `🔬 电子器件与模拟电路`
  3. `🔢 数字电路`
  4. `⚡ 电源与能量转换`
  5. `🔌 计算机与嵌入式系统`
  6. `🧩 FPGA基础与设计`
  7. `🟢 硬件PCB设计与测试`
- **🛠️ 我的项目**：独立页面展示个人开关电源、嵌入式与电子 DIY 开源项目复盘。
- **💼 求职面经**：独立页面沉淀硬件、电源、嵌入式岗笔试与面试高频问题及复盘。
- **🧰 硬件工具箱**：纯前端离线可用的 6 合一硬件参数速算工具（电阻分压、Buck 电感与峰值电流、RC 滤波器截止频率、LED 限流电阻与功耗、IPC-2221 PCB 外层载流线宽、电压增益与 dB 双向换算）。

### 2. 专为理工科笔记优化的阅读与互动体验
- **排版还原 Typora**：原生支持 **KaTeX LaTeX 数学公式**、代码块一键复制、Typora `==高亮胶囊==`、表格与暗黑模式电路图白底适配。
- **灵活文章排序**：支持 `自定义权重 (order)` → `发布日期降序` → `同日标题自然排序` 三级规则，与后台管理顺序保持一致。
- **全端自定义外观**：右上角支持实时切换 **深/浅色模式**、**4 套主题配色**（科技蓝 / 示波器绿 / 极光紫 / 熔岩橙）、**3 种动态背景**（粒子电路 / 流光极光 / 工程网格）及毛玻璃开关。
- **免注册匿名楼层评论**：基于 Twikoo 云端数据库，路人无需注册登录即可匿名评论，自动分配 **`1楼 / 2楼`** 编号，博主回复自动携带渐变 **`博主`** 认证徽章。
- **独立个人简历页**：点击首页博主名称进入个人简历与详情页，前台纯只读展示，所有内容仅由博主通过云端后台维护。

---

## 🏗️ 技术架构与项目目录

整个平台采用 **纯静态编译 + 免费 Serverless 云服务** 架构，数据 100% 托管在云端，彻底摆脱本地电脑与编辑器依赖：

| 层级 | 采用方案 | 说明 |
| :--- | :--- | :--- |
| **前端与构建引擎** | Vite 6 + 自定义 Markdown 构建插件 | 构建期扫描 `content/` 生成虚拟模块，支持草稿过滤、公式保护与图片路径自动重写 |
| **源码与双线托管** | GitHub Pages + Cloudflare Pages | 推送或网页后台保存后 40 秒内双线自动编译上线 |
| **纯网页端写稿后台** | Pages CMS (`.pages.yml`) | 浏览器直接写笔记、存草稿、传图片、改简历，支持手机/平板维护 |
| **匿名评论云后端** | Twikoo v2.0.20 + Netlify + MongoDB Atlas (M0) | 512MB 永久免费云数据库 + Serverless 云函数 |

```text
Luminescence-zxr.github.io/
├── .github/workflows/deploy.yml   # GitHub Actions 自动构建与部署脚本
├── .pages.yml                     # Pages CMS 网页后台配置（7大知识库 + 项目 + 面经 + 简历）
├── index.html                     # 入口模板（引入 KaTeX 与 Twikoo v2.0.20）
├── vite.config.js                 # Vite 配置 + 构建期 Markdown/公式/图片/排序插件
├── package.json                   # 项目依赖（vite / marked / gray-matter）
├── public/images/                 # 博客与 Typora 笔记图片资源目录
├── src/
│   ├── main.js                    # 核心前端路由、目录树、热力图、硬件工具箱与评论挂载
│   └── style.css                  # 响应式样式、多主题配色与 Twikoo 楼层编号 CSS
└── content/
    ├── site.config.json           # 站点标题、欢迎语、默认城市、Twikoo 接口地址
    ├── profile.json               # 博主头像与个人简历数据
    ├── kb/                        # 7 大知识库 Markdown 目录
    ├── diy/                       # 「我的项目」Markdown 目录
    └── interview/                 # 「求职面经」Markdown 目录
```

---

## 🚀 完整 0 成本搭建流程回顾

### 阶段一：架构选型与原型打磨
1. 放弃早期依赖本地编译环境的 Hexo 半成品，先通过单文件交互原型快速敲定视觉风格、导航分区、活跃度热力图与硬件工具箱细节；
2. 最终落地为轻量、构建极快的 **Vite + 构建期 Markdown 引擎**，既实现 100% 像素级自由定制，又完全兼容标准 Markdown 与 Typora 笔记。

### 阶段二：仓库重置与免 Git 上线
1. 在 GitHub 删除旧的 Hexo 半成品仓库并重建同名公开仓库 `Luminescence-zxr.github.io`；
2. 在本地未安装 Git 的情况下，直接通过 GitHub 网页上传项目核心文件，并手动在线创建 `.github/workflows/deploy.yml` 与 `.pages.yml`；
3. 在仓库 `Settings → Pages → Source` 中切换为 **`GitHub Actions`**，约 40 秒完成首次云端自动构建上线。

### 阶段三：接入 Pages CMS 网页端写稿后台
1. 访问 [app.pagescms.org](https://app.pagescms.org) 使用 GitHub 登录，按最小权限原则仅授权 `Luminescence-zxr.github.io` 仓库；
2. 平台自动解析 `.pages.yml`，生成包含站点配置、个人简历、7 大知识库、我的项目、求职面经与媒体库的纯网页管理后台，彻底实现零本地依赖。

### 阶段四：接入 Cloudflare Pages 全球加速
1. 登录 Cloudflare Dashboard，进入 Pages 工作流关联同一个 GitHub 仓库；
2. 配置构建命令 `npm run build`、输出目录 `dist`，生成 `luminescence-zxr-github-io.pages.dev` 全球加速站点（后续可一键绑定自定义域名）。

### 阶段五：搭建 Twikoo 匿名楼层评论系统
1. 在 **MongoDB Atlas** 创建免费 `M0` 集群（东京 `ap-northeast-1`），创建数据库用户并在 **Network Access** 放行 `0.0.0.0/0`，获取 `MONGODB_URI`；
2. Fork 官方 `twikoojs/twikoo-netlify` 仓库并导入 **Netlify**，在环境变量中填入 `MONGODB_URI` 启动部署；
3. 将 Netlify 站点权限设为公开，并将完整云函数地址填入 Pages CMS 的 `Twikoo 云端评论地址` 保存，自动完成全网接入。

---

## 🛠️ 搭建过程中的踩坑与解决方法实录

| 序号 | 遇到的问题 | 根因分析 | 解决方法 |
| :---: | :--- | :--- | :--- |
| **1** | **未装 Git，浏览器拖拽上传后自动部署和 CMS 不生效** | 浏览器拖拽通常会忽略以 `.` 开头的隐藏目录/文件（`.github`、`.pages.yml`） | 在 GitHub 网页点 `Add file → Create new file`，手动输入 `.github/workflows/deploy.yml` 和 `.pages.yml` 粘贴保存即可自动触发 |
| **2** | **Cloudflare 新版界面找不到 `Build output directory`** | 首页 `Create app` 默认进入了动态 Worker 部署流，而非静态 Pages | 点击返回到第一步，选择页面最底部的 **`Continue to Pages`** 进入标准 Pages 静态构建流程 |
| **3** | **Vercel 注册触发账户恢复风控** | Vercel 对部分网络环境注册风控较严 | 改用 Twikoo 官方同样免费支持的 **Netlify**，直接复用同一个 MongoDB Atlas 数据库，顺利部署 |
| **4** | **Twikoo 评论区报 `请求被跨域策略拦截 (Failed to fetch)`** | ① Netlify 新建应用默认 `private` 私有状态；② 仅填根域名导致内部重定向破坏 CORS；③ 前后端版本不一致 | ① 在 Netlify `Manage` 中设为 **Public**；② 填写完整函数路径 `https://<你的域名>.netlify.app/.netlify/functions/twikoo`；③ 前端 CDN 同步升级为 `twikoo@2.0.20/dist/twikoo.min.js` |
| **5** | **评论默认要求填昵称/邮箱，且博主回复不显示「博主」徽章** | Twikoo 默认校验必填字段，且通过比对 `BLOGGER_EMAIL` 识别博主身份 | 点评论区右上角齿轮 ⚙️ → 配置管理：① 清空 `REQUIRED_FIELDS` 允许路人免填匿名评论；② 填入 `BLOGGER_EMAIL` 与 `MASTER_TAG`；③ 博主回复时填一次登记邮箱，浏览器自动记忆并点亮渐变「博主」徽章 |
| **6** | **主页名片保留编辑按钮存在前台篡改观感** | 原型阶段的本地编辑按钮不适合暴露在公网博客前台 | 从 `src/main.js` 彻底移除主页 `✏️` 与简历页编辑弹窗，所有资料统一通过 Pages CMS 后台独家修改 |
| **7** | **Typora 公式下标显示为原始下划线（如 `V_s`），且 `==高亮==` 无效** | Pages CMS 的 `rich-text` 富文本编辑器会自动把 `_` 转义为 `\_`，且标准 Markdown 不解析 `==文字==` | ① `.pages.yml` 正文字段改为 `type: code`（Markdown 源码模式）；② `vite.config.js` 增加构建期公式误转义自动清洗与 `==高亮==` 解析支持 |
| **8** | **Typora 旧笔记中的本地图片无法在网页显示** | Typora 默认将图片路径写为 Windows C 盘绝对路径（如 `C:\Users\...\typora-user-images\xxx.png`） | 在 `vite.config.js` 中增加正则重写规则，构建期自动将本地路径映射为 `/images/文件名.png`；只需将图片批量上传至 Pages CMS「媒体」即可零修改正文显示 |
| **9** | **右侧大纲为空、侧边栏标题折行、同日文章顺序混乱** | ① 原大纲仅扫描 `h2/h3`，漏掉了 `h1/h4`；② 侧栏/大纲宽度偏窄；③ 同日发布的多篇文章无二级排序规则 | ① 扩展大纲扫描范围为 `h1~h4`；② 加宽左侧目录至 `336px`、右侧大纲至 `300px`；③ 新增 `order` 自定义权重字段，同日文章按标题自然排序与后台完全一致 |

---

## 📝 日常维护与本地调试

### 日常云端写作（推荐，0 本地依赖）
1. 打开 **Pages CMS**（https://app.pagescms.org）选择对应板块新建/编辑文章；
2. 未写完可打开 **`存为草稿`** 暂存云端；关闭草稿点保存后约 40 秒全站自动更新；
3. 批量迁移 Typora 旧笔记时，可直接将 `.md` 文件拖入 GitHub 对应 `content/` 目录，图片拖入 `public/images/`，无需手动改图片路径。

### 本地预览开发（可选，需 Node.js 18+）
```bash
npm install
npm run dev     # 启动本地热更新预览
npm run build   # 构建生产静态文件至 dist/
```

---

## 📄 License

本项目代码与个人原创笔记归 **Luminescence** 所有，欢迎交流学习，转载请注明出处。
