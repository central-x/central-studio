# CLAUDE.md

## 项目

Ant Design Pro — 基于 Umi Max v4、antd v6、ProComponents v3 的 React 企业级脚手架。

## 命令

`npm start`（开发+mock）、`npm run dev`（无 mock）、`npm run build`（utoopack）、`npm run lint`（Biome+tsc）、`npm run test`（Jest）、`npx antd lint ./src`（antd 专用检查）。

其他命令：`npm run openapi`（重新生成 `src/services/`）、`npm run simple`（**不可逆** — 先提交/分支）、`npm run biome`（自动修复）、`npm run tsc`（仅类型检查）。

## 关键规则

- **禁止编辑 `src/services/ant-design-pro/`** — 这是自动生成的，使用 `npm run openapi` 重新生成
- **只使用 Biome** — 不使用 ESLint 和 Prettier。提交前必须通过 `npm run lint` 和 `npx antd lint ./src`
- **编写 antd 代码前先运行 `npx antd info <Component>`** — 不要凭记忆猜测 API
- **`npm run simple` 是不可逆的** — 必须先提交/创建分支
- **必须使用 Conventional Commits**（commitlint 强制执行）
- **TypeScript strict 模式** · **Node ≥ 20** · **`package-lock.json`**（不使用 yarn/pnpm）
- **`.umi` 目录是自动生成的** — 如果开发服务器异常，删除 `src/.umi` 并重启

## 架构要点

**配置**：`config/config.ts`（defineConfig）、`config/routes.ts`（声明式路由）。路由 `name` → `menu.xxx` i18n 键；`access` 字段控制可见性。

**约定文件**（`src/`）：`app.tsx`（运行时配置 + `getInitialState`）、`access.ts`（权限）、`global.tsx`（副作用）、`loading.tsx`、`typings.d.ts`。

**认证**：`getInitialState()` → `GET /api/currentUser`；401 → 重定向登录。`access.ts`：`canAdmin = currentUser.access === 'admin'`。Mock 凭证：`admin`/`ant.design` 或 `user`/`ant.design`。

**状态**：`useModel('filename')` 用于全局钩子（`src/models/`）。`useModel('@@initialState')` 用于 currentUser/settings。ProTable 的 `request` 属性用于大多数数据加载。`@tanstack/react-query` 用于复杂的服务器状态。

**样式优先级**：Tailwind CSS v4（布局）→ antd-style v4 / `createStyles`（主题令牌）→ CSS Modules → Less（仅遗留代码）。

**请求**：使用 `@umijs/max` 内置的 `request`，在 `src/requestErrorConfig.ts` 中配置。非生成的 API 在各页面 `service.ts` 中处理。

**接口文档**：`/dashboard/api/`

**国际化**：8 种语言在 `src/locales/` 中。使用 `useIntl().formatMessage({ id, defaultMessage })`。

**Mock**：`mock/`（全局）+ `src/pages/**/_mock.ts`（就近放置）。Express 风格的处理器。

**Cloudflare Worker**：`cloudflare-worker/` — 独立的 Hono 应用，有自己的 `package.json`，不是 npm workspace。

## 页面就近组织

每个页面目录：`index.tsx`、可选的 `service.ts`、`_mock.ts`、`data.d.ts`、样式文件。将页面相关代码与页面放在一起。
