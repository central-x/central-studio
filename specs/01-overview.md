# Central Studio 微服务架构

## 设计理念

### 背景

在现代业务系统中，组织架构、访问权限、租户、系统参数管理、会话认证、消息通知、文件存储、日志等功能都是必要的。这些功能是支撑业务功能的基石。

如果每个业务系统都自行设计：

- **成本高昂** — 重复开发
- **架构不统一** — 维护困难
- **数据孤岛** — 系统间互通困难

### 解决方案：通用业务平台

```mermaid
flowchart TB
    OA["OA系统 (业务)"]
    档案["档案系统 (业务)"]
    CRM["CRM系统 (业务)"]

    subgraph CentralStudio ["Central Studio"]
        direction LR
        A1["组织架构"]
        A2["权限管理"]
        A3["会话认证"]
        A4["租户管理"]
        A5["系统参数"]
        B1["消息通知"]
        B2["文件存储"]
        B3["日志"]
        B4["文档"]
        B5["网关"]
    end

    OA --> CentralStudio
    档案 --> CentralStudio
    CRM --> CentralStudio
```

### 核心价值

| 价值     | 说明                    |
|--------|-----------------------|
| 节省研发成本 | 一次开发，各业务系统复用          |
| 统一开发架构 | 所有系统使用相同的架构和设计模式      |
| 消除数据孤岛 | 统一的数据模型               |
| 统一用户体系 | 单点登录，员工一个账户访问所有有权限的系统 |

## 微服务

| 服务                | 端口   | 说明                    |
|-------------------|------|-----------------------|
| central-gateway   | 3000 | 网关中心，请求路由、认证转发、租户隔离   |
| central-identity  | 3200 | 认证中心，会话管理、多种 SSO 协议   |
| central-provider  | 3300 | 数据服务中心，统一 GraphQL API |
| central-logging   | 3400 | 日志收集中心                |
| central-storage   | 3500 | 对象存储，文件上传、分片上传、秒传     |
| central-multicast | 3600 | 广播中心，消息推送             |
| central-dashboard | -    | 管理控制台 API             |
| central-document  | -    | 文档管理                  |
| central-bootstrap | 8080 | 引导程序，聚合所有微服务          |

## 共享库

`central-studio-library/` — 各微服务共享的基础组件和客户端

| 模块                | 功能        |
|-------------------|-----------|
| central.provider  | 数据服务中心客户端 |
| central.identity  | 认证中心客户端   |
| central.gateway   | 网关配置      |
| central.logging   | 日志中心客户端   |
| central.storage   | 存储中心客户端   |
| central.multicast | 广播中心客户端   |

## 服务间通信

1. **HTTP/REST API** — 各服务通过 HTTP 相互调用
2. **GraphQL** — central-provider 提供 GraphQL API
3. **数据共享** — DataContext 和 SaasContainer 定时拉取
4. **事件驱动** — ApplicationEventPublisher 发布事件

## 详细规格

各微服务的详细规格文档见 `specs/studio/` 目录。
