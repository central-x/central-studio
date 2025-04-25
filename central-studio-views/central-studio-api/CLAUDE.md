# Central API

本项目是 CentralX 的共享 API 基础库，封装后端微服务 API 为 TypeScript npm 类库，供内部视图和外部前端项目使用。

## 模块结构

| 文件                 | 说明                |
|--------------------|-------------------|
| `src/client.ts`    | Axios 客户端工厂       |
| `src/session.ts`   | 会话管理 API          |
| `src/saas.ts`      | 租户、应用管理 API       |
| `src/identity.ts`  | 身份认证 API（账户、组、策略） |
| `src/authority.ts` | 权限管理 API（角色、菜单）   |
| `src/storage.ts`   | 存储 API            |
| `src/gateway.ts`   | 网关过滤 API          |
| `src/logging.ts`   | 日志中心 API          |
| `src/multicast.ts` | 广播中心 API          |
| `src/system.ts`    | 系统管理 API（数据库、字典）  |
| `src/types/`       | TypeScript 类型定义   |

## 技术栈

- TypeScript
- axios

## 关键约束

### 参数定义必须与后端一致

Params（新增/修改参数）、PageQuery（分页查询参数）等定义必须与后端 `central-dashboard` 中声明的参数保持一致。

### 返回值定义必须与后端一致

实体类型（Entity）的定义必须与后端 `central-studio-library/src/main/java/central/data/` 中定义的类型保持一致。

### 单元测试逻辑必须与后端一致

central-studio-api 的单元测试逻辑必须与 central-dashboard 的单元测试逻辑保持一致，包括：

- 测试用例的顺序和编号（case0, case1 等）
- 每个测试用例验证的字段和断言
- 测试数据的准备方式
- 测试流程（新增 → 详情查询 → 分页查询 → 删除）

修改前端测试前，应先阅读对应的后端测试文件（位于 `central-dashboard/src/test/java/`），确保测试逻辑一致。

### 规格文档

修改代码前应阅读 `specs/views/04-central-studio-api.md` 了解模块设计目标和边界约束。

## 注意事项

- 代码注释使用**中文**
- 修改完代码后，不要自动提交 Git
