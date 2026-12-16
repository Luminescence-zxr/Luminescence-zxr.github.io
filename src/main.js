import './style.css'
import blogData from 'virtual:blog-data'

const { siteConfig, profile: defaultProfile, docs } = blogData
const DOC_MAP = Object.fromEntries(docs.map(d => [d.id, d]))

const app = document.getElementById('app')
app.innerHTML = `
  <div id="progress-bar"></div>
  <canvas id="bg-canvas"></canvas>
  <div class="aurora-layer"></div>

  <header class="navbar">
    <div class="nav-left">
      <button class="mobile-menu-btn" id="mobile-menu-btn" title="目录菜单">☰</button>
      <a class="brand" id="brand-home">
        <span class="brand-logo">L</span>
        <span>${siteConfig.brandName || 'Luminescence'}</span>
      </a>
      <nav class="nav-links">
        <button class="nav-link active" data-nav="home">首页</button>
        <button class="nav-link" data-nav="kb">📚 知识库</button>
        <button class="nav-link" data-nav="diy">🛠️ DIY项目</button>
        <button class="nav-link" data-nav="interview">💼 面经</button>
        <button class="nav-link" data-nav="tools">🧰 硬件工具</button>
      </nav>
    </div>
    <div class="nav-actions">
      <button class="icon-btn" id="open-search-btn">🔍 <span>搜索</span></button>
      <button class="icon-btn" id="theme-toggle-btn">🌙</button>
      <button class="icon-btn" id="customizer-toggle-btn">🎨 <span>风格</span></button>
    </div>
  </header>

  <div class="panel-drawer" id="customizer-panel">
    <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:14px;">
      <strong style="font-size:0.95rem;">🎨 实时外观与特效定制</strong>
      <button class="pill-btn" id="close-customizer-btn">✕</button>
    </div>
    <div class="panel-row">
      <span class="panel-label">主题配色</span>
      <div class="swatch-row" id="accent-swatches">
        <button class="swatch active" data-accent="cyan" style="background:#38bdf8" title="科技蓝"></button>
        <button class="swatch" data-accent="emerald" style="background:#10b981" title="示波器绿"></button>
        <button class="swatch" data-accent="violet" style="background:#a855f7" title="极光紫"></button>
        <button class="swatch" data-accent="amber" style="background:#f59e0b" title="熔岩橙"></button>
      </div>
    </div>
    <div class="panel-row">
      <span class="panel-label">动态背景特效</span>
      <div class="pill-group" id="bg-pills">
        <button class="pill-btn active" data-bg="circuit">粒子电路</button>
        <button class="pill-btn" data-bg="aurora">流光极光</button>
        <button class="pill-btn" data-bg="grid">工程网格</button>
      </div>
    </div>
    <div class="panel-row" style="margin-bottom:0;">
      <span class="panel-label">毛玻璃质感</span>
      <div class="pill-group" id="glass-pills">
        <button class="pill-btn active" data-glass="on">开启</button>
        <button class="pill-btn" data-glass="off">纯色卡片</button>
      </div>
    </div>
  </div>

  <div class="modal-backdrop" id="search-modal">
    <div class="search-modal">
      <input id="search-input" class="comment-input" placeholder="搜索笔记标题、标签、板块..." />
      <div id="search-results" style="margin-top:10px;max-height:300px;overflow-y:auto;"></div>
    </div>
  </div>

  <main>
    <!-- HOME VIEW -->
    <section id="home-view">
      <div class="home-shell">
        <div class="home-main-col">
          <div class="hero">
            <div>
              <div class="hero-badge">⚡ 嵌入式硬件 · 开关电源 · 电子 DIY</div>
              <h1>${siteConfig.siteTitle || 'Luminescence Lab'}</h1>
              <div class="typewriter"><span id="typewriter-text"></span><span class="cursor-blink"></span></div>
              <div>
                <div class="tech-stack-label">
                  <span>⚡ 核心技术栈</span>
                  <span>· 根据博客内容实时汇总（Top 6）</span>
                </div>
                <div class="tech-stack" id="auto-tech-stack"></div>
              </div>
            </div>

            <div class="profile-card">
              <button class="profile-edit-btn" id="open-profile-edit-btn" title="本地预览编辑（正式修改建议通过 Pages CMS 后台）">✏️</button>
              <div class="avatar-ring" id="home-avatar-ring" title="点击查看个人简历与详情">
                <div class="avatar-inner" id="home-avatar-inner"></div>
              </div>
              <div class="profile-name-link" id="home-profile-link" title="点击查看个人简历与详情">
                <span id="home-profile-name">Luminescence</span>
                <span class="name-arrow">↗</span>
              </div>
              <div class="profile-stats">
                <div><div class="stat-num" id="stat-notes">0</div><div class="stat-label">笔记数目</div></div>
                <div><div class="stat-num" id="stat-views">0</div><div class="stat-label">阅读量</div></div>
                <div><div class="stat-num" id="stat-comments">0</div><div class="stat-label">评论量</div></div>
                <div><div class="stat-num" id="stat-likes">0</div><div class="stat-label">点赞量</div></div>
              </div>
            </div>
          </div>

          <div class="heatmap-card">
            <div class="heatmap-top">
              <div class="heatmap-title">
                <span>📅 博客更新活跃度</span>
                <span style="font-size:0.86rem;font-weight:500;color:var(--text-secondary);">
                  <span class="heatmap-count" id="heatmap-total">0</span> 篇笔记更新 · <span id="heatmap-range-label"></span>
                </span>
              </div>
              <div style="display:flex;align-items:center;gap:6px;flex-wrap:wrap;">
                <button class="pill-btn" id="hm-prev-btn">◀ 更早</button>
                <span id="heatmap-period-pill" style="font-size:0.78rem;font-weight:600;color:var(--text-secondary);padding:0 6px;"></span>
                <button class="pill-btn" id="hm-next-btn">较新 ▶</button>
                <button class="pill-btn" id="hm-reset-btn" style="display:none;border-color:var(--accent);color:var(--accent);">回到最新</button>
              </div>
            </div>
            <div class="heatmap-box">
              <div class="heatmap-inner">
                <div class="heatmap-scroll-wrap">
                  <div class="heatmap-months" id="heatmap-months"></div>
                  <div class="heatmap-grid-row">
                    <div class="heatmap-weekdays">
                      <span></span><span>一</span><span></span><span>三</span><span></span><span>五</span><span></span>
                    </div>
                    <div class="heatmap-grid" id="heatmap-grid"></div>
                  </div>
                </div>
                <div class="heatmap-summary">
                  <div class="hm-stat-box"><div class="hm-stat-val" id="hm-stat-days">0 天</div><div class="hm-stat-lbl">活跃更新天数</div></div>
                  <div class="hm-stat-box"><div class="hm-stat-val" id="hm-stat-peak">0 篇</div><div class="hm-stat-lbl">单日最高发布</div></div>
                  <div class="hm-stat-box"><div class="hm-stat-val" id="hm-stat-month">--</div><div class="hm-stat-lbl">最活跃月份</div></div>
                  <div class="hm-stat-box"><div class="hm-stat-val" id="hm-stat-today" style="color:#f59e0b;">待更新</div><div class="hm-stat-lbl" id="hm-stat-today-lbl">今日</div></div>
                </div>
              </div>
              <div class="heatmap-footer">
                <span>💡 悬停查看日期与篇目，点击高亮方块直达文章</span>
                <div class="heatmap-legend">
                  <span class="hm-cell is-today" style="animation:none;margin-right:2px;"></span>
                  <span style="margin-right:10px;color:#f59e0b;font-weight:600;">今天</span>
                  <span>更少</span>
                  <span class="hm-cell" data-level="0"></span>
                  <span class="hm-cell" data-level="1"></span>
                  <span class="hm-cell" data-level="2"></span>
                  <span class="hm-cell" data-level="3"></span>
                  <span class="hm-cell" data-level="4"></span>
                  <span>更多</span>
                </div>
              </div>
            </div>
          </div>

          <div class="home-feed-wrap">
            <div class="dash-card">
              <div class="dash-header">
                <div class="dash-title">🔥 笔记动态</div>
                <div class="mini-tabs" id="feed-tabs">
                  <button class="mini-tab active" data-mode="recent">最新发布</button>
                  <button class="mini-tab" data-mode="popular">最多阅读</button>
                  <button class="mini-tab" data-mode="liked">最多点赞</button>
                </div>
              </div>
              <div class="post-feed" id="home-post-feed"></div>
            </div>
          </div>
        </div>

        <aside class="home-side-col">
          <div class="widget-card">
            <div class="widget-head">
              <span>🕐 实时时间 &amp; 天气</span>
              <span id="clock-greeting" style="color:var(--accent);">实验室在线</span>
            </div>
            <div class="clock-time" id="live-clock">00:00:00</div>
            <div class="clock-date" id="live-date"></div>
            <div class="weather-strip">
              <button class="weather-city-btn" id="weather-city-btn" title="点击切换城市">
                <span>📍</span><span id="weather-city">${siteConfig.defaultCity || '重庆市'}</span>
              </button>
              <span id="weather-info" style="color:var(--accent);font-weight:600;">加载天气中...</span>
            </div>
          </div>

          <div class="widget-card">
            <div class="widget-head">
              <span>📟 迷你示波器</span>
              <button class="status-chip" id="lab-status-btn" title="点击切换状态">
                <span class="status-dot"></span><span id="lab-status-text">⚡ 正在调板</span>
              </button>
            </div>
            <div class="scope-canvas-wrap">
              <canvas id="mini-scope" width="256" height="86"></canvas>
              <span class="scope-badge" id="scope-label">CH1: PWM 500kHz</span>
            </div>
            <div class="pill-group" id="scope-pills" style="justify-content:space-between;">
              <button class="pill-btn active" data-wave="pwm">PWM方波</button>
              <button class="pill-btn" data-wave="buck">电感三角波</button>
              <button class="pill-btn" data-wave="sine">正弦波</button>
            </div>
          </div>

          <div class="widget-card">
            <div class="widget-head">
              <span>⚡ 硬件避坑小贴士</span>
              <button class="pill-btn" id="next-quote-btn" style="padding:2px 8px;font-size:0.74rem;">换一条 ↻</button>
            </div>
            <div class="quote-text" id="hw-quote"></div>
          </div>
        </aside>
      </div>
    </section>

    <!-- DOCS VIEW (KB / DIY / INTERVIEW strictly isolated) -->
    <section id="docs-view">
      <div class="docs-layout">
        <aside class="sidebar" id="sidebar">
          <div class="sidebar-section-header" id="sidebar-section-header">📚 知识库目录</div>
          <div id="sidebar-tree"></div>
        </aside>
        <article class="doc-main">
          <div class="article-card">
            <div class="breadcrumb" id="doc-breadcrumb"></div>
            <h1 class="article-title" id="doc-title"></h1>
            <div class="article-meta" id="doc-meta"></div>
            <div class="doc-body" id="doc-body"></div>
            <div class="article-like-bar">
              <button class="article-like-cta" id="article-like-cta">
                <span id="article-like-cta-icon">🤍</span>
                <span id="article-like-cta-text">觉得有帮助？点个赞</span>
                <strong id="article-like-cta-num">0</strong>
              </button>
            </div>
          </div>
          <section class="comments-section">
            <h3 style="font-size:1.1rem;margin-bottom:6px;">💬 匿名讨论区（免注册 · 自动楼层）</h3>
            <p style="font-size:0.8rem;color:var(--text-muted);margin-bottom:16px;">路人无需注册账号即可匿名评论，自动分配 1楼/2楼 编号；博主回复自动携带认证徽章。</p>
            <div id="twikoo-mount"></div>
          </section>
        </article>
        <aside class="toc">
          <div class="toc-title">本页大纲</div>
          <ul class="toc-list" id="toc-list"></ul>
        </aside>
      </div>
    </section>

    <!-- HARDWARE TOOLS VIEW -->
    <section id="tools-view">
      <h1 style="font-size:1.85rem;background:linear-gradient(120deg,var(--text-primary),var(--accent));-webkit-background-clip:text;-webkit-text-fill-color:transparent;">🧰 硬件工程师常用计算工具箱</h1>
      <p style="color:var(--text-secondary);font-size:0.92rem;margin-top:4px;">画原理图、调开关电源与 PCB Layout 高频参数实时速算，纯前端运行，离线可用。</p>
      <div class="tools-grid">
        <div class="tool-card">
          <div class="tool-card-head"><div class="tool-card-title">📏 电阻分压计算器</div><span class="tool-card-tag">模拟 / 反馈</span></div>
          <div class="calc-grid">
            <div class="calc-field"><label>输入电压 Vin (V)</label><input id="t-div-vin" type="number" step="0.1" value="12"></div>
            <div class="calc-field"><label>上电阻 R1 (kΩ)</label><input id="t-div-r1" type="number" step="0.1" value="10"></div>
            <div class="calc-field"><label>下电阻 R2 (kΩ)</label><input id="t-div-r2" type="number" step="0.1" value="3.3"></div>
            <div class="calc-field"><label>静态电流 I (mA)</label><input id="t-div-i" type="text" readonly value="-" style="opacity:0.75;"></div>
          </div>
          <div class="calc-result"><div><div class="calc-result-sub">输出分压 Vout</div><div class="calc-result-val" id="t-div-out">--</div></div><div class="calc-result-sub" id="t-div-extra"></div></div>
        </div>
        <div class="tool-card">
          <div class="tool-card-head"><div class="tool-card-title">⚡ Buck 电感与电流速算</div><span class="tool-card-tag">开关电源</span></div>
          <div class="calc-grid">
            <div class="calc-field"><label>输入 Vin (V)</label><input id="t-buck-vin" type="number" step="0.5" value="24"></div>
            <div class="calc-field"><label>输出 Vout (V)</label><input id="t-buck-vout" type="number" step="0.1" value="5"></div>
            <div class="calc-field"><label>开关频率 fsw (kHz)</label><input id="t-buck-fsw" type="number" step="10" value="500"></div>
            <div class="calc-field"><label>满载电流 Iout (A)</label><input id="t-buck-iout" type="number" step="0.5" value="3"></div>
          </div>
          <div class="calc-result"><div><div class="calc-result-sub">推荐电感 L (纹波率 30%)</div><div class="calc-result-val" id="t-buck-out">--</div></div><div class="calc-result-sub" id="t-buck-extra"></div></div>
        </div>
        <div class="tool-card">
          <div class="tool-card-head"><div class="tool-card-title">🌊 RC 滤波器截止频率</div><span class="tool-card-tag">信号滤波</span></div>
          <div class="calc-grid">
            <div class="calc-field"><label>电阻 R (kΩ)</label><input id="t-rc-r" type="number" step="0.1" value="10"></div>
            <div class="calc-field"><label>电容 C (nF)</label><input id="t-rc-c" type="number" step="1" value="10"></div>
          </div>
          <div class="calc-result"><div><div class="calc-result-sub">-3dB 截止频率 fc</div><div class="calc-result-val" id="t-rc-out">--</div></div><div class="calc-result-sub" id="t-rc-extra"></div></div>
        </div>
        <div class="tool-card">
          <div class="tool-card-head"><div class="tool-card-title">💡 LED 限流电阻计算</div><span class="tool-card-tag">基础外设</span></div>
          <div class="calc-grid">
            <div class="calc-field"><label>供电电压 Vs (V)</label><input id="t-led-vs" type="number" step="0.1" value="5"></div>
            <div class="calc-field"><label>LED 压降 Vf (V)</label><input id="t-led-vf" type="number" step="0.1" value="2.0"></div>
            <div class="calc-field"><label>目标电流 If (mA)</label><input id="t-led-if" type="number" step="1" value="10"></div>
            <div class="calc-field"><label>电阻功耗 P (mW)</label><input id="t-led-p" type="text" readonly value="-" style="opacity:0.75;"></div>
          </div>
          <div class="calc-result"><div><div class="calc-result-sub">建议限流电阻 R</div><div class="calc-result-val" id="t-led-out">--</div></div><div class="calc-result-sub" id="t-led-extra"></div></div>
        </div>
        <div class="tool-card">
          <div class="tool-card-head"><div class="tool-card-title">🟢 PCB 走线载流线宽估算</div><span class="tool-card-tag">IPC-2221 外层</span></div>
          <div class="calc-grid">
            <div class="calc-field"><label>持续电流 I (A)</label><input id="t-pcb-i" type="number" step="0.5" value="3"></div>
            <div class="calc-field"><label>允许温升 ΔT (℃)</label><input id="t-pcb-dt" type="number" step="5" value="10"></div>
            <div class="calc-field" style="grid-column:span 2;"><label>铜箔厚度 (oz)</label>
              <select id="t-pcb-oz"><option value="1" selected>1 oz (35 μm · 常规板)</option><option value="2">2 oz (70 μm · 电源大电流板)</option></select>
            </div>
          </div>
          <div class="calc-result"><div><div class="calc-result-sub">最小推荐线宽</div><div class="calc-result-val" id="t-pcb-out">--</div></div><div class="calc-result-sub" id="t-pcb-extra"></div></div>
        </div>
        <div class="tool-card">
          <div class="tool-card-head"><div class="tool-card-title">📈 电压增益与 dB 换算</div><span class="tool-card-tag">环路 / 伯德图</span></div>
          <div class="calc-grid">
            <div class="calc-field"><label>电压增益倍数 Av (V/V)</label><input id="t-db-av" type="number" step="1" value="10"></div>
            <div class="calc-field"><label>分贝值 (dB)</label><input id="t-db-val" type="number" step="1" value="20"></div>
          </div>
          <div class="calc-result"><div><div class="calc-result-sub">换算公式 20·log10(Av)</div><div class="calc-result-val" id="t-db-out">--</div></div><div class="calc-result-sub">双向实时同步</div></div>
        </div>
      </div>
    </section>

    <!-- PROFILE & RESUME VIEW -->
    <section id="profile-view">
      <div class="resume-header-card">
        <div class="resume-id">
          <div class="resume-avatar"><div class="resume-avatar-inner" id="resume-avatar-inner"></div></div>
          <div>
            <h1 id="resume-name" style="font-size:1.7rem;margin-bottom:4px;">Luminescence</h1>
            <p id="resume-bio" style="color:var(--text-secondary);font-size:0.94rem;margin-bottom:6px;"></p>
            <div id="resume-contact" style="font-size:0.82rem;color:var(--accent);"></div>
          </div>
        </div>
        <div style="display:flex;gap:10px;flex-wrap:wrap;">
          <button class="btn-primary" id="resume-edit-btn">✏️ 编辑资料</button>
          <button class="btn-ghost" id="resume-back-btn">← 返回首页</button>
        </div>
      </div>
      <div class="resume-grid">
        <div class="resume-section"><h3>🎓 教育背景</h3><div class="resume-body" id="resume-edu"></div></div>
        <div class="resume-section"><h3>⚡ 专业技能</h3><div class="resume-body" id="resume-skills"></div></div>
        <div class="resume-section full"><h3>🔬 代表项目与科研经历</h3><div class="resume-body" id="resume-projects"></div></div>
        <div class="resume-section full"><h3>🏆 荣誉奖项 / 开源与论文</h3><div class="resume-body" id="resume-awards"></div></div>
      </div>
    </section>
  </main>

  <div class="modal-backdrop" id="profile-modal">
    <div class="edit-modal">
      <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:14px;">
        <strong style="font-size:1rem;">✏️ 编辑个人资料、头像与简历（本地预览）</strong>
        <button class="pill-btn" id="close-profile-modal">✕</button>
      </div>
      <p style="font-size:0.78rem;color:var(--text-muted);margin-bottom:12px;">提示：若需永久全网生效，请在 Pages CMS 网页后台直接编辑「👤 个人资料与简历」。</p>
      <div class="edit-field"><label>更换头像（上传本地图片或填写链接）</label>
        <input type="file" id="edit-avatar-file" accept="image/*" style="margin-bottom:6px;" />
        <input id="edit-avatar-url" placeholder="https://github.com/Luminescence-zxr.png" />
      </div>
      <div class="edit-field"><label>博主名称</label><input id="edit-name" /></div>
      <div class="edit-field"><label>个人简介</label><input id="edit-bio" /></div>
      <div class="edit-field"><label>联系方式 / 主页</label><input id="edit-contact" /></div>
      <div class="edit-field"><label>🎓 教育背景</label><textarea id="edit-edu"></textarea></div>
      <div class="edit-field"><label>⚡ 专业技能</label><textarea id="edit-skills"></textarea></div>
      <div class="edit-field"><label>🔬 代表项目与科研经历</label><textarea id="edit-projects"></textarea></div>
      <div class="edit-field"><label>🏆 荣誉奖项 / 开源与论文</label><textarea id="edit-awards"></textarea></div>
      <div style="display:flex;justify-content:flex-end;gap:10px;margin-top:12px;">
        <button class="btn-ghost" id="cancel-profile-modal">取消</button>
        <button class="btn-primary" id="save-profile-modal">保存</button>
      </div>
    </div>
  </div>

  <div class="hm-tooltip" id="hm-tooltip"></div>
`

