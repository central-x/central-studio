/**
 * Logging API
 *
 * 日志管理（采集器、过滤器、存储器）
 *
 * @author Alan Yeh
 */

import {AxiosInstance} from 'axios';
import {LogCollector, LogFilter, LogPredicate, LogStorage, Page, PageQuery} from './types';
import {getClient} from './client';

// ============ Collector API ============

/**
 * 日志采集器参数
 */
export interface LoggingCollectorParams {
    /** 主键 */
    id?: string;
    /** 标识 */
    name: string;
    /** 名称 */
    code: string;
    /** 类型 */
    type: string;
    /** 备注 */
    remark?: string;
    /** 是否启用 */
    enabled: boolean;
    /** 初始化参数 */
    params: string;
}

/**
 * 日志采集器分页查询
 */
export interface LoggingCollectorPageQuery extends PageQuery {
    /** 主键 */
    id?: string;
    /** 名称 */
    name?: string;
    /** 标识 */
    code?: string;
    /** 类型 */
    type?: string;
    /** 是否启用 */
    enabled?: boolean;
}

export const LoggingCollectorPermissions = {
    VIEW: 'logging:collector:view',
    ADD: 'logging:collector:add',
    EDIT: 'logging:collector:edit',
    DELETE: 'logging:collector:delete',
    ENABLE: 'logging:collector:enable',
    DISABLE: 'logging:collector:disable',
} as const;

/**
 * Log Collector API 客户端
 */
export class LogCollectorApi {
    constructor(client?: AxiosInstance) {
        this.client = client ?? getClient();
    }

    private client: AxiosInstance;

    /**
     * 按条件分页查询列表
     */
    async page(query: LoggingCollectorPageQuery): Promise<Page<LogCollector>> {
        const response = await this.client.get('/dashboard/api/logging/collectors/page', {params: query});
        return response.data;
    }

    /**
     * 根据主键查询详情
     */
    async details(id: string): Promise<LogCollector> {
        const response = await this.client.get('/dashboard/api/logging/collectors/details', {params: {id}});
        return response.data;
    }

    /**
     * 新增数据
     */
    async add(params: LoggingCollectorParams): Promise<LogCollector> {
        const response = await this.client.post('/dashboard/api/logging/collectors', params);
        return response.data;
    }

    /**
     * 更新数据
     */
    async update(params: LoggingCollectorParams): Promise<LogCollector> {
        const response = await this.client.put('/dashboard/api/logging/collectors', params);
        return response.data;
    }

    /**
     * 启用数据
     */
    async enable(id: string): Promise<LogCollector> {
        const response = await this.client.put('/dashboard/api/logging/collectors/enable', {params: {id}});
        return response.data;
    }

    /**
     * 禁用数据
     */
    async disable(id: string): Promise<LogCollector> {
        const response = await this.client.put('/dashboard/api/logging/collectors/disable', {params: {id}});
        return response.data;
    }

    /**
     * 删除数据
     */
    async delete(ids: string[]): Promise<number> {
        const response = await this.client.delete('/dashboard/api/logging/collectors', {params: {ids}});
        return response.data;
    }
}

// ============ Filter API ============

/**
 * 日志过滤器参数
 */
export interface LoggingFilterParams {
    /** 主键 */
    id?: string;
    /** 名称 */
    name: string;
    /** 标识 */
    code: string;
    /** 采集器主键 */
    collectorIds: string[];
    /** 存储器主键 */
    storageIds: string[];
    /** 备注 */
    remark?: string;
    /** 是否启用 */
    enabled: boolean;
}

/**
 * 日志过滤器分页查询
 */
export interface LoggingFilterPageQuery extends PageQuery {
    /** 主键 */
    id?: string;
    /** 名称 */
    name?: string;
    /** 标识 */
    code?: string;
    /** 采集器主键 */
    collectorId?: string;
    /** 是否启用 */
    enabled?: boolean;
}

/**
 * 日志断言参数
 */
export interface LoggingPredicateParams {
    /** 主键 */
    id?: string;
    /** 过滤器主键 */
    filterId: string;
    /** 字段 */
    field: string;
    /** 操作符 */
    operator: string;
    /** 值 */
    value: string;
}

export const LoggingFilterPermissions = {
    VIEW: 'logging:filter:view',
    ADD: 'logging:filter:add',
    EDIT: 'logging:filter:edit',
    DELETE: 'logging:filter:delete',
    ENABLE: 'logging:filter:enable',
    DISABLE: 'logging:filter:disable',
} as const;

/**
 * Log Filter API 客户端
 */
export class LogFilterApi {
    constructor(client?: AxiosInstance) {
        this.client = client ?? getClient();
    }

    private client: AxiosInstance;

    /**
     * 按条件分页查询列表
     */
    async page(query: LoggingFilterPageQuery): Promise<Page<LogFilter>> {
        const response = await this.client.get('/dashboard/api/logging/filters/page', {params: query});
        return response.data;
    }

