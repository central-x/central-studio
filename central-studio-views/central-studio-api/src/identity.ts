/**
 * Identity API
 *
 * 身份管理（账户、组、策略）
 *
 * @author Alan Yeh
 */

import {AxiosInstance} from 'axios';
import {IdentityAccount, IdentityGroup, IdentityStrategy, Page, PageQuery} from './types';
import {getClient} from './client';

// ============ Account API ============

/**
 * 账户参数
 */
export interface IdentityAccountParams {
    /** 主键 */
    id?: string;
    /** 用户名 */
    username: string;
    /** 姓名 */
    name: string;
    /** 邮箱 */
    email?: string;
    /** 手机号 */
    mobile?: string;
    /** 头像 */
    avatar?: string;
    /** 是否启用 */
    enabled: boolean;
    /** 是否已删除 */
    deleted?: boolean;
    /** 组主键列表 */
    groupIds?: string[];
    /** 用户配置 */
    profile: {
        /** 用户壁纸 */
        wallpaper?: string;
    };
}

/**
 * 账户分页查询
 *
 * 与后端 AccountPageQuery 保持一致
 */
export interface IdentityAccountPageQuery extends PageQuery {
    /** 主键 */
    id?: string;
    /** 用户名 */
    username?: string;
    /** 邮箱 */
    email?: string;
    /** 手机号 */
    mobile?: string;
    /** 姓名 */
    name?: string;
}

export const IdentityAccountPermissions = {
    VIEW: 'identity:account:view',
    ADD: 'identity:account:add',
    EDIT: 'identity:account:edit',
    DELETE: 'identity:account:delete',
    ENABLE: 'identity:account:enable',
    DISABLE: 'identity:account:disable',
} as const;

/**
 * Identity Account API 客户端
 */
export class IdentityAccountApi {
    constructor(client?: AxiosInstance) {
        this.client = client ?? getClient();
    }

    private client: AxiosInstance;

    /**
     * 按条件分页查询数据列表
     */
    async page(query: IdentityAccountPageQuery): Promise<Page<IdentityAccount>> {
        const response = await this.client.get('/dashboard/api/identity/accounts/page', {params: query});
        return response.data;
    }

    /**
     * 根据主键查询数据详情
     */
    async details(id: string): Promise<IdentityAccount> {
        const response = await this.client.get('/dashboard/api/identity/accounts/details', {params: {id}});
        return response.data;
    }

    /**
     * 新增数据
     */
    async add(params: IdentityAccountParams): Promise<IdentityAccount> {
        const response = await this.client.post('/dashboard/api/identity/accounts', params);
        return response.data;
    }

    /**
     * 更新数据
     */
    async update(params: IdentityAccountParams): Promise<IdentityAccount> {
        const response = await this.client.put('/dashboard/api/identity/accounts', params);
        return response.data;
    }

    /**
     * 启用数据
     */
    async enable(id: string): Promise<IdentityAccount> {
        const response = await this.client.put('/dashboard/api/identity/accounts/enable', {params: {id}});
        return response.data;
    }

    /**
     * 禁用数据
     */
    async disable(id: string): Promise<IdentityAccount> {
        const response = await this.client.put('/dashboard/api/identity/accounts/disable', {params: {id}});
        return response.data;
    }

    /**
     * 删除数据
     */
    async delete(ids: string[]): Promise<number> {
        const response = await this.client.delete('/dashboard/api/identity/accounts', {params: {ids}});
        return response.data;
    }
}

// ============ Group API ============

/**
 * 组类型枚举
 *
 * @see central.data.identity.option.IdentityGroupType
 */
export type IdentityGroupType = 'area' | 'unit' | 'department';

/**
 * 组参数
 *
 * 与后端 IdentityGroupParams 保持一致
 */
export interface IdentityGroupParams {
    /** 主键 */
    id?: string;
    /** 父组主键 */
    parentId?: string;
    /** 名称 */
    name: string;
    /** 标识 */
    code: string;
    /** 类型 */
    type: IdentityGroupType;
    /** 排序号 */
    order: number;
}

/**
 * 组分页查询
 *
 * 与后端 StrategyPageQuery.GroupPageQuery 保持一致
 */
export interface IdentityGroupPageQuery extends PageQuery {
    /** 主键 */
    id?: string;
    /** 父组主键 */
    parentId?: string;
    /** 标识 */
    code?: string;
    /** 名称 */
    name?: string;
    /** 类型 */
    type?: IdentityGroupType;
}