/* ===================== STATE & HELPERS ===================== */
let currentDocId = docs[0]?.id || ''
let currentFeedMode = 'recent'
let heatmapOffset = 0
let lastHeatmapSpan = 0
let pendingAvatarData = null

function escapeHtml(str = '') {
  return String(str).replace(/[&<>"']/g, m => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[m]))
}

function getProfile() {
  const saved = localStorage.getItem('luminescence_profile_override')
  if (saved) {
    try { return { ...defaultProfile, ...JSON.parse(saved) } } catch {}
  }
  return { ...defaultProfile }
}

function getDocViews(id) {
  return parseInt(localStorage.getItem('lum_v_' + id) || '0', 10)
}
function incDocViews(id) {
  const next = getDocViews(id) + 1
  localStorage.setItem('lum_v_' + id, String(next))
  return next
}
function isDocLiked(id) {
  return localStorage.getItem('lum_liked_' + id) === '1'
}
function getDocLikes(id) {
  return parseInt(localStorage.getItem('lum_like_cnt_' + id) || '0', 10)
}
function toggleDocLike(id) {
  const liked = !isDocLiked(id)
  const cnt = Math.max(0, getDocLikes(id) + (liked ? 1 : -1))
  localStorage.setItem('lum_liked_' + id, liked ? '1' : '0')
  localStorage.setItem('lum_like_cnt_' + id, String(cnt))
  updateArticleMetaStats(id)
  updateHomeStats()
}
function getLocalComments(id) {
  try { return JSON.parse(localStorage.getItem('lum_cmt_' + id) || '[]') } catch { return [] }
}
function getDocCommentCount(id) {
  const cloud = parseInt(sessionStorage.getItem('lum_twikoo_cnt_' + id) || '-1', 10)
  return cloud >= 0 ? cloud : getLocalComments(id).length
}

/* ===================== PROFILE UI ===================== */
function renderProfileUI() {
  const p = getProfile()
  const avatarUrl = p.avatar || 'https://github.com/Luminescence-zxr.png'
  const avatarHtml = `<img src="${escapeHtml(avatarUrl)}" alt="avatar" onerror="this.parentElement.textContent='🔬'" />`
  document.getElementById('home-avatar-inner').innerHTML = avatarHtml
  document.getElementById('home-profile-name').textContent = p.name || 'Luminescence'
  document.getElementById('resume-avatar-inner').innerHTML = avatarHtml
  document.getElementById('resume-name').textContent = p.name || 'Luminescence'

  const setField = (elId, val, placeholder) => {
    const el = document.getElementById(elId)
    if (val && val.trim()) {
      el.textContent = val
      el.classList.remove('resume-empty')
    } else {
      el.textContent = placeholder
      el.classList.add('resume-empty')
    }
  }
  setField('resume-bio', p.bio, '暂未填写个人简介')
  setField('resume-contact', p.contact, '暂未填写联系方式（可在 Pages CMS 网页后台完善）')
  setField('resume-edu', p.edu, '暂未填写教育背景')
  setField('resume-skills', p.skills, '暂未填写专业技能')
  setField('resume-projects', p.projects, '暂未填写项目与科研经历')
  setField('resume-awards', p.awards, '暂未填写荣誉奖项')
}

/* ===================== VIEWS & NAVIGATION ===================== */
function setActiveNav(key) {
  document.querySelectorAll('.nav-link').forEach(btn => btn.classList.toggle('active', btn.dataset.nav === key))
}

function showHome() {
  document.getElementById('home-view').style.display = 'block'
  document.getElementById('docs-view').style.display = 'none'
  document.getElementById('tools-view').style.display = 'none'
  document.getElementById('profile-view').style.display = 'none'
  setActiveNav('home')
  renderProfileUI()
  updateHomeStats()
  renderAutoTechStack()
  renderHomeFeed(currentFeedMode)
  renderHeatmap()
  window.scrollTo({ top: 0, behavior: 'smooth' })
}

function showTools() {
  document.getElementById('home-view').style.display = 'none'
  document.getElementById('docs-view').style.display = 'none'
  document.getElementById('tools-view').style.display = 'block'
  document.getElementById('profile-view').style.display = 'none'
  setActiveNav('tools')
  initAllCalculators()
  window.scrollTo({ top: 0, behavior: 'smooth' })
}

function showProfile() {
  document.getElementById('home-view').style.display = 'none'
  document.getElementById('docs-view').style.display = 'none'
  document.getElementById('tools-view').style.display = 'none'
  document.getElementById('profile-view').style.display = 'block'
  setActiveNav('')
  renderProfileUI()
  window.scrollTo({ top: 0, behavior: 'smooth' })
}

function renderSidebarForSection(navSection, activeDocId) {
  const titles = { kb: '📚 知识库目录', diy: '🛠️ DIY 项目列表', interview: '💼 求职面经汇总' }
  document.getElementById('sidebar-section-header').textContent = titles[navSection] || '📚 目录'

  const sectionDocs = docs.filter(d => d.nav === navSection)
  const groups = new Map()
  for (const d of sectionDocs) {
    if (!groups.has(d.group)) groups.set(d.group, { label: d.groupLabel, order: d.order, items: [] })
    groups.get(d.group).items.push(d)
  }
  const sortedGroups = Array.from(groups.values()).sort((a, b) => a.order - b.order)

  const treeEl = document.getElementById('sidebar-tree')
  treeEl.innerHTML = sortedGroups.map(g => `
    <div class="tree-group">
      <button class="tree-folder">
        <span>${g.label}</span><span class="chevron">▼</span>
      </button>
      <div class="tree-items">
        ${g.items.map(item => `
          <button class="tree-item ${item.id === activeDocId ? 'active' : ''}" data-doc="${item.id}">${escapeHtml(item.title)}</button>
        `).join('')}
      </div>
    </div>
  `).join('')

  treeEl.querySelectorAll('.tree-folder').forEach(btn => {
    btn.addEventListener('click', () => btn.parentElement.classList.toggle('collapsed'))
  })
  treeEl.querySelectorAll('.tree-item').forEach(btn => {
    btn.addEventListener('click', () => openDoc(btn.dataset.doc))
  })
}

function openDoc(docId) {
  const doc = DOC_MAP[docId]
  if (!doc) return
  currentDocId = docId

  document.getElementById('home-view').style.display = 'none'
  document.getElementById('docs-view').style.display = 'block'
  document.getElementById('tools-view').style.display = 'none'
  document.getElementById('profile-view').style.display = 'none'
  document.getElementById('sidebar').classList.remove('mobile-open')

  setActiveNav(doc.nav)
  renderSidebarForSection(doc.nav, docId)

  const views = incDocViews(docId)
  const comments = getDocCommentCount(docId)
  const likes = getDocLikes(docId)
  const liked = isDocLiked(docId)
  updateHomeStats()

  document.getElementById('doc-breadcrumb').textContent = doc.category
  document.getElementById('doc-title').textContent = doc.title
  document.getElementById('doc-meta').innerHTML = `
    <div class="meta-row">
      <span>📅 更新于 ${doc.date}</span>
      ${doc.tags.map(t => `<span class="meta-tag"># ${escapeHtml(t)}</span>`).join('')}
    </div>
    <div class="article-stats-row">
      <span class="article-stat-item">👁️ 阅读量 <strong id="article-view-count">${views}</strong></span>
      <span class="article-stat-item article-stat-link" id="jump-to-comments">💬 评论量 <strong id="article-comment-count">${comments}</strong></span>
      <button class="like-pill-btn ${liked ? 'liked' : ''}" id="article-like-top-btn">
        <span id="article-like-top-icon">${liked ? '❤️' : '🤍'}</span> 点赞量 <strong id="article-like-count">${likes}</strong>
      </button>
    </div>
  `
  document.getElementById('jump-to-comments').addEventListener('click', () => {
    document.querySelector('.comments-section').scrollIntoView({ behavior: 'smooth' })
  })
  document.getElementById('article-like-top-btn').addEventListener('click', () => toggleDocLike(docId))
  updateArticleMetaStats(docId)

  const bodyEl = document.getElementById('doc-body')
  bodyEl.innerHTML = doc.html
  bodyEl.querySelectorAll('[data-copy="1"]').forEach(btn => {
    btn.addEventListener('click', () => {
      const code = btn.closest('.code-wrap').querySelector('pre').innerText
      navigator.clipboard.writeText(code).then(() => {
        btn.textContent = '已复制 ✓'
        setTimeout(() => (btn.textContent = '复制代码'), 1500)
      })
    })
  })

  if (window.renderMathInElement) {
    window.renderMathInElement(bodyEl, {
      delimiters: [
        { left: '$$', right: '$$', display: true },
        { left: '$', right: '$', display: false },
      ],
    })
  }

  const headings = bodyEl.querySelectorAll('h2, h3')
  document.getElementById('toc-list').innerHTML = Array.from(headings)
    .map(h => `<li><a href="#${h.id}" class="${h.tagName === 'H3' ? 'sub' : ''}">${h.textContent}</a></li>`)
    .join('')

  mountComments(docId)
  window.scrollTo({ top: 0, behavior: 'smooth' })
}

function updateArticleMetaStats(id) {
  const likes = getDocLikes(id)
  const liked = isDocLiked(id)
  const setTxt = (elId, txt) => { const el = document.getElementById(elId); if (el) el.textContent = txt }
  setTxt('article-view-count', getDocViews(id))
  setTxt('article-comment-count', getDocCommentCount(id))
  setTxt('article-like-count', likes)
  setTxt('article-like-top-icon', liked ? '❤️' : '🤍')
  setTxt('article-like-cta-icon', liked ? '❤️' : '🤍')
  setTxt('article-like-cta-text', liked ? '已点赞感谢支持' : '觉得有帮助？点个赞')
  setTxt('article-like-cta-num', likes)
  document.getElementById('article-like-top-btn')?.classList.toggle('liked', liked)
  document.getElementById('article-like-cta')?.classList.toggle('liked', liked)
}

/* ===================== COMMENTS (TWIKOO CLOUD + LOCAL FALLBACK) ===================== */
function mountComments(docId) {
  const mountEl = document.getElementById('twikoo-mount')
  const envId = (siteConfig.twikooEnvId || '').trim()
  if (envId && window.twikoo) {
    mountEl.innerHTML = '<div id="tcomment"></div>'
    window.twikoo.init({ envId, el: '#tcomment', path: `/post/${docId}` })
    window.twikoo.getCommentsCount({ envId, urls: [`/post/${docId}`], includeReply: true }).then(res => {
      if (res?.[0]) {
        sessionStorage.setItem('lum_twikoo_cnt_' + docId, String(res[0].count))
        updateArticleMetaStats(docId)
        updateHomeStats()
      }
    }).catch(() => {})
    return
  }

  // Fallback interactive anonymous comments before Twikoo envId is configured
  const renderLocal = () => {
    const list = getLocalComments(docId)
    mountEl.innerHTML = `
      <div style="margin-bottom:14px;padding:10px 14px;border-radius:10px;background:var(--accent-soft);font-size:0.8rem;color:var(--text-secondary);">
        💡 当前为本地匿名评论体验模式；按 <code>DEPLOY_GUIDE.md</code> 填入免费的 <code>twikooEnvId</code> 后，即刻自动切换为全网云端同步评论。
      </div>
      <div style="display:flex;flex-direction:column;gap:10px;margin-bottom:18px;">
        <input id="lc-nick" class="comment-input" placeholder="昵称（选填，留空自动分配随机匿名编号）" />
        <textarea id="lc-text" class="comment-textarea" placeholder="写下你的评论或提问..."></textarea>
        <div style="display:flex;justify-content:flex-end;">
          <button class="btn-primary" id="lc-submit">发表匿名评论</button>
        </div>
      </div>
      <div>
        ${list.length ? list.map(c => `
          <div class="comment-item">
            <div class="comment-top">
              <div><span class="floor-badge">${c.floor}楼</span><strong>${escapeHtml(c.author)}</strong></div>
              <span style="color:var(--text-muted);font-size:0.78rem;">${c.time}</span>
            </div>
            <div>${escapeHtml(c.text)}</div>
          </div>
        `).join('') : '<p style="text-align:center;color:var(--text-muted);font-size:0.86rem;">暂无评论，快来抢占 1楼！</p>'}
      </div>
    `
    document.getElementById('lc-submit').addEventListener('click', () => {
      const txt = document.getElementById('lc-text').value.trim()
      if (!txt) return
      const nick = document.getElementById('lc-nick').value.trim() || `匿名访客 #${Math.floor(1000 + Math.random() * 9000)}`
      const now = new Date()
      const time = `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, '0')}-${String(now.getDate()).padStart(2, '0')} ${String(now.getHours()).padStart(2, '0')}:${String(now.getMinutes()).padStart(2, '0')}`
      list.push({ floor: list.length + 1, author: nick, time, text: txt })
      localStorage.setItem('lum_cmt_' + docId, JSON.stringify(list))
      updateArticleMetaStats(docId)
      updateHomeStats()
      renderLocal()
    })
  }
  renderLocal()
}

