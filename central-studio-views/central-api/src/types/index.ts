/**
 * 类型定义统一导出
 *
 * @author Alan Yeh
 */

// 通用类型
export type {
  Page,
  Entity,
  ModifiableEntity,
  IdParams,
  IdsParams,
  IdQuery,
  PageQuery,
  PrincipalType,
  RangeType,
} from './common';

// SaaS 模块
export type { Tenant } from './tenant';
export type { Application, ApplicationRoute, TenantApplication } from './application';

// 存储模块
export type { StorageBucket, StorageFile } from './storage-bucket';
export type { StorageObject } from './storage-object';

// 身份认证模块
export type { IdentityAccount, IdentityAccountProfile, IdentityAccountGroup } from './identity-account';
export type { IdentityGroup, IdentityGroupType } from './identity-group';
export type { IdentityStrategy, IdentityPassword, IdentityRecord } from './identity-strategy';

// 权限模块
export type { Menu, MenuType } from './menu';
export type {
  Role,
  Permission,
  RolePermission,
  RolePrincipal,
  RoleRange,
  RangeCategory,
} from './role';

// 网关模块
export type { GatewayFilter, GatewayPredicate } from './gateway-filter';

// 日志模块
export type { LogCollector } from './log-collector';
export type { LogFilter, LogPredicate } from './log-filter';
export type { LogStorage, Log, LogType, LogLevel } from './log-storage';

// 广播模块
export type { MulticastBroadcaster } from './multicast-broadcaster';
export type { MulticastMessage, MessageStatus, PublishMode } from './multicast-message';

// 系统模块
export type { Database, DatabaseType, DatabaseProperties } from './database';
export type { Dictionary, DictionaryItem } from './dictionary';
