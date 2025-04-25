/**
 * CentralX Dashboard API TypeScript Client
 *
 * @author Alan Yeh
 */

// 类型导出
export * from './types/index';

// 客户端配置
export {configureClient, getClient} from './client';
export type {AxiosInstance, AxiosStatic} from 'axios';

// ============ Session API ============
export {SessionApi, default as sessionApi} from './session';
export type {SessionAccount, UpdatePasswordParams} from './session';

// ============ SaaS API ============
export {TenantApi, ApplicationApi, default as saasApi} from './saas';
export type {
    TenantParams,
    TenantPageQuery,
    TenantPermissions,
    ApplicationParams,
    ApplicationRouteParams,
    ApplicationPageQuery,
    ApplicationPermissions,
} from './saas';

// ============ Storage API ============
export {StorageApi, default as storageApi} from './storage';
export type {
    StorageBucketParams,
    StorageBucketPageQuery,
    StorageObjectParams,
    StorageObjectPageQuery,
    StoragePermissions,
} from './storage';

// ============ Identity API ============
export {IdentityAccountApi, IdentityGroupApi, IdentityStrategyApi, default as identityApi} from './identity';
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

// ============ Authority API ============
export {RoleApi, MenuApi, default as authorityApi} from './authority';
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

// ============ Gateway API ============
export {GatewayApi, default as gatewayApi} from './gateway';
export type {
    GatewayFilterParams,
    GatewayFilterPageQuery,
    GatewayPredicateInput,
    GatewayFilterPermissions,
} from './gateway';

// ============ Logging API ============
export {LogCollectorApi, LogFilterApi, LogStorageApi, default as loggingApi} from './logging';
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

// ============ Multicast API ============
export {MulticastApi, default as multicastApi} from './multicast';
export type {
    MulticastBroadcasterParams,
    MulticastBroadcasterPageQuery,
    MulticastMessagePageQuery,
    MulticastBroadcasterPermissions,
} from './multicast';

// ============ System API ============
export {DatabaseApi, DictionaryApi, default as systemApi} from './system';
export type {
    DatabaseParams,
    DatabasePropertiesParams,
    DatabasePageQuery,
    DatabasePermissions,
    DictionaryParams,
    DictionaryPageQuery,
    DictionaryItemParams,
    DictionaryPermissions,
} from './system';
