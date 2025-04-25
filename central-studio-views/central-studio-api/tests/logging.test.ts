/**
 * Logging API 集成测试
 *
 * 使用实际后端接口进行测试
 * 测试逻辑: 新增 → 查询 → 修改 → 查询验证修改 → 删除 → 验证删除成功
 *
 * @author Alan Yeh
 */

import {describe, it, expect, beforeAll} from 'vitest';
import {createTestClient} from './helpers/test-client';
import {LogCollectorApi, LogFilterApi, LogStorageApi} from '../src/logging';
import {AxiosInstance} from 'axios';

describe('LogCollectorApi', () => {
    let client: AxiosInstance;

    beforeAll(async () => {
        client = await createTestClient();
    });

    /**
     * 测试采集器完整 CRUD 流程（新增 → 详情查询 → 分页查询 → 删除 → 验证删除）
     * 与后端 TestCollectorController#case0 保持一致
     */
    it('case0: 新增采集器后查询并删除', async () => {
        const collectorApi = new LogCollectorApi(client);
        const testCode = `test${Date.now()}`;

        // 新增
        const added = await collectorApi.add({
            name: '测试 Http 采集器',
            code: testCode,
            type: 'http',
            enabled: true,
            remark: '测试用日志采集器',
            params: JSON.stringify({
                path: './logs'
            }),
        });
        expect(added.id).toBeDefined();
        expect(added.code).toBe(testCode);
        expect(added.type).toBe('http');
        expect(added.enabled).toBe(true);

        // 详情查询
        const details = await collectorApi.details(added.id!);
        expect(details.id).toBe(added.id);
        expect(details.code).toBe(testCode);

        // 分页查询
        const pageResult = await collectorApi.page({
            pageIndex: 1,
            pageSize: 20,
        });
        expect(pageResult.pager.itemCount).toBeGreaterThanOrEqual(1);
        expect(pageResult.data.some(collector => collector.id === added.id)).toBe(true);

        // 删除
        const deletedCount = await collectorApi.delete([added.id!]);
        expect(deletedCount).toBe(1);

        // 验证删除成功
        const pageAfterDelete = await collectorApi.page({
            pageIndex: 1,
            pageSize: 20,
        });
        expect(pageAfterDelete.data.some(collector => collector.id === added.id)).toBe(false);
    });

    /**
     * 测试采集器修改流程（新增 → 修改 enabled → 详情查询验证修改 → 删除）
     * 与后端 TestCollectorController#case1 保持一致
     */
    it('case1: 新增采集器后修改enabled并验证', async () => {
        const collectorApi = new LogCollectorApi(client);
        const testCode = `test${Date.now()}`;

        // 新增
        const added = await collectorApi.add({
            name: '测试 Http 采集器',
            code: testCode,
            type: 'http',
            enabled: true,
            remark: '测试用日志采集器',
            params: JSON.stringify({
                path: './logs'
            }),
        });
        expect(added.id).toBeDefined();
        expect(added.enabled).toBe(true);

        // 修改（修改了 enabled 属性，与后端 case1 一致）
        const updated = await collectorApi.update({
            id: added.id,
            name: '测试 Http 采集器',
            code: testCode,
            type: 'http',
            enabled: false,
            remark: '测试用日志采集器',
            params: JSON.stringify({
                path: './logs'
            }),
        });
        expect(updated.id).toBe(added.id);
        expect(updated.enabled).toBe(false);

        // 详情查询验证修改
        const details = await collectorApi.details(added.id!);
        expect(details.id).toBe(added.id);
        expect(details.enabled).toBe(false);

        // 清理
        await collectorApi.delete([added.id!]);
    });
});

describe('LogFilterApi', () => {
    let client: AxiosInstance;

    beforeAll(async () => {
        client = await createTestClient();
    });

    /**
     * 测试过滤器完整 CRUD 流程（新增 → 详情查询 → 分页查询 → 删除 → 验证删除）
     */
    it('case0: 新增过滤器后查询并删除', async () => {
        const filterApi = new LogFilterApi(client);
        const collectorApi = new LogCollectorApi(client);
        const storageApi = new LogStorageApi(client);
        const testCode = `test${Date.now()}`;

        // 先创建采集器和存储器（过滤器需要关联它们）
        const testCollector = await collectorApi.add({
            name: '测试采集器',
            code: `collector${Date.now()}`,
            type: 'file',
            enabled: true,
            params: JSON.stringify({path: './logs'}),
        });

        const testStorage = await storageApi.add({
            name: '测试存储器',
            code: `storage${Date.now()}`,
            type: 'file',
            enabled: true,
            params: JSON.stringify({path: './logs'}),
        });

        // 新增过滤器
        const added = await filterApi.add({
            name: '测试过滤器',
            code: testCode,
            collectorIds: [testCollector.id!],
            storageIds: [testStorage.id!],
            enabled: true,
        });
        expect(added.id).toBeDefined();
        expect(added.code).toBe(testCode);
        expect(added.enabled).toBe(true);

        // 详情查询
        const details = await filterApi.details(added.id!);
        expect(details.id).toBe(added.id);
        expect(details.code).toBe(testCode);

        // 分页查询
        const pageResult = await filterApi.page({
            pageIndex: 1,
            pageSize: 20,
        });
        expect(pageResult.pager.itemCount).toBeGreaterThanOrEqual(1);
        expect(pageResult.data.some(filter => filter.id === added.id)).toBe(true);

        // 删除
        const deletedCount = await filterApi.delete([added.id!]);
        expect(deletedCount).toBe(1);

        // 验证删除成功
        const pageAfterDelete = await filterApi.page({
            pageIndex: 1,
            pageSize: 20,
        });
        expect(pageAfterDelete.data.some(filter => filter.id === added.id)).toBe(false);

        // 清理采集器和存储器
        await collectorApi.delete([testCollector.id!]);
        await storageApi.delete([testStorage.id!]);
    });
});

