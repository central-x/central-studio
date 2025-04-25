# Central Dashboard View

## 模块概述

- **项目**: `central-dashboard-view`
- **定位**: 仪表盘视图，为 central-dashboard 提供前端界面
- **对应后端**: central-dashboard

## 设计目标

### 核心职责

| 职责   | 说明                            |
|------|-------------------------------|
| 管理界面 | 为管理员提供各中心服务的管理界面              |
| 配置管理 | 通过 central-provider 管理各中心配置数据 |
| 资源管理 | 多租户资源的 CRUD 操作                |

### 边界约束

- **不做业务逻辑** — 只做配置管理和资源管理
- **不直接访问数据库** — 通过 central-dashboard API 访问
- **不面向普通用户** — 只面向管理员 |

### 设计原则

| 原则    | 说明                     |
|-------|------------------------|
| 组件化   | 使用 Arco Design Vue 组件库 |
| 响应式布局 | 适配不同屏幕尺寸               |

## 状态

目前为最小化占位项目，已安装 Arco Design Vue 并注册，尚未配置路由和状态管理。

## 技术栈

| 技术              | 说明     |
|-----------------|--------|
| Vue 3           | 前端框架   |
| Arco Design Vue | UI 组件库 |

## 部署方式

前端编译后的静态资源通过 Maven 依赖整合到 `central-dashboard` 模块，随模块一起部署。

## 依赖

- `central-studio-api`
- `central-dashboard` (后端)
