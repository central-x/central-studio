# Central Provider

## 模块概述

- **artifactId**: `central-provider`
- **端口**: 3300
- **功能定位**: 统一数据服务中心，为所有微服务和业务系统提供 GraphQL API

## 设计目标

### 核心职责

| 职责       | 说明                     |
|----------|------------------------|
| 统一数据 API | 所有业务数据的 GraphQL 查询入口   |
| 数据集中管理   | 集中管理身份认证、权限、租户、系统配置等数据 |
| 配置分发     | 为各中心提供配置数据             |

### 边界约束

- **不做业务逻辑** — 只提供数据查询和授权，业务逻辑在业务系统
- **不处理请求路由** — 路由在网关（central-gateway）
- **不直接面向用户** — 通过 GraphQL 供内部服务调用 |

### 设计原则

| 原则         | 说明                                         |
|------------|--------------------------------------------|
| GraphQL 查询 | 客户端按需指定返回字段，减少接口数量                         |
| CQRS 思路    | Query 用 GraphQL，Command 用 REST             |
| 多数据库支持     | 通过 Database 抽象支持 MySQL/PostgreSQL/Oracle 等 |

## 数据架构

```mermaid
graph
    Dashboard[管理中心] --> Provider[数据服务中心]
    Gateway[网关中心] --> Provider
    Identity[认证中心] --> Provider
    Multicast[广播中心] --> Provider
    Storage[存储中心] --> Provider
    Logging[日志中心] --> Provider
    Business[业务系统] --> Provider
    style Provider fill: #e3f2fd
```

## 数据分类

### 身份认证数据

| 分类    | 数据                   | 说明        |
|-------|----------------------|-----------|
| 帐户    | IdentityAccount      | 帐户信息      |
| 组     | IdentityGroup        | 组信息       |
| 帐户组关联 | IdentityAccountGroup | 帐户与组的关联关系 |
| 密码    | IdentityPassword     | 密码策略      |
| 安全策略  | IdentityStrategy     | 安全策略      |
| 认证记录  | IdentityRecord       | 登录认证记录    |

### 权限数据

| 分类 | 数据            | 说明   |
|----|---------------|------|
| 菜单 | Menu          | 菜单   |
| 角色 | Role          | 角色   |
| 授权 | Authorization | 授权查询 |

### 租户数据

| 分类     | 数据                | 说明      |
|--------|-------------------|---------|
| 租户     | Tenant            | 租户      |
| 应用     | Application       | 应用      |
| 租户应用关联 | TenantApplication | 租户与应用关联 |

### 各中心配置数据

| 中心 | 配置数据                              |
|----|-----------------------------------|
| 网关 | GatewayFilter                     |
| 认证 | IdentityPassword、IdentityStrategy |
| 广播 | MulticastBroadcaster              |
| 存储 | StorageBucket                     |
| 日志 | LogCollector、LogFilter            |

### 系统配置

| 分类  | 数据         | 说明    |
|-----|------------|-------|
| 字典  | Dictionary | 字典    |
| 数据库 | Database   | 数据库配置 |

## 核心能力

| 能力   | 说明       |
|------|----------|
| 分页查询 | 关联对象列表分页 |
| 条件筛选 | 多条件组合    |
| 排序   | 指定字段排序   |
| 全文检索 | 关键字搜索    |
| 关联查询 | 跨实体关联    |

## 核心组件

| 组件               | 说明           |
|------------------|--------------|
| GraphQL Query    | 根查询入口        |
| GraphQL Mutation | 根变更入口        |
| Database         | 数据库抽象，支持多数据库 |
| Persistence      | 数据持久化层       |

## 多数据库支持

- MySQL
- PostgreSQL
- Oracle
- H2（开发/测试）
- 达梦、瀚高、人大金仓、神舟通用、南大通用

## 依赖

- `central-starter-graphql`
- `central-starter-graphql-stub`
- `central-starter-webmvc`
- `central-starter-orm`