/* ===================== STATS, TECH STACK & FEED ===================== */
function updateHomeStats() {
  let views = 0, comments = 0, likes = 0
  for (const d of docs) {
    views += getDocViews(d.id)
    comments += getDocCommentCount(d.id)
    likes += getDocLikes(d.id)
  }
  document.getElementById('stat-notes').textContent = docs.length
  document.getElementById('stat-views').textContent = views.toLocaleString('en-US')
  document.getElementById('stat-comments').textContent = comments
  document.getElementById('stat-likes').textContent = likes
}

function renderAutoTechStack() {
  const freq = {}
  for (const d of docs) {
    for (const tag of d.tags) {
      if (!freq[tag]) freq[tag] = { count: 0, docId: d.id }
      freq[tag].count++
    }
  }
  const top6 = Object.entries(freq).sort((a, b) => b[1].count - a[1].count).slice(0, 6)
  const el = document.getElementById('auto-tech-stack')
  el.innerHTML = top6.map(([tag, info]) => `
    <button class="tech-pill" data-doc="${info.docId}">
      <span># ${escapeHtml(tag)}</span>
      <span class="tech-pill-count">${info.count}篇</span>
    </button>
  `).join('')
  el.querySelectorAll('.tech-pill').forEach(btn => btn.addEventListener('click', () => openDoc(btn.dataset.doc)))
}

