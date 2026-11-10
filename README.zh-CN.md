# OrganUI · 交互式人体解剖探索器

在多语言仪表板中探索 OrganUI 注册表中的**全部 44 个三维解剖模型**。搜索和筛选器官，旋转模型，选择解剖结构，分享模型直达链接，并从 12 种主题中挑选配色。

| فارسی | English | 中文 | العربية |
|---|---|---|---|
| [راهنمای فارسی](README.fa.md) | [English](README.md) | [简体中文指南](README.zh-CN.md) | [الدليل العربي](README.ar.md) |

![OrganUI 交互式解剖仪表板预览](docs/images/organui-overview.svg)

## 功能

- **44 个按需加载的三维模型：**包含 OrganUI 注册表发布的器官、身体系统、组织和其他解剖模型；仅加载当前选中的模型。
- **四种界面语言：**波斯语、英语、简体中文和阿拉伯语；波斯语与阿拉伯语使用从右到左的布局。
- **12 种主题：**诊所、海洋、森林、玫瑰、紫罗兰、琥珀、午夜、石板灰、薄荷、珊瑚、高对比度和石墨。
- **搜索与筛选：**支持本地化名称、英文名称、简介、模型 ID 和解剖系统分类。
- **交互式解剖：**旋转、缩放、切换视角、选择结构；心脏结构名称和说明支持多语言。
- **结构说明面板：**浏览所选器官的全部结构和现有说明，也可从面板选择结构并在模型中高亮显示。
- **优化的选择面板：**通过多语言面板切换界面语言，并在主题调色板中预览全部 12 种配色。
- **模型发现与分享：**随机探索器官，或分享可直接打开指定模型的链接。
- **本地保存偏好：**语言、主题、上次选中的模型和收藏仅保存在浏览器中；不会发送患者数据或分析数据。
- 支持 `/` 搜索快捷键、自适应布局和减少动态效果设置。

## 本地运行

**要求：**Node.js 20.19+ 和 npm。无需 Bun、Python 或后端服务器。

```bash
git clone https://github.com/aliahmadiannight77-lgtm/organui-medical-ui.git
cd organui-medical-ui
npm ci
npm run dev
```

打开 [http://localhost:5173](http://localhost:5173)。三维模型文件来自 OrganUI 指定的上游资源地址，因此加载模型需要联网。

```bash
npm run lint
npm run build
npm run preview
```

`dist/` 中是纯静态网站；**无需部署 API 或 Python 后端。**

## 可选：部署到 Cloudflare Pages

Cloudflare Pages 可以托管静态网站，无需单独购买或运行服务器。

1. 在 Cloudflare 中创建名为 `organui-medical-ui` 的 Pages 项目，并将 `main` 设为生产分支。也可以通过 Wrangler 创建：

   ```bash
   npx wrangler@4 pages project create organui-medical-ui --production-branch main
   ```

2. 在 GitHub 仓库打开 **Settings → Secrets and variables → Actions → New repository secret**，添加拥有 Cloudflare Pages 编辑权限的 `CLOUDFLARE_API_TOKEN` 和 `CLOUDFLARE_ACCOUNT_ID`。
3. 推送到 `main`。GitHub Actions 会运行检查；在这两个 secret 均已配置时，再把 `dist/` 部署到 Cloudflare Pages。没有配置 secret 时，只会跳过部署，不影响构建。

## 模型来源、许可及医疗声明

组件代码与三维模型可能使用不同的许可。请保留三维查看器中的**模型来源按钮**，其中包含每个模型的来源和许可链接。重新分发模型或更改署名方式之前，请查阅 [OrganUI 当前的许可说明](https://organui.com/docs/licences)及各组件页面。本仓库不复制或自行托管模型文件。

本项目仅用于教育和界面演示。模型**不是医疗器械**，不可用于诊断、监测或医疗决策。

## 致谢与项目许可

基于 React、Vite、Tailwind CSS、shadcn/Base UI、Three.js 和开源项目 [OrganUI](https://organui.com) 构建。OrganUI 组件源码使用 MIT 许可；各解剖模型仍遵循其各自的上游许可及署名要求。详见 [LICENSE](LICENSE)。
