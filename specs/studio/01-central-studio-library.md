# Central Studio Library 模块架构分析文档

## 1. 模块概述

`central-studio-library` 是 Central Studio 微服务套件中的**共享库模块**，为各微服务应用提供与各个中心服务通信的客户端接口、数据访问接口以及配置管理。

**核心职责：**
1. 提供与各个中心服务（认证、存储、广播、日志、网关、数据）通信的 REST/GraphQL 客户端
2. 定义数据模型和枚举类型
3. 实现热数据的定时获取和缓存机制
4. 提供基于注解的 Spring Boot 自动配置

---

## 2. 目录结构

```
central-studio-library/
├── StudioConfiguration.java          # 套件总配置
├── StudioProperties.java             # 套件配置属性
│
├── data/                            # 数据模型
│   ├── authority/                   # 权限相关
│   │   └── option/
│   ├── gateway/
│   ├── identity/
│   ├── log/
│   ├── multicast/
│   ├── organization/
│   ├── saas/
│   └── storage/
│
├── gateway/                         # 网关中心对接
├── identity/                        # 认证中心对接
│   └── client/
│       ├── Session.java             # JWT 会话
│       ├── SessionClient.java       # 会话管理接口
│       └── SessionVerifier.java     # 会话校验器
│
├── library/Range.java               # 范围模型
│
├── logging/                         # 日志中心对接
│   └── client/CollectorClient.java
│
├── multicast/                       # 广播中心对接
│   └── client/
│       ├── MessageClient.java       # 消息广播接口
│       └── body/
│           ├── MailBody.java
│           ├── Recipient.java
│           └── StandardBody.java
│
├── provider/                        # 数据服务中心对接
│   ├── graphql/                     # GraphQL Providers
│   │   ├── authority/
│   │   ├── gateway/
│   │   ├── identity/
│   │   ├── log/
│   │   ├── multicast/
│   │   ├── organization/
│   │   ├── saas/
│   │   ├── storage/
│   │   └── system/
│   └── scheduled/                   # 定时数据获取
│       ├── DataContext.java         # 数据上下文接口
│       ├── DataFetcher.java         # 数据获取接口
│       ├── DataFetcherType.java     # 获取器类型枚举
│       └── fetcher/
│
└── storage/                         # 存储中心对接
    └── client/
        ├── ObjectClient.java       # 对象存储接口
        └── Permission.java         # 权限枚举
```

---

## 3. 核心组件

### 3.1 客户端组件 (Client Components)

#### SessionClient - 会话管理客户端

| 方法                                         | 说明               |
|--------------------------------------------|------------------|
| `getPublicKey()`                           | 获取公钥，用于本地验证会话真实性 |
| `login(account, password, secret, claims)` | 用户名密码登录          |
| `loginByToken(token, secret, claims)`      | 通过已有会话登录新会话      |
| `verify(token)`                            | 验证会话是否过期         |
| `logout(token)`                            | 退出登录             |
| `invalid(accountId)`                       | 将用户所有会话置为无效      |

#### Session - JWT 会话模型

```java
Session.builder()
    .accountId("user123")
    .username("john")
    .tenantCode("tenant1")
    .ip("192.168.1.1")
    .endpoint("WEB")
    .issuer("http://auth.example.com")
    .build(privateKey);
```

#### SessionVerifier - 会话校验器

采用**两级缓存**优化验证性能：
- 有效会话缓存 (validRepository): 短期缓存 (1秒)
- 无效会话缓存 (invalidRepository): 短期缓存 (30毫秒)
- 缓存未命中时远程调用 verify API

#### CollectorClient - 日志收集客户端

```java
void collect(@PathVariable String path,
             @RequestHeader String contentEncoding,
             @RequestBody InputStream body);
```

#### ObjectClient - 对象存储客户端

| 方法                                                                   | 说明              |
|----------------------------------------------------------------------|-----------------|
| `smartUpload()`                                                      | 智能上传（自动选择普通/分片） |
| `upload()`                                                           | 普通上传            |
| `rapidUpload()`                                                      | 秒传（基于文件摘要）      |
| `confirm()`                                                          | 确认对象            |
| `delete()`                                                           | 删除对象            |
| `findById/findByIds()`                                               | 获取对象信息          |
| `download()`                                                         | 下载文件            |
| `createMultipart/patchMultipart/completeMultipart/cancelMultipart()` | 分片上传            |

**上传策略：**
- 文件 < 10MB: 直接上传
- 文件 >= 10MB: 分片上传（每片 5MB）
- 秒传: 基于 SHA256 摘要

#### MessageClient - 消息广播客户端

| 方法                                     | 说明     |
|----------------------------------------|--------|
| `publish(code, token, mode, messages)` | 广播消息   |
| `findByIds(code, token, ids)`          | 查询消息状态 |

---

### 3.2 消息体组件

#### MessageBody 接口

```java
public interface MessageBody extends Serializable {}
```

#### StandardBody - 标准消息体

```java
public class StandardBody implements MessageBody {
    private String subject;           // 主题
    private String content;           // 正文
    private List<Recipient> recipients;  // 接收人
}
```

#### MailBody - 邮件消息体

```java
public class MailBody implements MessageBody {
    private String subject;
    private String content;
    private String from;
    private List<Recipient> to;     // 收件人
    private List<Recipient> cc;     // 抄送
    private List<Recipient> bcc;    // 密送
}
```

#### Recipient - 收件人

```java
public class Recipient implements Serializable {
    private String id;      // 收件人 ID
    private String name;    // 收件人名称
    private String email;   // 收件人邮箱
}
```

---

### 3.3 配置组件

#### Enable* 注解

