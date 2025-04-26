/**
 * Storage API
 *
 * 存储桶管理
 *
 * @author Alan Yeh
 */

import {AxiosInstance} from 'axios';
import {Page, PageQuery, StorageBucket, StorageObject} from './types';
import {getClient} from './client';

/**
 * 存储桶参数
 */
export interface StorageBucketParams {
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
    /** 初始化参数 */
    params: string;
}

/**
 * 存储桶分页查询
 */
export interface StorageBucketPageQuery extends PageQuery {
    /** 主键 */
    id?: string;
    /** 名称 */
    name?: string;
    /** 标识 */
    code?: string;
}

/**
 * 存储对象参数
 */
export interface StorageObjectParams {
    /** 主键 */
    id: string;
    /** 存储桶主键 */
    bucketId: string;
    /** 文件名 */
    name?: string;
    /** 确认状态 */
    confirmed?: boolean;
}

/**
 * 存储对象分页查询
 */
export interface StorageObjectPageQuery extends PageQuery {
    /** 主键 */
    id?: string;
    /** 文件名 */
    name?: string;
    /** 存储桶主键 */
    bucketId?: string;
    /** 路径 */
    path?: string;
}

export const StoragePermissions = {
    VIEW: 'storage:bucket:view',
    ADD: 'storage:bucket:add',
    EDIT: 'storage:bucket:edit',
    DELETE: 'storage:bucket:delete',
    ENABLE: 'storage:bucket:enable',
    DISABLE: 'storage:bucket:disable',
} as const;

/**
 * Storage API 客户端
 */
export class StorageApi {
    constructor(client?: AxiosInstance) {
        this.client = client ?? getClient();
    }

    private client: AxiosInstance;

    /**
     * 按条件分页查询存储桶列表
     */
    async pageBuckets(query: StorageBucketPageQuery): Promise<Page<StorageBucket>> {
        const response = await this.client.get('/dashboard/api/storage/buckets/page', {params: query});
        return response.data;
    }

    /**
     * 根据主键查询存储桶详情
     */
    async bucketDetails(id: string): Promise<StorageBucket> {
        const response = await this.client.get('/dashboard/api/storage/buckets/details', {params: {id}});
        return response.data;
    }

    /**
     * 新增存储桶
     */
    async addBucket(params: StorageBucketParams): Promise<StorageBucket> {
        const response = await this.client.post('/dashboard/api/storage/buckets', params);
        return response.data;
    }

    /**
     * 更新存储桶
     */
    async updateBucket(params: StorageBucketParams): Promise<StorageBucket> {
        const response = await this.client.put('/dashboard/api/storage/buckets', params);
        return response.data;
    }

    /**
     * 启用存储桶
     */
    async enableBucket(id: string): Promise<StorageBucket> {
        const response = await this.client.put('/dashboard/api/storage/buckets/enable', {id});
        return response.data;
    }

    /**
     * 禁用存储桶
     */
    async disableBucket(id: string): Promise<StorageBucket> {
        const response = await this.client.put('/dashboard/api/storage/buckets/disable', {id});
        return response.data;
    }

    /**
     * 删除存储桶
     */
    async deleteBuckets(ids: string[]): Promise<number> {
        const response = await this.client.delete('/dashboard/api/storage/buckets', {params: {ids}});
        return response.data;
    }

    /**
     * 按条件分页查询存储对象列表
     */
    async pageObjects(query: StorageObjectPageQuery): Promise<Page<StorageObject>> {
        const response = await this.client.get('/dashboard/api/storage/buckets/objects/page', {params: query});
        return response.data;
    }

    /**
     * 修改存储对象
     */
    async updateObject(params: StorageObjectParams): Promise<StorageObject> {
        const response = await this.client.put('/dashboard/api/storage/buckets/objects', params);
        return response.data;
    }

    /**
     * 删除存储对象
     */
    async deleteObjects(ids: string[]): Promise<number> {
        const response = await this.client.delete('/dashboard/api/storage/buckets/objects', {params: {ids}});
        return response.data;
    }
}

const storageApi = new StorageApi();
export default storageApi;
