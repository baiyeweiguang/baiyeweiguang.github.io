# 邹承甫的个人主页

基于 [RyanFitzgerald/devportfolio](https://github.com/RyanFitzgerald/devportfolio) 定制的中文求职主页，使用 Astro 5 与 Tailwind CSS 4。保留原模板的开源许可。

## 运行与构建

```bash
npm ci
npm run dev
npm run build
```

构建产物位于 `dist/`，可以部署到支持静态网站的托管服务。

## 内容维护

- `src/config.ts`：基本资料、项目、实习、教育和奖项。
- `src/components/Publications.astro`：论文状态、作者和引用信息。
- `src/components/Compare.astro`：论文编辑结果对比。
- `src/pages/projects/[slug].astro`：四个项目详情页。
- `src/styles/global.css`：视觉样式与响应式布局。
- `public/files/chengfu-zou-resume.pdf`：可下载简历。
- `public/papers/EKFEdit-IJCAI2026.pdf`：已录用论文。
- `public/media/`：本地项目录像、海报与论文图示。

## 来源

经历、论文状态及定量成果以 2026-11-30 简历为准。项目说明参照本人 GitHub 代码与所提供论文。FlowDIVA 标注为 CVPR 2027 在投，未提供审稿稿件下载。

WorldSplice 录像来自本人仓库 `media/demo5.gif`，转为本地 MP4 以减小体积。EKFEdit 的编辑对比来自已录用论文中的原图和 EKFEdit-RF 结果；网页只展示已有样例，不运行 GPU 推理。

视觉与内容组织参考 DevPortfolio 的简洁结构，以及 Amr Amer 主页及其项目页的「问题、方法、成果」组织方式。