| 注解                        | 配置类                    | 功能         |
|---------------------------|------------------------|------------|
| `@EnableCentralIdentity`  | IdentityConfiguration  | 启用认证中心对接   |
| `@EnableCentralGateway`   | GatewayConfiguration   | 启用网关中心对接   |
| `@EnableCentralLogging`   | LoggingConfiguration   | 启用日志中心对接   |
| `@EnableCentralMulticast` | MulticastConfiguration | 启用广播中心对接   |
| `@EnableCentralStorage`   | StorageConfiguration   | 启用存储中心对接   |
| `@EnableCentralProvider`  | ProviderConfiguration  | 启用数据服务中心对接 |

#### Properties 配置类

| 类                   | 前缀               | 默认值                      |
|---------------------|------------------|--------------------------|
| IdentityProperties  | studio.identity  | http://central-identity  |
| GatewayProperties   | studio.gateway   | http://central-gateway   |
| LoggingProperties   | studio.logging   | http://central-gateway   |
| MulticastProperties | studio.multicast | http://central-multicast |
| StorageProperties   | studio.storage   | http://central-storage   |
| ProviderProperties  | studio.provider  | http://central-provider  |

---

### 3.4 Provider 组件 (GraphQL 数据访问)

所有 Provider 接口遵循统一模式：

```java
@Repository
@BodyPath("xxx.yyy")
@GraphQLStub(path = "xxx", client = "xxxClient")
public interface XXXProvider extends ModifiableProvider<Entity, Input> {}
```

#### Provider 类型列表

| 类别   | Provider                     | Body Path                 |
|------|------------------------------|---------------------------|
| 权限   | MenuProvider                 | authority.menus           |
|      | RoleProvider                 | authority.roles           |
|      | PermissionProvider           | authority.permissions     |
|      | RolePermissionProvider       | authority.rolePermissions |
|      | RolePrincipalProvider        | authority.rolePrincipals  |
|      | RoleRangeProvider            | authority.roleRanges      |
| 网关   | GatewayFilterProvider        | gateway.filters           |
| 身份   | IdentityPasswordProvider     | identity.passwords        |
|      | IdentityStrategyProvider     | identity.strategies       |
| 日志   | LogCollectorProvider         | log.collectors            |
|      | LogFilterProvider            | log.filters               |
|      | LogStorageProvider           | log.storages              |
| 广播   | MulticastBroadcasterProvider | multicast.broadcasters    |
|      | MulticastMessageProvider     | multicast.messages        |
| 组织   | AccountProvider              | organization.accounts     |
|      | AreaProvider                 | organization.areas        |
|      | UnitProvider                 | organization.units        |
|      | DepartmentProvider           | organization.departments  |
|      | PostProvider                 | organization.posts        |
|      | RankProvider                 | organization.ranks        |
| SaaS | TenantProvider               | saas.tenants              |
|      | ApplicationProvider          | saas.applications         |
|      | TenantApplicationProvider    | saas.tenantApplications   |
| 存储   | StorageBucketProvider        | storage.buckets           |
|      | StorageObjectProvider        | storage.objects           |
| 系统   | DatabaseProvider             | system.databases          |
|      | DictionaryProvider           | system.dictionaries       |

---

### 3.5 定时数据获取组件

#### DataFetcherType - 获取器类型枚举

```java
public enum DataFetcherType {
    SAAS("租户类热数据", SaasFetcher::new),
    SYSTEM("系统类热数据", SystemFetcher::new),
    LOG("日志中心热数据", LogFetcher::new),
    STORAGE("存储中心热数据", StorageFetcher::new),
    MULTICAST("广播中心热数据", MulticastFetcher::new),
    IDENTITY("认证中心热数据", IdentityFetcher::new),
    GATEWAY("网关中心热数据", GatewayFetcher::new);
}
```

#### 核心接口

| 接口                    | 功能                                  |
|-----------------------|-------------------------------------|
| DataFetcher<T>        | 数据获取接口，继承 Supplier<T>               |
| DataContainer         | 数据容器基类，含 timestamp 和 clone 方法       |
| DataListener<T>       | 数据监听接口，refresh(code, container) 回调  |
| SpringDataListener<T> | Spring 事件转发，将刷新事件发布到 Spring Context |
| DataRefreshEvent<T>   | 数据刷新事件                              |
| BeanSupplier          | Bean 供应接口                           |
| DataContext           | 数据上下文接口，管理 DataFetcher              |

#### 数据刷新流程

```
DataFetcher.get()
    │
    ▼
DataListener.refresh()
    │
    ▼
SpringDataListener.refresh()
    │
    ▼
applicationContext.publishEvent(new DataRefreshEvent(...))
    │
    ▼
@EventListener 处理（如 Container.onApplicationEvent）
```

---

## 4. 设计模式

### 4.1 客户端-服务端分离模式

接口定义客户端（SessionClient, ObjectClient, MessageClient），通过 Spring REST 注解声明 API 契约。

### 4.2 Builder 建造器模式

Session 类使用 Builder 模式创建 JWT Token。

### 4.3 两级缓存验证模式

SessionVerifier 采用两级缓存（validRepository/invalidRepository）优化验证性能。

### 4.4 事件驱动模式

数据刷新采用 Spring 事件机制。

### 4.5 策略模式

DataFetcherType 枚举定义不同类型的数据获取策略。

---

## 5. 依赖关系

```
central-studio-library
├── central-stdlib (central-framework)
├── central-starter-graphql-stub
│   ├── ModifiableProvider
│   └── @GraphQLStub
├── java-jwt (Auth0)
└── Spring Framework
    ├── spring-web
    ├── context
    └── validation
```
