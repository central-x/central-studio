/**
 * CentralX Dashboard API TypeScript Client
 *
 * @author Alan Yeh
 */

// 类型导出
export * from './types/index';

// 客户端工厂
export {createClient} from './client';
export type {AxiosInstance} from 'axios';

// Session API
export {SessionApi} from './session';
export type {SessionAccount, UpdatePasswordParams} from './session';

// SaaS API
export {TenantApi, ApplicationApi} from './saas';
export type {
    TenantParams,
    TenantPageQuery,
    TenantPermissions,
    ApplicationParams,
    ApplicationPageQuery,
    ApplicationPermissions,
} from './saas';

// Storage API
export {StorageApi} from './storage';
export type {
    StorageBucketParams,
    StorageBucketPageQuery,
    StorageObjectParams,
    StorageObjectPageQuery,
    StoragePermissions,
} from './storage';

// Identity API
export {IdentityAccountApi, IdentityGroupApi, IdentityStrategyApi} from './identity';
export type {
    IdentityAccountParams,
    IdentityAccountPageQuery,
    IdentityAccountPermissions,
    IdentityGroupParams,
    IdentityGroupPageQuery,
    IdentityGroupPermissions,
    IdentityStrategyParams,
    IdentityStrategyPageQuery,
    IdentityStrategyPermissions,
} from './identity';

// Authority API
export {RoleApi, MenuApi} from './authority';
export type {
    RoleParams,
    RolePageQuery,
    RolePermissionParams,
    RolePrincipalParams,
    RoleRangeParams,
    RolePermissions,
    MenuParams,
    MenuPageQuery,
    MenuPermissions,
} from './authority';

// Gateway API
export {GatewayApi} from './gateway';
export type {
    GatewayFilterParams,
    GatewayFilterPageQuery,
    GatewayFilterPermissions,
} from './gateway';

// Logging API
export {LogCollectorApi, LogFilterApi, LogStorageApi} from './logging';
export type {
    LoggingCollectorParams,
    LoggingCollectorPageQuery,
    LoggingCollectorPermissions,
    LoggingFilterParams,
    LoggingFilterPageQuery,
    LoggingPredicateParams,
    LoggingFilterPermissions,
    LoggingStorageParams,
    LoggingStoragePageQuery,
    LoggingStoragePermissions,
} from './logging';

// Multicast API
export {MulticastApi} from './multicast';
export type {
    MulticastBroadcasterParams,
    MulticastBroadcasterPageQuery,
    MulticastMessagePageQuery,
    MulticastBroadcasterPermissions,
} from './multicast';

// System API
export {DatabaseApi, DictionaryApi} from './system';
export type {
    DatabaseParams,
    DatabasePageQuery,
    DatabasePermissions,
    DictionaryParams,
    DictionaryPageQuery,
    DictionaryItemParams,
    DictionaryItemPageQuery,
    DictionaryPermissions,
} from './system';
