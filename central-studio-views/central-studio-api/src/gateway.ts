/**
 * Gateway API
 *
 * 网关过滤器管理
 *
 * @author Alan Yeh
 */

import {AxiosInstance} from 'axios';
import {GatewayFilter, Page, PageQuery} from './types';
import {getClient} from './client';

/**
 * 网关过滤器参数
 */
export interface GatewayFilterParams {
    /** 主键 */
    id?: string;
    /** 类型 */
    type: string;
    /** 匹配路径 */
    path: string;
    /** 排序号 */
    order?: number;
    /** 是否启用 */
    enabled: boolean;
    /** 备注 */
    remark?: string;
    /** 初始化参数 */
    params: string;
    /** 断言 */
    predicates?: GatewayPredicateInput[];
}

/**
 * 网关断言输入
 */
export interface GatewayPredicateInput {
    /** 类型 */
    type: string;
    /** 参数 */
    params: string;
}

/**
 * 网关过滤器分页查询
 */
export interface GatewayFilterPageQuery extends PageQuery {
    /** 主键 */
    id?: string;
    /** 名称 */
    name?: string;
    /** 过滤器类名 */
    filterClass?: string;
    /** 是否启用 */
    enabled?: boolean;
}

export const GatewayFilterPermissions = {
    VIEW: 'gateway:filter:view',
    ADD: 'gateway:filter:add',
    EDIT: 'gateway:filter:edit',
    DELETE: 'gateway:filter:delete',
    ENABLE: 'gateway:filter:enable',
    DISABLE: 'gateway:filter:disable',
} as const;

/**
 * Gateway API 客户端
 */
export class GatewayApi {
    constructor(client?: AxiosInstance) {
        this.client = client ?? getClient();
    }

    private client: AxiosInstance;

    /**
     * 按条件分页查询列表
     */
    async page(query: GatewayFilterPageQuery): Promise<Page<GatewayFilter>> {
        const response = await this.client.get('/dashboard/api/gateway/filters/page', {params: query});
        return response.data;
    }

    /**
     * 根据主键查询详情
     */
    async details(id: string): Promise<GatewayFilter> {
        const response = await this.client.get('/dashboard/api/gateway/filters/details', {params: {id}});
        return response.data;
    }

    /**
     * 新增数据
     */
    async add(params: GatewayFilterParams): Promise<GatewayFilter> {
        const response = await this.client.post('/dashboard/api/gateway/filters', params);
        return response.data;
    }

    /**
     * 更新数据
     */
    async update(params: GatewayFilterParams): Promise<GatewayFilter> {
        const response = await this.client.put('/dashboard/api/gateway/filters', params);
        return response.data;
    }

    /**
     * 启用数据
     */
    async enable(id: string): Promise<GatewayFilter> {
        const response = await this.client.put('/dashboard/api/gateway/filters/enable', {id});
        return response.data;
    }

    /**
     * 禁用数据
     */
    async disable(id: string): Promise<GatewayFilter> {
        const response = await this.client.put('/dashboard/api/gateway/filters/disable', {id});
        return response.data;
    }

    /**
     * 删除数据
     */
    async delete(ids: string[]): Promise<number> {
        const response = await this.client.delete('/dashboard/api/gateway/filters', {params: {ids}});
        return response.data;
    }
}

const gatewayApi = new GatewayApi();
export default gatewayApi;
