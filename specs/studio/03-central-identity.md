# Central Identity

## 模块概述

- **artifactId**: `central-identity`
- **端口**: 3200
- **功能定位**: 统一会话认证中心，负责登录认证、单点登录（SSO）和会话管理

## 设计目标

### 核心职责

| 职责   | 说明                               |
|------|----------------------------------|
| 统一认证 | 所有业务系统的登录认证集中处理                  |
| 会话管理 | JWT 会话的签发、验证、撤销                  |
| 单点登录 | 为第三方系统提供 SSO 协议支持（CAS、OAuth 2.0） |
| 安全策略 | 可配置的安全策略：验证码、密码规则、会话限制           |

### 边界约束

- **不处理业务逻辑** — 只负责身份认证，业务数据在 central-provider
- **不存储用户密码原文** — 存储密码摘要（SHA256+盐）
- **不直接面向用户** — 用户通过业务系统跳转，网关拦截未登录请求

### 设计原则

| 原则      | 说明                          |
|---------|-----------------------------|
| 标准协议    | SSO 使用业界标准协议（CAS、OAuth 2.0） |
| JWT 无状态 | 使用 RSA-256 签名 JWT，网关可本地验证   |
| 终端隔离    | WEB/PC/PHONE/PAD 四种终端独立管理   |

## 架构角色

```mermaid
graph LR
    Client["作为 Client<br/>接入第三方认证 Server"]
    Server["作为 Server<br/>供第三方接入"]
    Security["安全策略体系<br/>保障安全性"]
    Identity["central-identity<br/>认证中心"]
    Studio["各业务系统"]
    Identity <--> Client
    Identity <--> Server
    Identity --> Security
```

| 角色        | 说明                    |
|-----------|-----------------------|
| 认证 Client | 对接客户现有认证系统（如客户已有统一认证） |
| 认证 Server | 为其他系统提供单点登录           |
| 安全策略      | 可动态启用的安全策略体系          |

## 认证流程

```mermaid
sequenceDiagram
    participant User as 用户
    participant Gateway as 网关
    participant Identity as central-identity
    participant App as 业务系统
    User ->> Gateway: 1. 访问业务系统
    Gateway ->> Gateway: 2. 检测会话（未登录）
    Gateway ->> User: 3. 重定向到认证中心
    User ->> Identity: 4. 完成身份认证
    Identity ->> Identity: 5. 生成 JWT 会话
    Identity ->> User: 6. 重定向回业务系统（携带会话）
    User ->> Gateway: 7. 携带会话访问
    Gateway ->> Identity: 8. 验证会话
    Gateway ->> App: 9. 验证通过，转发请求
```

**关键点：**

1. 网关是流量入口，未登录直接重定向到认证中心
2. 认证完成后生成 JWT，重定向回业务系统
3. 后续请求网关验证 JWT 后转发给业务系统

## 核心组件

| 组件               | 说明                 |
|------------------|--------------------|
| `SessionManager` | 会话管理器：签发、验证、撤销     |
| `CookieManager`  | Cookie 管理：设置、读取、删除 |
| `CaptchaManager` | 验证码管理器：生成、验证       |

## 依赖

- `central-starter-graphql-stub`
- `central-starter-webmvc`
- `java-jwt`
- `ip2region`（IP 归属地）
- `yauaa`（User-Agent 解析）