describe('LogStorageApi', () => {
    let client: AxiosInstance;

    beforeAll(async () => {
        client = await createTestClient();
    });

    /**
     * 测试存储器完整 CRUD 流程（新增 → 详情查询 → 分页查询 → 删除 → 验证删除）
     * 与后端 TestStorageController#case0 保持一致
     */
    it('case0: 新增存储器后查询并删除', async () => {
        const storageApi = new LogStorageApi(client);
        const testCode = `test${Date.now()}`;

        // 新增
        const added = await storageApi.add({
            name: '测试本地存储器',
            code: testCode,
            type: 'file',
            enabled: true,
            remark: '测试用日志存储器',
            params: JSON.stringify({
                path: './logs',
                rollingPolicy: 'daily',
                compressPolicy: 'gzip',
                maxSize: 1024,
                maxHistory: 7
            }),
        });
        expect(added.id).toBeDefined();
        expect(added.code).toBe(testCode);
        expect(added.type).toBe('file');
        expect(added.enabled).toBe(true);

        // 详情查询
        const details = await storageApi.details(added.id!);
        expect(details.id).toBe(added.id);
        expect(details.code).toBe(testCode);

        // 分页查询
        const pageResult = await storageApi.page({
            pageIndex: 1,
            pageSize: 20,
        });
        expect(pageResult.pager.itemCount).toBeGreaterThanOrEqual(1);
        expect(pageResult.data.some(storage => storage.id === added.id)).toBe(true);

        // 删除
        const deletedCount = await storageApi.delete([added.id!]);
        expect(deletedCount).toBe(1);

        // 验证删除成功
        const pageAfterDelete = await storageApi.page({
            pageIndex: 1,
            pageSize: 20,
        });
        expect(pageAfterDelete.data.some(storage => storage.id === added.id)).toBe(false);
    });

    /**
     * 测试存储器修改流程（新增 → 修改 enabled → 详情查询验证修改 → 删除）
     * 与后端 TestStorageController#case1 保持一致
     */
    it('case1: 新增存储器后修改enabled并验证', async () => {
        const storageApi = new LogStorageApi(client);
        const testCode = `test${Date.now()}`;

        // 新增
        const added = await storageApi.add({
            name: '测试本地存储器',
            code: testCode,
            type: 'file',
            enabled: true,
            remark: '测试用日志存储器',
            params: JSON.stringify({
                path: './logs',
                rollingPolicy: 'daily',
                compressPolicy: 'gzip',
                maxSize: 1024,
                maxHistory: 7
            }),
        });
        expect(added.id).toBeDefined();
        expect(added.enabled).toBe(true);

        // 修改（修改了 enabled 属性，与后端 case1 一致）
        const updated = await storageApi.update({
            id: added.id,
            name: '测试本地存储器',
            code: testCode,
            type: 'file',
            enabled: false,
            remark: '测试用日志存储器',
            params: JSON.stringify({
                path: './logs',
                rollingPolicy: 'daily',
                compressPolicy: 'gzip',
                maxSize: 1024,
                maxHistory: 7
            }),
        });
        expect(updated.id).toBe(added.id);
        expect(updated.enabled).toBe(false);

        // 详情查询验证修改
        const details = await storageApi.details(added.id!);
        expect(details.id).toBe(added.id);
        expect(details.enabled).toBe(false);

        // 清理
        await storageApi.delete([added.id!]);
    });

    /**
     * 测试存储器启用/禁用功能（新增 → 禁用 → 详情验证 → 启用 → 详情验证 → 删除）
     */
    it('case2: 测试存储器启用禁用功能', async () => {
        const storageApi = new LogStorageApi(client);
        const testCode = `test${Date.now()}`;

        // 新增（默认启用）
        const added = await storageApi.add({
            name: '状态切换测试',
            code: testCode,
            type: 'file',
            enabled: true,
            remark: '测试用日志存储器',
            params: JSON.stringify({
                path: './logs'
            }),
        });
        expect(added.enabled).toBe(true);

        // 禁用
        const disabled = await storageApi.disable(added.id!);
        expect(disabled.enabled).toBe(false);

        // 详情验证禁用状态
        const detailsAfterDisable = await storageApi.details(added.id!);
        expect(detailsAfterDisable.enabled).toBe(false);

        // 启用
        const enabled = await storageApi.enable(added.id!);
        expect(enabled.enabled).toBe(true);

        // 详情验证启用状态
        const detailsAfterEnable = await storageApi.details(added.id!);
        expect(detailsAfterEnable.enabled).toBe(true);

        // 清理
        await storageApi.delete([added.id!]);
    });
});
