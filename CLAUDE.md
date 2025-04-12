# Central Studio

本仓库是 CentralX 微服务应用套件，提供身份认证、数据服务、日志、存储、广播等微服务。

## 微服务

| 服务                | 端口   | 说明                 |
|-------------------|------|--------------------|
| central-bootstrap | 8080 | 引导程序，聚合所有微服务       |
| central-gateway   | 3000 | 网关中心，请求路由、认证转发     |
| central-identity  | 3200 | 认证中心，会话管理、SSO      |
| central-provider  | 3300 | 数据服务中心，GraphQL API |
| central-logging   | 3400 | 日志中心               |
| central-storage   | 3500 | 存储中心               |
| central-multicast | 3600 | 广播中心               |

## 规格文档

每个模块的详细规格见 `specs/` 目录：

| 分类    | 目录                     |
|-------|------------------------|
| 总览    | `specs/01-overview.md` |
| 后端微服务 | `specs/studio/`        |
| 前端视图  | `specs/views/`         |

### 规格文档工作流

**修改代码前：**
1. 先阅读对应模块的规格文档（`specs/studio/` 或 `specs/views/`）
2. 理解模块的设计目标和边界约束

**修改代码后：**
1. 如果代码变更影响模块职责、边界、设计原则，必须同步更新规格文档
2. 规格文档位于 `specs/studio/`（后端）或 `specs/views/`（前端）

## 共享库

- `central-studio-library/` — 各微服务共享的基础组件和客户端

## 关键配置

- Java: **17**
- Spring Boot: **3.1.5**
- Spring Cloud: **2022.0.4**
- 前端 Node: **20+**

## 注意事项

- 代码注释使用**中文**
- 修改完代码后，不要自动提交 Git
