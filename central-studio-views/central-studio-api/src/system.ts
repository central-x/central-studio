/**
 * System API
 *
 * 系统管理（数据库、字典）
 *
 * @author Alan Yeh
 */

import {AxiosInstance} from 'axios';
import {Database, Dictionary, Page, PageQuery} from './types';
import {getClient} from './client';

// ============ Database API ============

/**
 * 数据库配置参数
 */
export interface DatabasePropertiesParams {
    /** 驱动 */
    driver: string;
    /** 连接字符串 */
    url: string;
    /** 用户名 */
    username?: string;
    /** 密码 */
    password?: string;
}

/**
 * 数据库参数
 */
export interface DatabaseParams {
    /** 主键 */
    id?: string;
    /** 应用主键 */
    applicationId: string;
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
    /** 主数据库 */
    master: DatabasePropertiesParams;
    /** 从数据库 */
    slaves?: DatabasePropertiesParams[];
    /** 初始化参数 */
    params: string;
}

/**
 * 数据库分页查询
 */
export interface DatabasePageQuery extends PageQuery {
    /** 主键 */
    id?: string;
    /** 名称 */
    name?: string;
    /** 标识 */
    code?: string;
    /** 驱动 */
    driver?: string;
}

export const DatabasePermissions = {
    VIEW: '*:system:database:view',
    ADD: '*:system:database:add',
    EDIT: '*:system:database:edit',
    DELETE: '*:system:database:delete',
    ENABLE: '*:system:database:enable',
    DISABLE: '*:system:database:disable',
} as const;

/**
 * Database API 客户端
 */
export class DatabaseApi {
    constructor(client?: AxiosInstance) {
        this.client = client ?? getClient();
    }

    private client: AxiosInstance;

    /**
     * 按条件分页查询字典列表
     */
    async page(query: DatabasePageQuery): Promise<Page<Database>> {
        const response = await this.client.get('/dashboard/api/system/databases/page', {params: query});
        return response.data;
    }

    /**
     * 根据主键查询字典详情
     */
    async details(id: string): Promise<Database> {
        const response = await this.client.get('/dashboard/api/system/databases/details', {params: {id}});
        return response.data;
    }

    /**
     * 新增字典
     */
    async add(params: DatabaseParams): Promise<Database> {
        const response = await this.client.post('/dashboard/api/system/databases', params);
        return response.data;
    }

    /**
     * 更新字典
     */
    async update(params: DatabaseParams): Promise<Database> {
        const response = await this.client.put('/dashboard/api/system/databases', params);
        return response.data;
    }

    /**
     * 启用数据
     */
    async enable(id: string): Promise<Database> {
        const response = await this.client.put('/dashboard/api/system/databases/enable', {params: {id}});
        return response.data;
    }

    /**
     * 禁用数据
     */
    async disable(id: string): Promise<Database> {
        const response = await this.client.put('/dashboard/api/system/databases/disable', {params: {id}});
        return response.data;
    }

    /**
     * 删除数据
     */
    async delete(ids: string[]): Promise<number> {
        const response = await this.client.delete('/dashboard/api/system/databases', {params: {ids}});
        return response.data;
    }
}

// ============ Dictionary API ============

/**
 * 字典参数
 */
export interface DictionaryParams {
    /** 主键 */
    id?: string;
    /** 所属应用主键 */
    applicationId: string;
    /** 名称 */
    name: string;
    /** 标识 */
    code: string;
    /** 备注 */
    remark?: string;
    /** 是否启用 */
    enabled: boolean;
    /** 字典项 */
    items: DictionaryItemParams[];
}

/**
 * 字典分页查询
 */
export interface DictionaryPageQuery extends PageQuery {
    /** 主键 */
    id?: string;
    /** 名称 */
    name?: string;
    /** 标识 */
    code?: string;
    /** 是否启用 */
    enabled?: boolean;
}

/**
 * 字典项参数
 */
export interface DictionaryItemParams {
    /** 名称 */
    name: string;
    /** 标识 */
    code: string;
    /** 是否主选项 */
    primary: boolean;
    /** 排序号 */
    order: number;
}

export const DictionaryPermissions = {
    VIEW: '*:system:dictionary:view',
    ADD: '*:system:dictionary:add',
    EDIT: '*:system:dictionary:edit',
    DELETE: '*:system:dictionary:delete',
} as const;

/**
 * Dictionary API 客户端
 */
export class DictionaryApi {
    constructor(client?: AxiosInstance) {
        this.client = client ?? getClient();
    }

    private client: AxiosInstance;

    /**
     * 按条件分页查询字典列表
     */
    async page(query: DictionaryPageQuery): Promise<Page<Dictionary>> {
        const response = await this.client.get('/dashboard/api/system/dictionaries/page', {params: query});
        return response.data;
    }

    /**
     * 根据主键查询字典详情
     */
    async details(id: string): Promise<Dictionary> {
        const response = await this.client.get('/dashboard/api/system/dictionaries/details', {params: {id}});
        return response.data;
    }

    /**
     * 新增字典
     */
    async add(params: DictionaryParams): Promise<Dictionary> {
        const response = await this.client.post('/dashboard/api/system/dictionaries', params);
        return response.data;
    }

    /**
     * 更新字典
     */
    async update(params: DictionaryParams): Promise<Dictionary> {
        const response = await this.client.put('/dashboard/api/system/dictionaries', params);
        return response.data;
    }

    /**
     * 删除字典
     */
    async delete(ids: string[]): Promise<number> {
        const response = await this.client.delete('/dashboard/api/system/dictionaries', {params: {ids}});
        return response.data;
    }
}

const databaseApi = new DatabaseApi();
const dictionaryApi = new DictionaryApi();
export {databaseApi, dictionaryApi};
export default {databaseApi, dictionaryApi};
