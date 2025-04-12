# Central Dashboard

## 模块概述

- **artifactId**: `central-dashboard`
- **功能定位**: 统一管理中心，为前端应用提供 RESTful API

## 设计目标

### 核心职责

| 职责     | 说明                            |
|--------|-------------------------------|
| 配置管理   | 通过 central-provider 管理各中心配置数据 |
| 资源管理   | 多租户资源（租户、应用、帐户、角色等）的 CRUD     |
| API 提供 | 为前端管理界面提供 API                 |

### 边界约束

- **不做业务逻辑** — 只做配置管理和资源管理
- **不直接访问数据库** — 通过 central-provider 访问
- **不面向用户** — 只面向管理员

### 设计原则

| 原则                           | 说明                    |
|------------------------------|-----------------------|
| Controller-Logic-Provider 三层 | 清晰的职责分离               |
| Shiro 认证                     | 基于资源的细粒度权限控制          |
| 多租户隔离                        | 通过 `X-Tenant` 请求头区分租户 |

## 架构

```mermaid
graph LR
    User[管理员] --> Dashboard[管理中心]
    Dashboard --> Provider[数据服务中心]
    Dashboard --> Gateway[网关中心]
    Dashboard --> Identity[认证中心]
    Dashboard --> Storage[存储中心]
    Dashboard --> Logging[日志中心]
```

## 核心组件

| 组件         | 说明                                  |
|------------|-------------------------------------|
| Controller | 接收 HTTP 请求，参数校验                     |
| Logic      | 业务逻辑处理                              |
| Provider   | 数据访问，通过 GraphQL 调用 central-provider |

## 依赖

- `central-starter-graphql-stub`
- `central-starter-webmvc`
- `central-starter-identity`