function renderHomeFeed(mode) {
  currentFeedMode = mode
  const items = docs.map(d => ({ ...d, views: getDocViews(d.id), comments: getDocCommentCount(d.id), likes: getDocLikes(d.id) }))
  if (mode === 'popular') items.sort((a, b) => b.views - a.views)
  else if (mode === 'liked') items.sort((a, b) => b.likes - a.likes)
  else items.sort((a, b) => b.date.localeCompare(a.date))

  const feedEl = document.getElementById('home-post-feed')
  feedEl.innerHTML = items.slice(0, 6).map(item => `
    <div class="feed-item" data-doc="${item.id}">
      <div class="feed-main">
        <div class="feed-title">${escapeHtml(item.title)}</div>
        <div class="feed-sub">
          <span class="feed-badge">${item.category}</span>
          <span>📅 ${item.date}</span>
          <span>👁️ ${item.views}</span>
          <span>💬 ${item.comments}</span>
          <span>❤️ ${item.likes}</span>
        </div>
      </div>
      <span style="color:var(--text-muted);">→</span>
    </div>
  `).join('')
  feedEl.querySelectorAll('.feed-item').forEach(el => el.addEventListener('click', () => openDoc(el.dataset.doc)))
}

/* ===================== STRICT FULL-MONTH HEATMAP (7M / 3M ADAPTIVE) ===================== */
function getHeatmapMonthSpan() {
  return window.innerWidth >= 1180 ? 7 : 3
}

