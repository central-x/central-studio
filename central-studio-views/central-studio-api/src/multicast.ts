/**
 * Multicast API
 *
 * 广播管理
 *
 * @author Alan Yeh
 */

import {AxiosInstance} from 'axios';
import {MulticastBroadcaster, MulticastMessage, Page, PageQuery} from './types';
import {getClient} from './client';

/**
 * 广播器参数
 */
export interface MulticastBroadcasterParams {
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
    /** 是否启用 */
    enabled: boolean;
    /** 备注 */
    remark?: string;
    /** 初始化参数 */
    params: string;
}

/**
 * 广播器分页查询
 */
export interface MulticastBroadcasterPageQuery extends PageQuery {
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
 * 广播消息分页查询
 */
export interface MulticastMessagePageQuery extends PageQuery {
    /** 广播器主键 */
    broadcasterId?: string;
    /** 发送人 */
    sender?: string;
    /** 开始时间 */
    startTime?: string;
    /** 结束时间 */
    endTime?: string;
}

export const MulticastBroadcasterPermissions = {
    VIEW: 'multicast:broadcaster:view',
    ADD: 'multicast:broadcaster:add',
    EDIT: 'multicast:broadcaster:edit',
    DELETE: 'multicast:broadcaster:delete',
    ENABLE: 'multicast:broadcaster:enable',
    DISABLE: 'multicast:broadcaster:disable',
    MESSAGE_VIEW: 'multicast:broadcaster:message:view',
    MESSAGE_DELETE: 'multicast:broadcaster:message:delete',
} as const;

/**
 * Multicast API 客户端
 */
export class MulticastApi {
    constructor(client?: AxiosInstance) {
        this.client = client ?? getClient();
    }

    private client: AxiosInstance;

    /**
     * 按条件分页查询列表
     */
    async page(query: MulticastBroadcasterPageQuery): Promise<Page<MulticastBroadcaster>> {
        const response = await this.client.get('/dashboard/api/multicast/broadcasters/page', {params: query});
        return response.data;
    }

    /**
     * 根据主键查询详情
     */
    async details(id: string): Promise<MulticastBroadcaster> {
        const response = await this.client.get('/dashboard/api/multicast/broadcasters/details', {params: {id}});
        return response.data;
    }

    /**
     * 新增数据
     */
    async add(params: MulticastBroadcasterParams): Promise<MulticastBroadcaster> {
        const response = await this.client.post('/dashboard/api/multicast/broadcasters', params);
        return response.data;
    }

    /**
     * 更新数据
     */
    async update(params: MulticastBroadcasterParams): Promise<MulticastBroadcaster> {
        const response = await this.client.put('/dashboard/api/multicast/broadcasters', params);
        return response.data;
    }

    /**
     * 启用数据
     */
    async enable(id: string): Promise<MulticastBroadcaster> {
        const response = await this.client.put('/dashboard/api/multicast/broadcasters/enable', {id});
        return response.data;
    }

    /**
     * 禁用数据
     */
    async disable(id: string): Promise<MulticastBroadcaster> {
        const response = await this.client.put('/dashboard/api/multicast/broadcasters/disable', {id});
        return response.data;
    }

    /**
     * 删除数据
     */
    async delete(ids: string[]): Promise<number> {
        const response = await this.client.delete('/dashboard/api/multicast/broadcasters', {params: {ids}});
        return response.data;
    }

    /**
     * 按条件分页查询消息列表
     */
    async pageMessages(query: MulticastMessagePageQuery): Promise<Page<MulticastMessage>> {
        const response = await this.client.get('/dashboard/api/multicast/broadcasters/messages/page', {params: query});
        return response.data;
    }

    /**
     * 删除消息
     */
    async deleteMessages(ids: string[]): Promise<number> {
        const response = await this.client.delete('/dashboard/api/multicast/broadcasters/messages', {params: {ids}});
        return response.data;
    }
}

const multicastApi = new MulticastApi();
export default multicastApi;
