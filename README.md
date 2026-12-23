# 克劳德大王 · 主页与实战文章站

克劳德大王官方独立主页，保留极简暖纸 editorial 设计、深色艺术大屏与中英双语结构，聚焦 **AI 实战文章** 与 **克劳德大王 · 一号馆** 直达入口。

## 核心内容

- **首页大屏与馆藏视觉画布**：保留暖纸底色、深色星图艺术大屏与滚动展开动效。
- **文章矩阵（`/zh/blog` · `/en/blog`）**：完整收录华为杯国二、Kaggle 铜牌与 Claude Code Skills 实战文章（支持内嵌高清图表与 Markdown 表格）。
- **一号馆直达**：顶部导航、深色大屏、首页店铺名片与文章文末均直连 [克劳德大王 · 一号馆](https://www.16688.com.cn/shop/CLAUDEKING-NO1)。

## 本地开发与静态导出

> 依赖变更请勿在 Windows 上直接覆写 `package-lock.json`；安装依赖统一使用 `npm ci`。

```bash
npm ci
npm run lint
npm test
npm run export
npm run preview:static
```

## 部署至 GitHub Pages

1. 推送本仓库至 GitHub（例如 `babyGao/claude-king-home`）。
2. 在仓库 `Settings → Pages → Build and deployment → Source` 选择 **GitHub Actions**。
3. `.github/workflows/pages.yml` 会自动通过 `actions/configure-pages@v5` 识别子路径（`/claude-king-home`）并完成构建与上线。