function renderHeatmap() {
  const grid = document.getElementById('heatmap-grid')
  const monthsEl = document.getElementById('heatmap-months')
  const tooltip = document.getElementById('hm-tooltip')

  const actMap = {}
  for (const d of docs) {
    if (!actMap[d.date]) actMap[d.date] = { count: 0, titles: [], docId: d.id }
    actMap[d.date].count++
    actMap[d.date].titles.push(d.title)
  }

  const now = new Date()
  const anchorToday = new Date(now.getFullYear(), now.getMonth(), now.getDate())
  const todayStr = `${anchorToday.getFullYear()}-${String(anchorToday.getMonth() + 1).padStart(2, '0')}-${String(anchorToday.getDate()).padStart(2, '0')}`

  const span = getHeatmapMonthSpan()
  lastHeatmapSpan = span
  const endMonthIdx = anchorToday.getMonth() + heatmapOffset * span
  const startDate = new Date(anchorToday.getFullYear(), endMonthIdx - (span - 1), 1)
  const endDate = new Date(anchorToday.getFullYear(), endMonthIdx + 1, 0)

  const fmtYMD = d => `${d.getFullYear()}.${d.getMonth() + 1}.${d.getDate()}`
  document.getElementById('heatmap-period-pill').textContent = `${fmtYMD(startDate)} - ${fmtYMD(endDate)}`
  document.getElementById('heatmap-range-label').textContent =
    heatmapOffset === 0 ? (span === 7 ? '近半年完整月视图' : '本季度完整月视图') : `${startDate.getFullYear()}年${startDate.getMonth() + 1}月 ~ ${endDate.getFullYear()}年${endDate.getMonth() + 1}月`

  const nextBtn = document.getElementById('hm-next-btn')
  const resetBtn = document.getElementById('hm-reset-btn')
  nextBtn.disabled = heatmapOffset >= 0
  nextBtn.style.opacity = heatmapOffset >= 0 ? '0.45' : '1'
  resetBtn.style.display = heatmapOffset < 0 ? 'inline-block' : 'none'

  const cells = []
  const monthLabels = []
  let totalPosts = 0, activeDays = 0, peakDay = 0
  const monthTotals = {}

  const leadingBlank = startDate.getDay()
  for (let i = 0; i < leadingBlank; i++) cells.push('<span class="hm-cell hm-spacer"></span>')

  const cur = new Date(startDate)
  let cellIndex = leadingBlank
  let lastMonth = -1
  while (cur <= endDate) {
    const weekIdx = Math.floor(cellIndex / 7)
    while (monthLabels.length <= weekIdx) monthLabels.push('')
    const y = cur.getFullYear(), m = cur.getMonth(), d = cur.getDate()
    const dateStr = `${y}-${String(m + 1).padStart(2, '0')}-${String(d).padStart(2, '0')}`
    if (m !== lastMonth) { monthLabels[weekIdx] = `${m + 1}月`; lastMonth = m }

    const entry = actMap[dateStr] || null
    const isToday = dateStr === todayStr
    const isFuture = cur > anchorToday
    const count = !isFuture && entry ? entry.count : 0
    totalPosts += count
    if (count > 0) {
      activeDays++
      if (count > peakDay) peakDay = count
      const mk = `${m + 1}月`
      monthTotals[mk] = (monthTotals[mk] || 0) + count
    }
    const level = isFuture || count === 0 ? 0 : Math.min(4, count)
    const clickable = !isFuture && entry?.docId ? 'clickable' : ''
    const docAttr = !isFuture && entry?.docId ? `data-docid="${entry.docId}"` : ''
    const titleText = !isFuture && entry ? entry.titles.join(' / ') : ''
    cells.push(`<span class="hm-cell ${clickable} ${isToday ? 'is-today' : ''} ${isFuture ? 'is-future' : ''}" data-today="${isToday ? '1' : '0'}" data-future="${isFuture ? '1' : '0'}" data-level="${level}" data-date="${dateStr}" data-count="${count}" data-titles="${escapeHtml(titleText)}" ${docAttr}></span>`)

    cur.setDate(cur.getDate() + 1)
    cellIndex++
  }

  monthsEl.innerHTML = monthLabels.map(l => `<span>${l}</span>`).join('')
  grid.innerHTML = cells.join('')
  document.getElementById('heatmap-total').textContent = totalPosts

  const topM = Object.entries(monthTotals).sort((a, b) => b[1] - a[1])[0]
  const todayEntry = actMap[todayStr]
  document.getElementById('hm-stat-days').textContent = `${activeDays} 天`
  document.getElementById('hm-stat-peak').textContent = `${peakDay} 篇`
  document.getElementById('hm-stat-month').textContent = topM ? `${topM[0]} (${topM[1]}篇)` : '暂无'
  document.getElementById('hm-stat-today').textContent = todayEntry ? `已更 ${todayEntry.count} 篇` : '待更新'
  document.getElementById('hm-stat-today-lbl').textContent = `今日 · ${todayStr}`

  grid.querySelectorAll('.hm-cell:not(.hm-spacer)').forEach(cell => {
    cell.addEventListener('mouseenter', e => {
      const date = cell.dataset.date, cnt = parseInt(cell.dataset.count, 10), titles = cell.dataset.titles
      const prefix = cell.dataset.today === '1' ? '<span style="color:#f59e0b;font-weight:700;">📍 今天 · </span>' : ''
      tooltip.innerHTML = cell.dataset.future === '1'
        ? `<strong>${date}</strong> · 本月待到来日期`
        : cnt > 0
          ? `${prefix}<strong>${date}</strong> · 发布 <strong style="color:var(--accent)">${cnt}</strong> 篇<br><span style="color:#cbd5e1;">${titles}</span>`
          : `${prefix}<strong>${date}</strong> · 暂无新笔记发布`
      tooltip.style.display = 'block'
      tooltip.style.left = Math.min(e.clientX + 14, window.innerWidth - 270) + 'px'
      tooltip.style.top = Math.max(e.clientY - 56, 12) + 'px'
    })
    cell.addEventListener('mouseleave', () => (tooltip.style.display = 'none'))
    if (cell.dataset.docid) {
      cell.addEventListener('click', () => { tooltip.style.display = 'none'; openDoc(cell.dataset.docid) })
    }
  })
}

