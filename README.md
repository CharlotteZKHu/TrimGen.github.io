# TrimGen V3 · Mutation Detection Kits

本版在 V2 基础上单独制作，原有产品目录、资料和详情页面保留。首页主路径为品牌介绍、Mutation Detection Kits、方法比较、产品分类与搜索。首屏沿用原有示意性实验室场景。

## 评审说明

- KRAS codon 12 的 STA™ 动画是选取部分峰的示意图。横轴、峰高与间距用于讲解。View control data 打开原始对照图。
- 三组比较均为初稿。KRAS 厂商报告和 Sanger 文献不是同一研究。准确性沿用厂家表述，没有加入准确率或优效性数字。若要声称更高准确率，需要明确样本、参照方法及同条件验证数据。
- BRAF GP02-EK 的对比以每个靶点分别使用一根检测管为假设。实际工作流程中的耗材用量还涉及扩增、对照等环节。
- NGS 页签将研究用途试剂和临床检测服务的支付政策分开。若要发布医疗必要性、预授权或报销率优势，需要相应临床服务、适应证、支付方及可比数据的证据。
- 预览版没有启用询价后台。原始产品资料的历史差异见 CONTENT-REVIEW.md。本次没有更改产品数据。保留原站 40 条资料索引，其中 4 条缺少原文件，沿用索取入口。

## 本地开发

使用 Node.js 22.12 或兼容版本。在源码目录执行以下命令生成本地相对路径预览。浏览器打开 preview/index.html，或直接解压独立评审包并打开其中的 index.html。所有站内页面须保留相对位置。外部论文、厂商站点和支付政策需要联网查看。

```sh
npm ci
npm run check
PUBLIC_LEGACY_ASSET_BASE='' PREVIEW_NOINDEX=1 npm run build
node tools/local-preview.mjs
```

首页结构位于 src/pages/index.astro，读图动画位于 src/components/viz/FocusTrace.astro，比较区位于 src/components/MethodChoices.astro。
