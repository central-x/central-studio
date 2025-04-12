# Central Gateway

## 模块概述

- **artifactId**: `central-gateway`
- **端口**: 3000
- **功能定位**: 统一网关，所有请求的入口和出口

## 设计目标

### 核心职责

| 职责    | 说明                     |
|-------|------------------------|
| 统一入口  | 所有用户请求必须经过网关，网关统一做安全处理 |
| 路由分发  | 根据租户和应用将请求转发到目标服务      |
| 安全防护  | 认证拦截、IP 限制、XSS 防护、防盗链  |
| 第三方访问 | 为第三方系统提供 API 订阅和认证机制   |
| 内部出口  | 内部微服务通过网关访问第三方系统（受控出口） |

### 边界约束

- **不做业务逻辑** — 只做转发，不处理业务
- **不存储数据** — 数据在各中心服务，网关无状态
- **不直接访问数据库** — 所有数据操作通过下游服务

### 设计原则

| 原则     | 说明                         |
|--------|----------------------------|
| 响应式架构  | 使用 WebFlux + Reactor 处理高并发 |
| 无状态设计  | 每个请求独立处理，不依赖服务端会话          |
| SSL 终止 | SSL 在网关层处理，下游服务走内网协议       |
| 租户隔离   | 通过请求头区分租户，路径重写实现隔离         |

## 网关角色

```mermaid
graph LR
    External[外部请求] --> Gateway[网关中心]
    Gateway --> Internal[内部微服务]
    Internal --> Gateway
    Gateway --> ExternalAPI[外部接口]
    style Gateway fill: #fff3e0
```

| 角色 | 说明                            |
|----|-------------------------------|
| 入口 | 外部所有请求经过网关统一认证、安全检查后，转发到内部微服务 |
| 出口 | 内部微服务通过网关访问外部第三方接口，受控出口并记录日志  |

## 核心组件

| 组件                            | 说明                  |
|-------------------------------|---------------------|
| `ApplicationDispatcher`       | 核心请求分发器，处理租户解析、路径重写 |
| `ApplicationDispatcherFilter` | 全局过滤器，匹配目标应用        |
| `DynamicGatewayFilter`        | 执行用户自定义过滤器链         |
| `RequestRoutingFilter`        | 根据路由配置转发请求          |

## 依赖

- `central-starter-web-reactive`
- `central-starter-graphql-stub`
- `central-starter-logging`
- `central-starter-probe`
- `java-jwt`