/* ===================== SIDEBAR WIDGETS (CLOCK, CHONGQING WEATHER, SCOPE, TIPS) ===================== */
function updateClock() {
  const now = new Date()
  const weeks = ['星期日', '星期一', '星期二', '星期三', '星期四', '星期五', '星期六']
  document.getElementById('live-clock').textContent = now.toTimeString().slice(0, 8)
  document.getElementById('live-date').textContent = `${now.getFullYear()}年${now.getMonth() + 1}月${now.getDate()}日 · ${weeks[now.getDay()]}`
  const h = now.getHours()
  document.getElementById('clock-greeting').textContent =
    h < 6 ? '深夜调板注意休息' : h < 12 ? '早安 · 实验室开工' : h < 14 ? '午间小憩' : h < 18 ? '下午好 · 专注研发' : '晚间学习时间'
}

function translateWeatherToZh(raw) {
  if (!raw) return '多云'
  if (/[\u4e00-\u9fa5]/.test(raw)) return raw
  const s = raw.toLowerCase()
  if (s.includes('thunder')) return '雷阵雨'
  if (s.includes('heavy rain')) return '大雨'
  if (s.includes('moderate rain')) return '中雨'
  if (s.includes('light rain') || s.includes('drizzle') || s.includes('patchy rain')) return '小雨'
  if (s.includes('rain') || s.includes('shower')) return '阵雨'
  if (s.includes('snow')) return '雨夹雪'
  if (s.includes('fog') || s.includes('mist') || s.includes('haze')) return '雾霾'
  if (s.includes('overcast')) return '阴'
  if (s.includes('partly cloudy')) return '多云'
  if (s.includes('cloudy')) return '阴转多云'
  if (s.includes('sunny') || s.includes('clear')) return '晴'
  return '多云'
}

async function loadWeather(customCity) {
  const city = customCity || localStorage.getItem('lum_city') || siteConfig.defaultCity || '重庆市'
  const cityEl = document.getElementById('weather-city')
  const infoEl = document.getElementById('weather-info')
  cityEl.textContent = city
  try {
    const resp = await fetch(`https://wttr.in/${encodeURIComponent(city)}?format=j1&lang=zh`, { signal: AbortSignal.timeout(4500) })
    if (!resp.ok) throw new Error('err')
    const data = await resp.json()
    const cur = data.current_condition[0]
    const descZh = translateWeatherToZh(cur.lang_zh?.[0]?.value || cur.weatherDesc?.[0]?.value)
    const icon = /雨/.test(descZh) ? '🌧️' : /雪/.test(descZh) ? '❄️' : /雾|霾/.test(descZh) ? '🌫️' : /云|阴/.test(descZh) ? '⛅' : '☀️'
    infoEl.textContent = `${icon} ${cur.temp_C}°C ${descZh}`
  } catch {
    infoEl.textContent = '⛅ 16°C 多云'
  }
}

let scopeWave = 'pwm', scopePhase = 0
function drawMiniScope() {
  const c = document.getElementById('mini-scope')
  if (c) {
    const sctx = c.getContext('2d'), w = c.width, h = c.height
    sctx.clearRect(0, 0, w, h)
    sctx.strokeStyle = 'rgba(148,163,184,0.14)'
    for (let x = 0; x < w; x += 32) { sctx.beginPath(); sctx.moveTo(x, 0); sctx.lineTo(x, h); sctx.stroke() }
    for (let y = 0; y < h; y += 21.5) { sctx.beginPath(); sctx.moveTo(0, y); sctx.lineTo(w, y); sctx.stroke() }
    const accent = getComputedStyle(document.documentElement).getPropertyValue('--accent').trim() || '#38bdf8'
    sctx.strokeStyle = accent; sctx.lineWidth = 2; sctx.shadowColor = accent; sctx.shadowBlur = 8
    sctx.beginPath()
    for (let x = 0; x < w; x++) {
      const t = (x + scopePhase) * 0.085
      let y = h / 2
      if (scopeWave === 'sine') y = h / 2 - Math.sin(t) * 24
      else if (scopeWave === 'buck') {
        const p = ((t / (Math.PI * 2)) % 1 + 1) % 1
        y = h / 2 - (p < 0.35 ? (p / 0.35) * 2 - 1 : 1 - ((p - 0.35) / 0.65) * 2) * 22
      } else {
        const p = ((t / (Math.PI * 2)) % 1 + 1) % 1
        let sq = p < 0.42 ? 1 : -1
        if (p < 0.12) sq += Math.sin(p * 110) * Math.exp(-p * 28) * 0.32
        y = h / 2 - sq * 20
      }
      if (x === 0) sctx.moveTo(x, y); else sctx.lineTo(x, y)
    }
    sctx.stroke(); sctx.shadowBlur = 0; scopePhase += 1.25
  }
  requestAnimationFrame(drawMiniScope)
}

