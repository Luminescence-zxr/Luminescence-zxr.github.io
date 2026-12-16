import { defineConfig } from 'vite'
import fs from 'node:fs'
import path from 'node:path'
import matter from 'gray-matter'
import { marked } from 'marked'

const CONTENT_DIR = path.resolve(__dirname, 'content')

const SECTION_META = {
  'kb/circuits-signals': { nav: 'kb', group: 'circuits-signals', groupLabel: '📐 电路与信号基础', category: '知识库 / 📐 电路与信号基础', order: 1 },
  'kb/analog-devices': { nav: 'kb', group: 'analog-devices', groupLabel: '🔬 电子器件与模拟电路', category: '知识库 / 🔬 电子器件与模拟电路', order: 2 },
  'kb/digital-circuits': { nav: 'kb', group: 'digital-circuits', groupLabel: '🔢 数字电路', category: '知识库 / 🔢 数字电路', order: 3 },
  'kb/power-conversion': { nav: 'kb', group: 'power-conversion', groupLabel: '⚡ 电源与能量转换', category: '知识库 / ⚡ 电源与能量转换', order: 4 },
  'kb/embedded-systems': { nav: 'kb', group: 'embedded-systems', groupLabel: '🔌 计算机与嵌入式系统', category: '知识库 / 🔌 计算机与嵌入式系统', order: 5 },
  'kb/fpga-design': { nav: 'kb', group: 'fpga-design', groupLabel: '🧩 FPGA基础与设计', category: '知识库 / 🧩 FPGA基础与设计', order: 6 },
  'kb/pcb-testing': { nav: 'kb', group: 'pcb-testing', groupLabel: '🟢 硬件PCB设计与测试', category: '知识库 / 🟢 硬件PCB设计与测试', order: 7 },
  // 兼容旧示例目录（若旧文章未删除仍可归类到对应新板块）
  'kb/analog-digital': { nav: 'kb', group: 'analog-devices', groupLabel: '🔬 电子器件与模拟电路', category: '知识库 / 🔬 电子器件与模拟电路', order: 2 },
  'kb/power': { nav: 'kb', group: 'power-conversion', groupLabel: '⚡ 电源与能量转换', category: '知识库 / ⚡ 电源与能量转换', order: 4 },
  'kb/embedded': { nav: 'kb', group: 'embedded-systems', groupLabel: '🔌 计算机与嵌入式系统', category: '知识库 / 🔌 计算机与嵌入式系统', order: 5 },
  'kb/hardware': { nav: 'kb', group: 'analog-devices', groupLabel: '🔬 电子器件与模拟电路', category: '知识库 / 🔬 电子器件与模拟电路', order: 2 },
  'kb/pcb': { nav: 'kb', group: 'pcb-testing', groupLabel: '🟢 硬件PCB设计与测试', category: '知识库 / 🟢 硬件PCB设计与测试', order: 7 },
  'diy': { nav: 'diy', group: 'diy', groupLabel: '🛠️ DIY项目', category: '🛠️ DIY项目', order: 8 },
  'interview': { nav: 'interview', group: 'interview', groupLabel: '💼 求职面经', category: '💼 求职面经', order: 9 },
}

function cleanMathEscapes(mathStr) {
  // Restore underscores/carets/braces accidentally escaped by WYSIWYG editors (e.g. V\_s -> V_s)
  return mathStr
    .replace(/\\_/g, '_')
    .replace(/\\\^/g, '^')
    .replace(/\\\*/g, '*')
    .replace(/\\\\([a-zA-Z]+)/g, '\\$1')
}