    /**
     * 根据主键查询详情
     */
    async details(id: string): Promise<LogFilter> {
        const response = await this.client.get('/dashboard/api/logging/filters/details', {params: {id}});
        return response.data;
    }

    /**
     * 新增数据
     */
    async add(params: LoggingFilterParams): Promise<LogFilter> {
        const response = await this.client.post('/dashboard/api/logging/filters', params);
        return response.data;
    }

    /**
     * 更新数据
     */
    async update(params: LoggingFilterParams): Promise<LogFilter> {
        const response = await this.client.put('/dashboard/api/logging/filters', params);
        return response.data;
    }

    /**
     * 启用数据
     */
    async enable(id: string): Promise<LogFilter> {
        const response = await this.client.put('/dashboard/api/logging/filters/enable', {params: {id}});
        return response.data;
    }

    /**
     * 禁用数据
     */
    async disable(id: string): Promise<LogFilter> {
        const response = await this.client.put('/dashboard/api/logging/filters/disable', {params: {id}});
        return response.data;
    }

    /**
     * 删除数据
     */
    async delete(ids: string[]): Promise<number> {
        const response = await this.client.delete('/dashboard/api/logging/filters', {params: {ids}});
        return response.data;
    }

    /**
     * 获取断言列表
     */
    async getPredicates(filterId: string): Promise<LogPredicate[]> {
        const response = await this.client.get('/dashboard/api/logging/filters/predicates', {params: {filterId}});
        return response.data;
    }

    /**
     * 新增断言
     */
    async addPredicate(params: LoggingPredicateParams): Promise<LogPredicate> {
        const response = await this.client.post('/dashboard/api/logging/filters/predicates', params);
        return response.data;
    }

    /**
     * 删除断言
     */
    async deletePredicate(id: string): Promise<number> {
        const response = await this.client.delete('/dashboard/api/logging/filters/predicates', {params: {id}});
        return response.data;
    }
}

// ============ Storage API ============

/**
 * 日志存储器参数
 */
export interface LoggingStorageParams {
    /** 主键 */
    id?: string;
    /** 名称 */
    name: string;
    /** 标识 */
    code: string;
    /** 类型 */
    type: string;
    /** 备注 */
    remark?: string;
    /** 是否启用 */
    enabled: boolean;
    /** 初始化参数 */
    params: string;
}

/**
 * 日志存储器分页查询
 */
export interface LoggingStoragePageQuery extends PageQuery {
    /** 主键 */
    id?: string;
    /** 名称 */
    name?: string;
    /** 标识 */
    code?: string;
    /** 类型 */
    type?: string;
    /** 是否启用 */
    enabled?: boolean;
}

export const LoggingStoragePermissions = {
    VIEW: 'logging:storage:view',
    ADD: 'logging:storage:add',
    EDIT: 'logging:storage:edit',
    DELETE: 'logging:storage:delete',
    ENABLE: 'logging:storage:enable',
    DISABLE: 'logging:storage:disable',
} as const;

/**
 * Log Storage API 客户端
 */
export class LogStorageApi {
    constructor(client?: AxiosInstance) {
        this.client = client ?? getClient();
    }

    private client: AxiosInstance;

    /**
     * 按条件分页查询列表
     */
    async page(query: LoggingStoragePageQuery): Promise<Page<LogStorage>> {
        const response = await this.client.get('/dashboard/api/logging/storages/page', {params: query});
        return response.data;
    }

    /**
     * 根据主键查询详情
     */
    async details(id: string): Promise<LogStorage> {
        const response = await this.client.get('/dashboard/api/logging/storages/details', {params: {id}});
        return response.data;
    }

    /**
     * 新增数据
     */
    async add(params: LoggingStorageParams): Promise<LogStorage> {
        const response = await this.client.post('/dashboard/api/logging/storages', params);
        return response.data;
    }

    /**
     * 更新数据
     */
    async update(params: LoggingStorageParams): Promise<LogStorage> {
        const response = await this.client.put('/dashboard/api/logging/storages', params);
        return response.data;
    }

    /**
     * 启用数据
     */
    async enable(id: string): Promise<LogStorage> {
        const response = await this.client.put('/dashboard/api/logging/storages/enable', {id});
        return response.data;
    }

    /**
     * 禁用数据
     */
    async disable(id: string): Promise<LogStorage> {
        const response = await this.client.put('/dashboard/api/logging/storages/disable', {id});
        return response.data;
    }

    /**
     * 删除数据
     */
    async delete(ids: string[]): Promise<number> {
        const response = await this.client.delete('/dashboard/api/logging/storages', {params: {ids}});
        return response.data;
    }
}

const logCollectorApi = new LogCollectorApi();
const logFilterApi = new LogFilterApi();
const logStorageApi = new LogStorageApi();
export {logCollectorApi, logFilterApi, logStorageApi};
export default {logCollectorApi, logFilterApi, logStorageApi};