/* ===================== HARDWARE CALCULATORS ===================== */
function initAllCalculators() {
  const calcDiv = () => {
    const vin = +document.getElementById('t-div-vin').value || 0
    const r1 = +document.getElementById('t-div-r1').value || 0
    const r2 = +document.getElementById('t-div-r2').value || 0
    if (r1 + r2 <= 0) return
    const ratio = r2 / (r1 + r2)
    document.getElementById('t-div-i').value = (vin / (r1 + r2)).toFixed(2)
    document.getElementById('t-div-out').textContent = (vin * ratio).toFixed(2) + ' V'
    document.getElementById('t-div-extra').textContent = `分压比 ${(ratio * 100).toFixed(1)}%`
  }
  const calcBuck = () => {
    const vin = +document.getElementById('t-buck-vin').value || 0
    const vout = +document.getElementById('t-buck-vout').value || 0
    const fsw = (+document.getElementById('t-buck-fsw').value || 0) * 1000
    const iout = +document.getElementById('t-buck-iout').value || 0
    if (vin <= vout || vin <= 0 || fsw <= 0 || iout <= 0) { document.getElementById('t-buck-out').textContent = '参数无效'; return }
    const d = vout / vin, dI = iout * 0.3
    document.getElementById('t-buck-out').textContent = (((vin - vout) * d) / (fsw * dI) * 1e6).toFixed(1) + ' μH'
    document.getElementById('t-buck-extra').textContent = `D=${(d * 100).toFixed(1)}% · Ipk=${(iout + dI / 2).toFixed(2)} A`
  }
  const calcRC = () => {
    const r = (+document.getElementById('t-rc-r').value || 0) * 1e3
    const c = (+document.getElementById('t-rc-c').value || 0) * 1e-9
    if (r <= 0 || c <= 0) return
    const fc = 1 / (2 * Math.PI * r * c)
    document.getElementById('t-rc-out').textContent = fc >= 1000 ? (fc / 1000).toFixed(2) + ' kHz' : fc.toFixed(1) + ' Hz'
    document.getElementById('t-rc-extra').textContent = `时间常数 τ = ${(r * c * 1000).toFixed(3)} ms`
  }
  const calcLED = () => {
    const vs = +document.getElementById('t-led-vs').value || 0
    const vf = +document.getElementById('t-led-vf').value || 0
    const ifmA = +document.getElementById('t-led-if').value || 0
    if (vs <= vf || ifmA <= 0) { document.getElementById('t-led-out').textContent = '参数无效'; return }
    const p = (vs - vf) * ifmA
    document.getElementById('t-led-p').value = p.toFixed(1)
    document.getElementById('t-led-out').textContent = Math.round((vs - vf) / (ifmA / 1000)) + ' Ω'
    document.getElementById('t-led-extra').textContent = p > 100 ? '建议 0805/1206' : '推荐 0603 封装'
  }
  const calcPCB = () => {
    const I = +document.getElementById('t-pcb-i').value || 0
    const dT = +document.getElementById('t-pcb-dt').value || 0
    const oz = +document.getElementById('t-pcb-oz').value || 1
    if (I <= 0 || dT <= 0) return
    const area = Math.pow(I / (0.048 * Math.pow(dT, 0.44)), 1 / 0.725)
    const mil = area / (1.378 * oz)
    document.getElementById('t-pcb-out').textContent = (mil * 0.0254).toFixed(2) + ' mm'
    document.getElementById('t-pcb-extra').textContent = `≈ ${mil.toFixed(1)} mil`
  }
  const calcDB = src => {
    const avEl = document.getElementById('t-db-av'), dbEl = document.getElementById('t-db-val')
    if (src === 'av') {
      const av = +avEl.value || 0
      if (av <= 0) return
      dbEl.value = (20 * Math.log10(av)).toFixed(2)
    } else {
      const av = Math.pow(10, (+dbEl.value || 0) / 20)
      avEl.value = av >= 100 ? av.toFixed(1) : av.toFixed(3)
    }
    document.getElementById('t-db-out').textContent = `${Number(avEl.value)} V/V = ${Number(dbEl.value).toFixed(1)} dB`
  }

  ;['t-div-vin', 't-div-r1', 't-div-r2'].forEach(id => (document.getElementById(id).oninput = calcDiv))
  ;['t-buck-vin', 't-buck-vout', 't-buck-fsw', 't-buck-iout'].forEach(id => (document.getElementById(id).oninput = calcBuck))
  ;['t-rc-r', 't-rc-c'].forEach(id => (document.getElementById(id).oninput = calcRC))
  ;['t-led-vs', 't-led-vf', 't-led-if'].forEach(id => (document.getElementById(id).oninput = calcLED))
  ;['t-pcb-i', 't-pcb-dt'].forEach(id => (document.getElementById(id).oninput = calcPCB))
  document.getElementById('t-pcb-oz').onchange = calcPCB
  document.getElementById('t-db-av').oninput = () => calcDB('av')
  document.getElementById('t-db-val').oninput = () => calcDB('db')
  calcDiv(); calcBuck(); calcRC(); calcLED(); calcPCB(); calcDB('av')
}

/* ===================== EVENT BINDINGS & INIT ===================== */
document.getElementById('brand-home').addEventListener('click', showHome)
document.querySelectorAll('.nav-link').forEach(btn => {
  btn.addEventListener('click', () => {
    const nav = btn.dataset.nav
    if (nav === 'home') showHome()
    else if (nav === 'tools') showTools()
    else {
      const first = docs.find(d => d.nav === nav)
      if (first) openDoc(first.id)
    }
  })
})
document.getElementById('mobile-menu-btn').addEventListener('click', () => {
  if (document.getElementById('docs-view').style.display !== 'block' && currentDocId) openDoc(currentDocId)
  document.getElementById('sidebar').classList.toggle('mobile-open')
})
document.getElementById('theme-toggle-btn').addEventListener('click', () => {
  const next = document.documentElement.getAttribute('data-theme') === 'dark' ? 'light' : 'dark'
  document.documentElement.setAttribute('data-theme', next)
  document.getElementById('theme-toggle-btn').textContent = next === 'dark' ? '🌙' : '☀️'
})
document.getElementById('customizer-toggle-btn').addEventListener('click', () => document.getElementById('customizer-panel').classList.toggle('open'))
document.getElementById('close-customizer-btn').addEventListener('click', () => document.getElementById('customizer-panel').classList.remove('open'))
document.querySelectorAll('#accent-swatches .swatch').forEach(s => {
  s.addEventListener('click', () => {
    document.documentElement.setAttribute('data-accent', s.dataset.accent)
    document.querySelectorAll('#accent-swatches .swatch').forEach(x => x.classList.remove('active'))
    s.classList.add('active')
  })
})
document.querySelectorAll('#bg-pills .pill-btn').forEach(b => {
  b.addEventListener('click', () => {
    document.documentElement.setAttribute('data-bg', b.dataset.bg)
    document.querySelectorAll('#bg-pills .pill-btn').forEach(x => x.classList.remove('active'))
    b.classList.add('active')
  })
})
document.querySelectorAll('#glass-pills .pill-btn').forEach(b => {
  b.addEventListener('click', () => {
    document.documentElement.setAttribute('data-glass', b.dataset.glass)
    document.querySelectorAll('#glass-pills .pill-btn').forEach(x => x.classList.remove('active'))
    b.classList.add('active')
  })
})
document.getElementById('open-search-btn').addEventListener('click', () => {
  document.getElementById('search-modal').classList.add('open')
  const inp = document.getElementById('search-input')
  inp.value = ''
  renderSearch('')
  setTimeout(() => inp.focus(), 50)
})
document.getElementById('search-modal').addEventListener('click', e => {
  if (e.target.id === 'search-modal') e.target.classList.remove('open')
})
function renderSearch(q) {
  const kw = q.trim().toLowerCase()
  const res = docs.filter(d => !kw || d.title.toLowerCase().includes(kw) || d.tags.some(t => t.toLowerCase().includes(kw)) || d.category.toLowerCase().includes(kw))
  const box = document.getElementById('search-results')
  box.innerHTML = res.length
    ? res.map(d => `<div class="search-result-item" data-doc="${d.id}"><div style="font-weight:600;font-size:0.92rem;">${escapeHtml(d.title)}</div><div style="font-size:0.78rem;color:var(--text-muted);">${d.category} · ${d.tags.join(' / ')}</div></div>`).join('')
    : '<div style="padding:14px;text-align:center;color:var(--text-muted);">未找到匹配笔记</div>'
  box.querySelectorAll('.search-result-item').forEach(el => {
    el.addEventListener('click', () => { document.getElementById('search-modal').classList.remove('open'); openDoc(el.dataset.doc) })
  })
}
document.getElementById('search-input').addEventListener('input', e => renderSearch(e.target.value))

document.getElementById('hm-prev-btn').addEventListener('click', () => { if (heatmapOffset > -8) { heatmapOffset--; renderHeatmap() } })
document.getElementById('hm-next-btn').addEventListener('click', () => { if (heatmapOffset < 0) { heatmapOffset++; renderHeatmap() } })
document.getElementById('hm-reset-btn').addEventListener('click', () => { heatmapOffset = 0; renderHeatmap() })

