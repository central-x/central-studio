# Central Studio API

## 模块概述

- **项目**: `central-studio-api`
- **定位**: 共享 API 基础库，封装后端服务 API 为 npm 类库
- **发布方式**: npm 包，供内部视图和外部前端项目使用

## 设计目标

### 核心职责

| 职责     | 说明                                    |
|--------|---------------------------------------|
| API 封装 | 封装 dashboard、identity、storage 等后端 API |
| 类型定义   | 共享的 TypeScript 类型                     |
| 错误处理   | 统一的请求错误处理机制                           |

### 边界约束

- **不做业务逻辑** — 只封装 API 调用
- **不发请求** — 由调用方使用
- **不限前端框架** — 独立于 Vue/React 等框架

### 设计原则

| 原则   | 说明                   |
|------|----------------------|
| 类型安全 | 使用 TypeScript 提供类型保障 |
| 统一封装 | 封装 axios，统一请求/响应处理   |
| 模块化  | 按后端服务模块化组织 API       |

## 封装的后端 API

| 后端服务              | 说明        |
|-------------------|-----------|
| central-dashboard | 管理控制台 API |
| central-identity  | 认证 API    |
| central-storage   | 存储 API    |

## 技术栈

| 技术         | 说明       |
|------------|----------|
| TypeScript | 类型系统     |
| Vite       | 构建工具     |
| axios      | HTTP 客户端 |

## 使用方式

```bash
npm install central-studio-api
```

```typescript
import {IdentityAPI, DashboardAPI, StorageAPI} from 'central-studio-api';
```

## 依赖方

| 项目             | 说明                 |
|----------------|--------------------|
| identity-view  | 认证视图               |
| dashboard-view | 仪表盘视图              |
| document-view  | 文档视图               |
| 外部项目           | 其他需要调用后端 API 的前端项目 |
