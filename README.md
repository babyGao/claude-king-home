# 克劳德大王 · 主页与实战文章站

> **在线站点**：[https://babygao.github.io/claude-king-home/zh/](https://babygao.github.io/claude-king-home/zh/) · [实战文章目录](https://babygao.github.io/claude-king-home/zh/blog/) · [English](https://babygao.github.io/claude-king-home/en/)

克劳德大王官方独立主页，保留极简暖纸 editorial 设计、深色艺术大屏与中英双语结构，聚焦 **AI 实战文章** 与 **克劳德大王 · 一号馆** 直达入口。

## 精选实战文章

- [医学 Meta分析全流程怎么做？Gemini Pro 直出森林图](https://babygao.github.io/claude-king-home/zh/blog/gemini-meta-analysis-pipeline/)
- [扎根理论与 NVivo 三级编码：Claude 跑通访谈编码全案](https://babygao.github.io/claude-king-home/zh/blog/claude-grounded-theory-nvivo/)
- [SPSS数据分析与结构方程模型拟合不过？GPT 直出三线表](https://babygao.github.io/claude-king-home/zh/blog/gpt-spss-sem-analysis/)
- [分子对接 AutoDock 与网络药理学：Claude 一条龙出图](https://babygao.github.io/claude-king-home/zh/blog/claude-molecular-docking-netpharm/)
- [COMSOL 有限元分析不收敛？Claude 配 MCP 出报告](https://babygao.github.io/claude-king-home/zh/blog/claude-comsol-fea-simulation/)
- [ArcGIS Pro 与 GEE 遥感制图：GPT 跑通空间分析全案](https://babygao.github.io/claude-king-home/zh/blog/gpt-arcgis-gee-spatial-analysis/)
- [Google Colab 跑论文消融实验：Gemini Pro 配 Neon 整夜出结果](https://babygao.github.io/claude-king-home/zh/blog/gemini-neon-overnight-paper-exp/)
- [博物馆数字策展与文物展签怎么做？Gemini 一图出互动特展](https://babygao.github.io/claude-king-home/zh/blog/gemini-museum-digital-curation/)
- [建筑日照分析图怎么做？GPT 出教室冬夏至遮阳改造全案](https://babygao.github.io/claude-king-home/zh/blog/gpt-classroom-daylight-redesign/)
- [城市规划 GIS 步行可达性分析：Claude 重画 15 分钟生活圈全案](https://babygao.github.io/claude-king-home/zh/blog/claude-15min-city-walkability/)
- [机械设计课程设计减速器装配图：Claude 联动校核与说明书](https://babygao.github.io/claude-king-home/zh/blog/claude-reducer-cad-pipeline/)
- [品牌 VI 设计全案与作品集怎么做？GPT 交付门头菜单与小程序](https://babygao.github.io/claude-king-home/zh/blog/gpt-malatang-brand-design-pipeline/)
- [供应链管理案例分析怎么做？Claude 推演长赐号断链与船期冲击](https://babygao.github.io/claude-king-home/zh/blog/claude-ever-given-supply-chain-sim/)
- [商业田野调查与门店选址分析：Claude 拆解咖啡客流与盈亏线](https://babygao.github.io/claude-king-home/zh/blog/claude-coffee-shop-field-research/)
- [财务报表分析与 DCF 估值建模：Claude 拆解英伟达行研报告](https://babygao.github.io/claude-king-home/zh/blog/claude-nvda-equity-research-memo/)
- [化工原理精馏塔实验误差分析：Gemini 排查板效率与物料偏差](https://babygao.github.io/claude-king-home/zh/blog/gemini-distillation-error-analysis/)
- [GPT 圣诞重置 Codex 额度实测：Tibo 规则与双 Plus 切号攻略](https://babygao.github.io/claude-king-home/zh/blog/tibo-christmas-codex-big3-sprint/)
- [AI 纯代码做 3D 与水墨短片：不用剪辑软件的逐帧渲染工作流实录](https://babygao.github.io/claude-king-home/zh/blog/ai-code-to-film-pipeline/)
- [Claude 封号怎么办？机房 IP 避坑与双 ISP 静态住宅 IP 选型（2026）](https://babygao.github.io/claude-king-home/zh/blog/claude-antiban-residential-ip/)
- [Claude / GPT / Gemini 哪个好？2026 论文科研与写代码实测对比](https://babygao.github.io/claude-king-home/zh/blog/big3-models-2026-review/)
- [华为杯数学建模怎么用 Claude？4 天拿国二实战工作流（附方法）](https://babygao.github.io/claude-king-home/zh/blog/claude-huawei-math-modeling/)
- [Kaggle 竞赛怎么用 Claude 拿牌？3 天冲铜牌数据清洗与提分实录](https://babygao.github.io/claude-king-home/zh/blog/claude-kaggle-bronze/)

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
