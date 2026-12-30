# 克劳德大王 · 主页与实战文章站

> **在线站点**：[https://babygao.github.io/claude-king-home/zh/](https://babygao.github.io/claude-king-home/zh/) · [实战文章目录](https://babygao.github.io/claude-king-home/zh/blog/) · [English](https://babygao.github.io/claude-king-home/en/)

克劳德大王官方独立主页，保留极简暖纸 editorial 设计、深色艺术大屏与中英双语结构，聚焦 **AI 实战文章** 与 **克劳德大王 · 一号馆** 直达入口。

## 精选实战文章

- [没显卡怎么跑论文实验？Gemini Pro配Neon出结果](https://babygao.github.io/claude-king-home/zh/blog/gemini-neon-overnight-paper-exp/)
- [只给一张文物原图，Gemini 独立做出整座数字特展](https://babygao.github.io/claude-king-home/zh/blog/gemini-museum-digital-curation/)
- [冬至晒暖夏至遮阴，AI 独自改完整栋教学楼](https://babygao.github.io/claude-king-home/zh/blog/gpt-classroom-daylight-redesign/)
- [推窗见公园却绕 25 分钟，Claude 重画生活圈](https://babygao.github.io/claude-king-home/zh/blog/claude-15min-city-walkability/)
- [机械课设减速器：改轴径不再炸图纸，用 Claude Code 串起计算、CAD 与说明书](https://babygao.github.io/claude-king-home/zh/blog/claude-reducer-cad-pipeline/)
- [给校门口麻辣烫店交一套真能落地的 AI 设计稿：4 米门头 VI、印刷菜单与可点单小程序](https://babygao.github.io/claude-king-home/zh/blog/gpt-malatang-brand-design-pipeline/)
- [运河通了，货还没到：用 Claude 把长赐号做成一场课堂推演](https://babygao.github.io/claude-king-home/zh/blog/claude-ever-given-supply-chain-sim/)
- [座位没坐满，取餐台却摆满咖啡：和 Claude 做一次门店蹲点调研](https://babygao.github.io/claude-king-home/zh/blog/claude-coffee-shop-field-research/)
- [拆完英伟达三季报附注：15倍市盈率背后，藏着两本容易算错的账](https://babygao.github.io/claude-king-home/zh/blog/claude-nvda-equity-research-memo/)
- [精馏实验的误差分析，拜托 Gemini 先划掉那句「可能是人为误差」](https://babygao.github.io/claude-king-home/zh/blog/gemini-distillation-error-analysis/)
- [Tibo 圣诞连续重置 Codex：双 Plus 切号与御三家假期额度实测](https://babygao.github.io/claude-king-home/zh/blog/tibo-christmas-codex-big3-sprint/)
- [零剪辑软件纯代码拍短片：把分镜写成 `render(t)`](https://babygao.github.io/claude-king-home/zh/blog/ai-code-to-film-pipeline/)
- [Claude“封号斗罗”避坑实测与原生双 ISP 静态住宅 IP 选型](https://babygao.github.io/claude-king-home/zh/blog/claude-antiban-residential-ip/)
- [2026 年底御三家硬核横评：Gemini、ChatGPT 与 Claude](https://babygao.github.io/claude-king-home/zh/blog/big3-models-2026-review/)
- [华为杯全国研究生数模竞赛：Claude 全流程实战复盘](https://babygao.github.io/claude-king-home/zh/blog/claude-huawei-math-modeling/)
- [与 Claude 协作三天冲进 Kaggle 铜牌区：数据管线实录](https://babygao.github.io/claude-king-home/zh/blog/claude-kaggle-bronze/)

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