function renderMarkdownSafe(rawMd) {
  const mathTokens = []
  const codeTokens = []

  // 1. Protect fenced code blocks and inline code from math/mark processing
  let text = rawMd.replace(/```[\s\S]*?```/g, match => {
    const idx = codeTokens.length
    codeTokens.push(match)
    return `@@CODE_BLOCK_${idx}@@`
  })
  text = text.replace(/`[^`\n]+`/g, match => {
    const idx = codeTokens.length
    codeTokens.push(match)
    return `@@CODE_BLOCK_${idx}@@`
  })

  // 2. Protect display math $$...$$ and inline math $...$ (and auto-clean escaped underscores)
  text = text.replace(/\$\$[\s\S]+?\$\$/g, match => {
    const idx = mathTokens.length
    mathTokens.push(`<div class="math-block">${cleanMathEscapes(match)}</div>`)
    return `@@MATH_TOKEN_${idx}@@`
  })
  text = text.replace(/(?<!\$)\$(?!\$)([^$\n]+?)\$(?!\$)/g, match => {
    const idx = mathTokens.length
    mathTokens.push(cleanMathEscapes(match))
    return `@@MATH_TOKEN_${idx}@@`
  })

  // 3. Support Typora ==highlight== syntax
  text = text.replace(/==([^=\n]+)==/g, '<mark>$1</mark>')

  // 4. Restore code blocks before marked parsing
  text = text.replace(/@@CODE_BLOCK_(\d+)@@/g, (_, i) => codeTokens[Number(i)])

  // 4. Parse Markdown to HTML
  let html = marked.parse(text, { gfm: true, breaks: false })

  // 5. Add stable IDs to h1/h2/h3/h4 for TOC
  let hCount = 0
  html = html.replace(/<(h[1-4])(\s[^>]*)?>([\s\S]*?)<\/\1>/gi, (_, tag, attrs = '', inner) => {
    hCount++
    if (/id=/.test(attrs)) return `<${tag}${attrs}>${inner}</${tag}>`
    return `<${tag}${attrs} id="sec-${hCount}">${inner}</${tag}>`
  })

  // 6. Enhance <pre><code> blocks with copy button header
  html = html.replace(/<pre><code(?: class="language-([^"]+)")?>([\s\S]*?)<\/code><\/pre>/g, (_, lang, code) => {
    const label = lang ? lang.toUpperCase() : 'CODE'
    return `<div class="code-wrap"><div class="code-head"><span>${label}</span><button class="copy-btn" data-copy="1">复制代码</button></div><pre><code>${code}</code></pre></div>`
  })

  // 7. Auto-rewrite Windows/Typora local absolute image paths (e.g. C:\...\typora-user-images\foo.png) -> /images/foo.png
  html = html.replace(/src=(["'])(?:[A-Za-z]:\\|file:\/\/\/)[^"']*?[\\/]([^\\/"']+\.(?:png|jpe?g|gif|webp|svg))\1/gi, 'src="/images/$2"')

  // 8. Restore math tokens verbatim for KaTeX
  html = html.replace(/@@MATH_TOKEN_(\d+)@@/g, (_, i) => mathTokens[Number(i)])
  return html
}

function collectMarkdownFiles(dir, baseRel = '') {
  if (!fs.existsSync(dir)) return []
  const entries = fs.readdirSync(dir, { withFileTypes: true })
  const results = []
  for (const entry of entries) {
    const full = path.join(dir, entry.name)
    const rel = baseRel ? `${baseRel}/${entry.name}` : entry.name
    if (entry.isDirectory()) {
      results.push(...collectMarkdownFiles(full, rel))
    } else if (entry.isFile() && entry.name.endsWith('.md')) {
      results.push({ full, rel })
    }
  }
  return results
}

function loadBlogData() {
  const siteConfigPath = path.join(CONTENT_DIR, 'site.config.json')
  const profilePath = path.join(CONTENT_DIR, 'profile.json')

  const siteConfig = fs.existsSync(siteConfigPath)
    ? JSON.parse(fs.readFileSync(siteConfigPath, 'utf-8'))
    : {}
  const profile = fs.existsSync(profilePath)
    ? JSON.parse(fs.readFileSync(profilePath, 'utf-8'))
    : {}

  const files = collectMarkdownFiles(CONTENT_DIR)
  const docs = []

  for (const { full, rel } of files) {
    const raw = fs.readFileSync(full, 'utf-8')
    const { data, content } = matter(raw)

    // Skip draft articles (supports Pages CMS draft switch)
    if (data.draft === true) continue

    const parts = rel.split('/')
    const dirKey = parts[0] === 'kb' && parts.length >= 3 ? `kb/${parts[1]}` : parts[0]
    const meta = SECTION_META[dirKey] || {
      nav: 'kb',
      group: dirKey,
      groupLabel: dirKey,
      category: dirKey,
      order: 99,
    }

    const id = rel.replace(/\.md$/, '').replace(/[^a-zA-Z0-9_-]/g, '-')
    const dateVal = data.date
      ? (data.date instanceof Date ? data.date.toISOString().slice(0, 10) : String(data.date).slice(0, 10))
      : new Date().toISOString().slice(0, 10)

    const customOrder = data.order !== undefined && data.order !== null && data.order !== '' && !Number.isNaN(Number(data.order))
      ? Number(data.order)
      : null

    docs.push({
      id,
      slug: rel.replace(/\.md$/, ''),
      title: data.title || path.basename(rel, '.md'),
      date: dateVal,
      tags: Array.isArray(data.tags) ? data.tags.map(String) : [],
      nav: meta.nav,
      group: meta.group,
      groupLabel: meta.groupLabel,
      category: meta.category,
      order: meta.order,
      customOrder,
      html: renderMarkdownSafe(content),
    })
  }

  // Sort: 1) customOrder ascending (if specified), 2) date descending, 3) title natural ascending (matches Pages CMS)
  docs.sort((a, b) => {
    const aHas = a.customOrder !== null
    const bHas = b.customOrder !== null
    if (aHas && bHas && a.customOrder !== b.customOrder) return a.customOrder - b.customOrder
    if (aHas !== bHas) return aHas ? -1 : 1
    if (a.date !== b.date) return b.date.localeCompare(a.date)
    return a.title.localeCompare(b.title, 'zh-CN', { numeric: true })
  })
  return { siteConfig, profile, docs, sectionMeta: SECTION_META }
}

function blogContentPlugin() {
  const virtualId = 'virtual:blog-data'
  const resolvedId = '\0' + virtualId
  return {
    name: 'luminescence-blog-content',
    resolveId(id) {
      if (id === virtualId) return resolvedId
    },
    load(id) {
      if (id === resolvedId) {
        const payload = loadBlogData()
        return `export default ${JSON.stringify(payload)};`
      }
    },
    handleHotUpdate({ file, server }) {
      if (file.startsWith(CONTENT_DIR)) {
        const mod = server.moduleGraph.getModuleById(resolvedId)
        if (mod) server.moduleGraph.invalidateModule(mod)
        server.ws.send({ type: 'full-reload' })
      }
    },
  }
}

export default defineConfig({
  base: '/',
  plugins: [blogContentPlugin()],
  build: {
    outDir: 'dist',
    emptyOutDir: true,
  },
})