document.querySelectorAll('#feed-tabs .mini-tab').forEach(b => {
  b.addEventListener('click', () => {
    document.querySelectorAll('#feed-tabs .mini-tab').forEach(x => x.classList.remove('active'))
    b.classList.add('active')
    renderHomeFeed(b.dataset.mode)
  })
})
document.getElementById('article-like-cta').addEventListener('click', () => toggleDocLike(currentDocId))
document.getElementById('home-profile-link').addEventListener('click', showProfile)
document.getElementById('home-avatar-ring').addEventListener('click', showProfile)
document.getElementById('resume-back-btn').addEventListener('click', showHome)

const openProfileModal = () => {
  const p = getProfile()
  pendingAvatarData = null
  document.getElementById('edit-avatar-file').value = ''
  document.getElementById('edit-avatar-url').value = p.avatar && !p.avatar.startsWith('data:') ? p.avatar : ''
  document.getElementById('edit-name').value = p.name || ''
  document.getElementById('edit-bio').value = p.bio || ''
  document.getElementById('edit-contact').value = p.contact || ''
  document.getElementById('edit-edu').value = p.edu || ''
  document.getElementById('edit-skills').value = p.skills || ''
  document.getElementById('edit-projects').value = p.projects || ''
  document.getElementById('edit-awards').value = p.awards || ''
  document.getElementById('profile-modal').classList.add('open')
}
document.getElementById('open-profile-edit-btn').addEventListener('click', openProfileModal)
document.getElementById('resume-edit-btn').addEventListener('click', openProfileModal)
document.getElementById('close-profile-modal').addEventListener('click', () => document.getElementById('profile-modal').classList.remove('open'))
document.getElementById('cancel-profile-modal').addEventListener('click', () => document.getElementById('profile-modal').classList.remove('open'))
document.getElementById('edit-avatar-file').addEventListener('change', e => {
  const f = e.target.files[0]
  if (!f) return
  const r = new FileReader()
  r.onload = ev => { pendingAvatarData = ev.target.result }
  r.readAsDataURL(f)
})
document.getElementById('save-profile-modal').addEventListener('click', () => {
  const prev = getProfile()
  const urlVal = document.getElementById('edit-avatar-url').value.trim()
  const next = {
    name: document.getElementById('edit-name').value.trim() || 'Luminescence',
    bio: document.getElementById('edit-bio').value.trim(),
    avatar: pendingAvatarData !== null ? pendingAvatarData : (urlVal || prev.avatar),
    contact: document.getElementById('edit-contact').value.trim(),
    edu: document.getElementById('edit-edu').value.trim(),
    skills: document.getElementById('edit-skills').value.trim(),
    projects: document.getElementById('edit-projects').value.trim(),
    awards: document.getElementById('edit-awards').value.trim(),
  }
  localStorage.setItem('luminescence_profile_override', JSON.stringify(next))
  renderProfileUI()
  document.getElementById('profile-modal').classList.remove('open')
})

document.getElementById('weather-city-btn').addEventListener('click', () => {
  const cur = localStorage.getItem('lum_city') || siteConfig.defaultCity || '重庆市'
  const next = prompt('输入你想显示的城市名（如：重庆市、成都、上海、北京）：', cur)
  if (next && next.trim()) {
    localStorage.setItem('lum_city', next.trim())
    loadWeather(next.trim())
  }
})

const statuses = ['⚡ 正在调板', '💻 写代码/论文', '🟢 画 PCB 中', '☕ 实验室充电']
let stIdx = 0
document.getElementById('lab-status-btn').addEventListener('click', () => {
  stIdx = (stIdx + 1) % statuses.length
  document.getElementById('lab-status-text').textContent = statuses[stIdx]
})
document.querySelectorAll('#scope-pills .pill-btn').forEach(b => {
  b.addEventListener('click', () => {
    scopeWave = b.dataset.wave
    document.querySelectorAll('#scope-pills .pill-btn').forEach(x => x.classList.remove('active'))
    b.classList.add('active')
    const map = { pwm: 'CH1: PWM 500kHz', buck: 'CH1: IL Triangle', sine: 'CH1: Sine 50Hz' }
    document.getElementById('scope-label').textContent = map[scopeWave]
  })
})

const HW_QUOTES = [
  '上电前先用万用表蜂鸣档测一遍电源对地短路，能救下 90% 的板子和芯片。',
  '测开关电源纹波务必拆掉鳄鱼夹，换上示波器接地弹簧并开启 20MHz 带宽限制。',
  'Buck 环路相位裕度留足 45°~60°，做完负载 10%↔90% 阶跃测试才算真正稳定。',
  '高速信号回流走的是电感最小路径（正下方地平面），切忌随意跨分割！',
  'MOSFET 选型别只盯 Rds(on)，高频下 Qg 与开关损耗往往才是发热元凶。',
  '调试新板子第一次上电，记得把直流稳压电源限流调小，防炸管保平安。',
]
let qIdx = Math.floor(Math.random() * HW_QUOTES.length)
const renderQuote = () => { document.getElementById('hw-quote').textContent = HW_QUOTES[qIdx] }
document.getElementById('next-quote-btn').addEventListener('click', () => { qIdx = (qIdx + 1) % HW_QUOTES.length; renderQuote() })

// Typewriter ("欢迎来到我的博客")
const phrase = siteConfig.typewriterText || '欢迎来到我的博客'
let ci = 0, del = false
function typeLoop() {
  document.getElementById('typewriter-text').textContent = phrase.slice(0, ci)
  if (!del && ci < phrase.length) { ci++; setTimeout(typeLoop, 90) }
  else if (!del) { del = true; setTimeout(typeLoop, 2200) }
  else if (ci > 0) { ci--; setTimeout(typeLoop, 45) }
  else { del = false; setTimeout(typeLoop, 400) }
}

// Background Particle Canvas
const bgCanvas = document.getElementById('bg-canvas')
const bgCtx = bgCanvas.getContext('2d')
let nodes = []
function resizeBg() {
  bgCanvas.width = window.innerWidth
  bgCanvas.height = window.innerHeight
  nodes = Array.from({ length: Math.min(48, Math.floor(window.innerWidth / 28)) }, () => ({
    x: Math.random() * bgCanvas.width, y: Math.random() * bgCanvas.height,
    vx: (Math.random() - 0.5) * 0.45, vy: (Math.random() - 0.5) * 0.45, r: Math.random() * 2 + 1.2,
  }))
}
function drawBg() {
  bgCtx.clearRect(0, 0, bgCanvas.width, bgCanvas.height)
  if (document.documentElement.getAttribute('data-bg') === 'circuit') {
    const accent = getComputedStyle(document.documentElement).getPropertyValue('--accent').trim() || '#38bdf8'
    for (let i = 0; i < nodes.length; i++) {
      const n = nodes[i]
      n.x += n.vx; n.y += n.vy
      if (n.x < 0 || n.x > bgCanvas.width) n.vx *= -1
      if (n.y < 0 || n.y > bgCanvas.height) n.vy *= -1
      bgCtx.beginPath(); bgCtx.arc(n.x, n.y, n.r, 0, Math.PI * 2)
      bgCtx.fillStyle = accent; bgCtx.globalAlpha = 0.45; bgCtx.fill()
      for (let j = i + 1; j < nodes.length; j++) {
        const m = nodes[j], dist = Math.hypot(n.x - m.x, n.y - m.y)
        if (dist < 135) {
          bgCtx.beginPath(); bgCtx.moveTo(n.x, n.y); bgCtx.lineTo(m.x, m.y)
          bgCtx.strokeStyle = accent; bgCtx.globalAlpha = (1 - dist / 135) * 0.18; bgCtx.stroke()
        }
      }
    }
    bgCtx.globalAlpha = 1
  }
  requestAnimationFrame(drawBg)
}

window.addEventListener('scroll', () => {
  const h = document.documentElement
  document.getElementById('progress-bar').style.width = `${(h.scrollTop / (h.scrollHeight - h.clientHeight || 1)) * 100}%`
})
window.addEventListener('resize', () => {
  resizeBg()
  if (getHeatmapMonthSpan() !== lastHeatmapSpan) { heatmapOffset = 0; renderHeatmap() }
})

resizeBg(); drawBg(); drawMiniScope(); typeLoop()
setInterval(updateClock, 1000); updateClock()
loadWeather(); renderQuote(); showHome()
