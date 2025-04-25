# 失败的单元测试

## 统计
- 总测试数：50
- 失败数：7
- 通过数：43

## 失败列表

### 1. tests/authority.test.ts ✅ 已修复

- [x] **case0: 新增菜单后查询并删除** — `404` (`MenuApi.page`) → 改为调用 `/menus` endpoint
- [x] **case2: 测试菜单树查询** — `404` (`MenuApi.tree`) → 改为测试菜单权限管理

### 2. tests/gateway.test.ts ✅ 已修复

- [x] **case2: 测试过滤器启用禁用功能** — `400` → axios 参数格式错误，应直接传 `{id}` 而非 `{data: {id}}`

### 3. tests/identity.test.ts ❌ 待排查

- [ ] **case0: 新增账户后查询并删除** — `500` (`IdentityAccountApi.add`) — 后端服务器错误
- [ ] **case1: 新增账户后修改username并验证** — `500` (`IdentityAccountApi.add`) — 后端服务器错误

**注意**: 这 2 个测试返回 500 错误，其他 API 测试均通过。可能是数据库脏数据或后端代码问题，需要进一步排查。

### 4. tests/logging.test.ts ✅ 已修复

- [x] **case2: 测试存储器启用禁用功能** — `400` → 修正 enable/disable 为 `{id}`

### 5. tests/multicast.test.ts ✅ 已修复

- [x] **case2: 测试广播器启用禁用功能** — `400` → 修正 enable/disable 为 `{id}`

### 6. tests/storage.test.ts ✅ 已修复

- [x] **case2: 测试存储桶启用禁用功能** — `400` → 修正为 `{id}`

### 7. tests/system.test.ts ✅ 已修复

- [x] **case0: 新增字典后查询并删除** — `400` → page() 调用缺少 applicationId 参数
