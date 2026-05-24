# amis-nextjs-demo

在 **Next.js 16（Pages Router）** 中集成 [AMIS](https://github.com/baidu/amis) 低代码框架的示例项目。通过 JSON Schema 描述页面，配合 Mock API 演示仪表盘、表单与 CRUD 等常见场景。

## 技术栈

| 依赖 | 版本 |
|------|------|
| Next.js | 16.x（Pages Router） |
| React | 18.x |
| AMIS | 6.13.0 |
| TypeScript / Tailwind CSS | — |

**Node.js** 建议 >= 18（推荐 20 / 22）。

## 快速开始

```bash
npm install   # 自动执行 postinstall，修补 AMIS CSS 与 @types 兼容性
npm run dev   # http://localhost:3000
```

生产构建：`npm run build` → `npm start`

## 示例页面

| 路径 | 说明 |
|------|------|
| `/` | 首页仪表盘 |
| `/basic` | 基础组件展示 |
| `/form` | 表单与校验 |
| `/crud` | CRUD 列表（对接 Mock API） |

## 项目结构

```
src/
├── components/
│   ├── AmisRenderer.tsx   # 核心渲染器（fetcher、jumpTo、客户端挂载）
│   └── AmisPage.tsx       # dynamic + ssr:false 包装
├── pages/                 # 页面与 API 路由
├── data/userStore.ts      # CRUD 模拟数据
└── styles/globals.css
```

集成要点：

- `next/dynamic` + `ssr: false`，避免 AMIS 在服务端访问 `window` / `document`
- `next.config.js` 中 `transpilePackages` 转译 `amis` 等 ESM 包
- `_app.tsx` 全局引入 AMIS 主题样式；Tailwind 已禁用 `preflight` 以减少样式冲突
- `postinstall.js` 修复 AMIS 6.13.0 CSS 中非法 `var()` 写法（Turbopack/PostCSS 兼容）

## 参考链接

- [AMIS 官方文档](https://aisuda.bce.baidu.com/amis/zh-CN/docs/index)
- [AMIS GitHub](https://github.com/baidu/amis)
- [Next.js Pages Router 文档](https://nextjs.org/docs/pages/getting-started)