export const IdentityGroupPermissions = {
    VIEW: 'identity:group:view',
    ADD: 'identity:group:add',
    EDIT: 'identity:group:edit',
    DELETE: 'identity:group:delete',
    ENABLE: 'identity:group:enable',
    DISABLE: 'identity:group:disable',
} as const;

/**
 * Identity Group API 客户端
 */
export class IdentityGroupApi {
    constructor(client?: AxiosInstance) {
        this.client = client ?? getClient();
    }

    private client: AxiosInstance;

    /**
     * 按条件分页查询数据列表
     */
    async page(query: IdentityGroupPageQuery): Promise<Page<IdentityGroup>> {
        const response = await this.client.get('/dashboard/api/identity/groups/page', {params: query});
        return response.data;
    }

    /**
     * 根据主键查询数据详情
     */
    async details(id: string): Promise<IdentityGroup> {
        const response = await this.client.get('/dashboard/api/identity/groups/details', {params: {id}});
        return response.data;
    }

    /**
     * 新增数据
     */
    async add(params: IdentityGroupParams): Promise<IdentityGroup> {
        const response = await this.client.post('/dashboard/api/identity/groups', params);
        return response.data;
    }

    /**
     * 更新数据
     */
    async update(params: IdentityGroupParams): Promise<IdentityGroup> {
        const response = await this.client.put('/dashboard/api/identity/groups', params);
        return response.data;
    }

    /**
     * 启用数据
     */
    async enable(id: string): Promise<IdentityGroup> {
        const response = await this.client.put('/dashboard/api/identity/groups/enable', {params: {id}});
        return response.data;
    }

    /**
     * 禁用数据
     */
    async disable(id: string): Promise<IdentityGroup> {
        const response = await this.client.put('/dashboard/api/identity/groups/disable', {params: {id}});
        return response.data;
    }

    /**
     * 删除数据
     */
    async delete(ids: string[]): Promise<number> {
        const response = await this.client.delete('/dashboard/api/identity/groups', {params: {ids}});
        return response.data;
    }
}

// ============ Strategy API ============

/**
 * 策略参数
 *
 * 与后端 IdentityStrategyParams 保持一致
 */
export interface IdentityStrategyParams {
    /** 主键 */
    id?: string;
    /** 名称 */
    name: string;
    /** 标识 */
    code: string;
    /** 类型 */
    type: string;
    /** 是否启用 */
    enabled: boolean;
    /** 备注 */
    remark?: string;
    /** 初始化参数 */
    params: string;
}

/**
 * 策略分页查询
 *
 * 与后端 StrategyPageQuery 保持一致
 */
export interface IdentityStrategyPageQuery extends PageQuery {
    /** 主键 */
    id?: string;
    /** 名称 */
    name?: string;
    /** 标识 */
    code?: string;
    /** 类型 */
    type?: string;
}

export const IdentityStrategyPermissions = {
    VIEW: 'identity:strategy:view',
    ADD: 'identity:strategy:add',
    EDIT: 'identity:strategy:edit',
    DELETE: 'identity:strategy:delete',
} as const;

/**
 * Identity Strategy API 客户端
 */
export class IdentityStrategyApi {
    constructor(client?: AxiosInstance) {
        this.client = client ?? getClient();
    }

    private client: AxiosInstance;

    /**
     * 按条件分页查询数据列表
     */
    async page(query: IdentityStrategyPageQuery): Promise<Page<IdentityStrategy>> {
        const response = await this.client.get('/dashboard/api/identity/strategies/page', {params: query});
        return response.data;
    }

    /**
     * 根据主键查询数据详情
     */
    async details(id: string): Promise<IdentityStrategy> {
        const response = await this.client.get('/dashboard/api/identity/strategies/details', {params: {id}});
        return response.data;
    }

    /**
     * 新增数据
     */
    async add(params: IdentityStrategyParams): Promise<IdentityStrategy> {
        const response = await this.client.post('/dashboard/api/identity/strategies', params);
        return response.data;
    }

    /**
     * 更新数据
     */
    async update(params: IdentityStrategyParams): Promise<IdentityStrategy> {
        const response = await this.client.put('/dashboard/api/identity/strategies', params);
        return response.data;
    }

    /**
     * 删除数据
     */
    async delete(ids: string[]): Promise<number> {
        const response = await this.client.delete('/dashboard/api/identity/strategies', {params: {ids}});
        return response.data;
    }
}

const identityAccountApi = new IdentityAccountApi();
const identityGroupApi = new IdentityGroupApi();
const identityStrategyApi = new IdentityStrategyApi();
export {identityAccountApi, identityGroupApi, identityStrategyApi};
export default {
    identityAccountApi,
    identityGroupApi,
    identityStrategyApi,
};
