# Central Logging

## 模块概述

- **artifactId**: `central-logging`
- **端口**: 3400
- **功能定位**: 统一日志中心，收集、过滤、存储业务系统产生的日志

## 设计目标

### 核心职责

| 职责 | 说明 |
|------|------|
| 日志收集 | 汇聚各业务系统的日志（认证、行为、访问等） |
| 日志过滤 | 按租户、应用、级别、类型筛选日志 |
| 日志存储 | 安全可靠地持久化日志 |

### 边界约束

- **不做日志分析** — 只收集和存储，分析由其他系统负责
- **不直接面向用户** — 通过 central-studio-library 供内部服务调用
- **不影响业务** — 采集必须异步，不能阻塞业务系统

### 设计原则

| 原则 | 说明 |
|------|------|
| 事件驱动 | 采用 Spring Event 解耦采集与处理 |
| 流水线无状态 | 过滤器无状态，避免积压 |
| 安全滚动 | 支持按时间/大小滚动，自动压缩清理 |

## 架构：三层插件体系

```mermaid
graph LR
    Collector[日志采集器<br/>Collector] --> Filter[日志过滤器<br/>Filter]
    Filter --> Storage[日志存储器<br/>Storage]

    style Collector fill:#e1f5fe
    style Filter fill:#fff3e0
    style Storage fill:#e8f5e9
```

| 层级 | 组件 | 职责 | 示例 |
|------|------|------|------|
| 第一层 | 采集器 | 从不同渠道采集日志 | HTTP、本地文件、Socket |
| 第二层 | 过滤器 | 对日志进行筛选 | 按租户、应用、级别、类型 |
| 第三层 | 存储器 | 将日志持久化 | 控制台、文件 |

## 采集器类型

| 类型 | 说明 |
|------|------|
| HTTP | 通过 Spring Event 接收 HTTP 日志 |
| LOCAL | 定时扫描本地目录采集 .logtmp 文件 |
| SOCK | 监听 Unix Domain Socket |

## 过滤器类型

| 类型 | 说明 |
|------|------|
| TENANT | 按租户标识过滤 |
| APPLICATION | 按应用标识过滤 |
| LEVEL | 按日志等级过滤 |
| TYPE | 按日志类型过滤 |

## 存储器类型

| 类型 | 说明 |
|------|------|
| CONSOLE | 控制台彩色输出 |
| FILE | 文件存储，支持滚动和压缩 |

## 依赖

- `central-starter-graphql-stub`
- `central-starter-webmvc`
- `central-starter-logging`
