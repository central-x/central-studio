/**
 * Storage API 集成测试
 *
 * 使用实际后端接口进行测试
 * 测试逻辑: 新增 → 查询 → 修改 → 查询验证修改 → 删除 → 验证删除成功
 *
 * @author Alan Yeh
 */

import {describe, it, expect, beforeAll} from 'vitest';
import {createTestClient} from './helpers/test-client';
import {StorageApi, ApplicationApi} from '../src';
import {AxiosInstance} from 'axios';

/**
 * 获取测试用的应用ID
 */
async function getTestApplicationId(applicationApi: ApplicationApi): Promise<string | undefined> {
    const response = await applicationApi.page({pageIndex: 1, pageSize: 1});
    return response.data.length > 0 ? response.data[0].id : undefined;
}

describe('StorageApi', () => {
    let client: AxiosInstance;
    let applicationId: string | undefined;

    beforeAll(async () => {
        client = await createTestClient();
        const applicationApi = new ApplicationApi(client);
        applicationId = await getTestApplicationId(applicationApi);
    });

    /**
     * 测试存储桶完整 CRUD 流程（新增 → 详情查询 → 分页查询 → 删除 → 验证删除）
     */
    it('case0: 新增存储桶后查询并删除', async () => {
        if (!applicationId) {
            console.log('无可用应用，跳过存储桶测试');
            return;
        }

        const storageApi = new StorageApi(client);
        const testCode = `test${Date.now()}`;

        // 新增
        const added = await storageApi.addBucket({
            applicationId,
            name: '测试存储桶',
            code: testCode,
            type: 'local',
            enabled: true,
            remark: '测试用存储桶',
            params: JSON.stringify({
                location: './data'
            }),
        });
        expect(added.id).toBeDefined();
        expect(added.code).toBe(testCode);
        expect(added.enabled).toBe(true);

        // 详情查询
        const details = await storageApi.bucketDetails(added.id!);
        expect(details.id).toBe(added.id);
        expect(details.code).toBe(testCode);

        // 分页查询
        const pageResult = await storageApi.pageBuckets({
            pageIndex: 1,
            pageSize: 20,
        });
        expect(pageResult.data.some(bucket => bucket.id === added.id)).toBe(true);

        // 删除
        const deletedCount = await storageApi.deleteBuckets([added.id!]);
        expect(deletedCount).toBe(1);

        // 验证删除成功
        const pageAfterDelete = await storageApi.pageBuckets({
            pageIndex: 1,
            pageSize: 20,
        });
        expect(pageAfterDelete.data.some(bucket => bucket.id === added.id)).toBe(false);
    });

    /**
     * 测试存储桶修改流程（新增 → 修改 enabled → 详情查询验证修改 → 删除）
     * 与 Dashboard 测试保持一致
     */
    it('case1: 新增存储桶后修改enabled并验证', async () => {
        if (!applicationId) {
            console.log('无可用应用，跳过存储桶测试');
            return;
        }

        const storageApi = new StorageApi(client);
        const testCode = `test${Date.now()}`;

        // 新增
        const added = await storageApi.addBucket({
            applicationId,
            name: '测试存储桶',
            code: testCode,
            type: 'local',
            enabled: true,
            remark: '测试用存储桶',
            params: JSON.stringify({
                location: './data'
            }),
        });
        expect(added.id).toBeDefined();
        expect(added.enabled).toBe(true);

        // 修改（修改了 enabled 属性）
        const updated = await storageApi.updateBucket({
            id: added.id,
            applicationId,
            name: '测试存储桶',
            code: testCode,
            type: 'local',
            enabled: false,
            remark: '测试用存储桶',
            params: JSON.stringify({
                location: './data'
            }),
        });
        expect(updated.id).toBe(added.id);
        expect(updated.enabled).toBe(false);

        // 详情查询验证修改
        const details = await storageApi.bucketDetails(added.id!);
        expect(details.id).toBe(added.id);
        expect(details.enabled).toBe(false);

        // 清理
        await storageApi.deleteBuckets([added.id!]);
    });

    /**
     * 测试存储桶启用/禁用功能（新增 → 禁用 → 详情验证 → 启用 → 详情验证 → 删除）
     */
    it('case2: 测试存储桶启用禁用功能', async () => {
        if (!applicationId) {
            console.log('无可用应用，跳过存储桶测试');
            return;
        }

        const storageApi = new StorageApi(client);
        const testCode = `test${Date.now()}`;

        // 新增（默认启用）
        const added = await storageApi.addBucket({
            applicationId,
            name: '状态切换测试',
            code: testCode,
            type: 'local',
            enabled: true,
            remark: '测试用存储桶',
            params: JSON.stringify({
                location: './data'
            }),
        });
        expect(added.enabled).toBe(true);

        // 禁用
        const disabled = await storageApi.disableBucket(added.id!);
        expect(disabled.enabled).toBe(false);

        // 详情验证禁用状态
        const detailsAfterDisable = await storageApi.bucketDetails(added.id!);
        expect(detailsAfterDisable.enabled).toBe(false);

        // 启用
        const enabled = await storageApi.enableBucket(added.id!);
        expect(enabled.enabled).toBe(true);

        // 详情验证启用状态
        const detailsAfterEnable = await storageApi.bucketDetails(added.id!);
        expect(detailsAfterEnable.enabled).toBe(true);

        // 清理
        await storageApi.deleteBuckets([added.id!]);
    });
});
