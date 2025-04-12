# Central Bootstrap

## 模块概述

- **artifactId**: `central-bootstrap`
- **端口**: 8080
- **功能定位**: 引导程序，将多个微服务聚合到单一的 Spring Boot 应用中运行

## 设计目标

### 核心职责

| 职责    | 说明                  |
|-------|---------------------|
| 服务聚合  | 将多个微服务聚合到一个应用       |
| 统一入口  | 单一端口（8080）对外提供服务    |
| 多租户支持 | 通过 Filter 统一处理租户请求头 |

### 边界约束

- **不是独立微服务** — 是聚合引导程序，不是第七个中心
- **不自己处理业务** — 业务在各中心服务中
- **共享同一数据库** — H2 数据库，各中心数据在同一个库

### 设计原则

| 原则           | 说明                                 |
|--------------|------------------------------------|
| `@Import` 聚合 | 通过组合注解导入各中心配置                      |
| 组件扫描隔离       | 各微服务使用独立包路径，避免冲突                   |
| 条件加载         | 支持 `@ConditionalOnMissingBean` 等条件 |

## 启动流程

```
SpringApplication.run(BootstrapApplication.class)
    ↓
加载 ApplicationConfiguration
    ↓
导入各中心配置 (@EnableCentralStudio*)
    ↓
启动嵌入式 Tomcat，监听 8080
    ↓
ApplicationFilter 补充租户头
```

## 启用注解

| 注解                              | 功能     |
|---------------------------------|--------|
| `@EnableCentralStudioLogging`   | 日志中心   |
| `@EnableCentralStudioProvider`  | 数据服务中心 |
| `@EnableCentralStudioStorage`   | 存储中心   |
| `@EnableCentralStudioMulticast` | 广播中心   |
| `@EnableCentralStudioIdentity`  | 认证中心   |
| `@EnableCentralStudioDashboard` | 控制中心   |

## 依赖

- `central-logging`
- `central-provider`
- `central-storage`
- `central-multicast`
- `central-identity`
- `central-dashboard`
