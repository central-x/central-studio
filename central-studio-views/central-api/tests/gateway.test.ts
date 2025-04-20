/**
 * Gateway API 集成测试
 *
 * 使用实际后端接口进行测试
 * 测试逻辑: 新增 → 查询 → 修改 → 查询验证修改 → 删除 → 验证删除成功
 *
 * @author Alan Yeh
 */

import {describe, it, expect, beforeAll} from 'vitest';
import {createTestClient} from './helpers/test-client';
import {GatewayApi} from '../src/gateway';
import {AxiosInstance} from 'axios';

describe('GatewayApi', () => {
    let client: AxiosInstance;

    beforeAll(async () => {
        client = await createTestClient();
    });

    /**
     * 测试过滤器完整 CRUD 流程（新增 → 详情查询 → 分页查询 → 删除 → 验证删除）
     */
    it('case0: 新增过滤器后查询并删除', async () => {
        const gatewayApi = new GatewayApi(client);
        const testPath = `/test-${Date.now()}`;

        // 新增
        const added = await gatewayApi.add({
            type: 'set_request_header',
            path: testPath,
            order: 1000,
            enabled: true,
            remark: '测试用策略',
            params: JSON.stringify({
                name: 'X-Forward-Test',
                value: 'test'
            }),
        });
        expect(added.id).toBeDefined();
        expect(added.type).toBe('set_request_header');
        expect(added.path).toBe(testPath);
        expect(added.enabled).toBe(true);

        // 详情查询
        const details = await gatewayApi.details(added.id!);
        expect(details.id).toBe(added.id);
        expect(details.path).toBe(testPath);

        // 分页查询
        const pageResult = await gatewayApi.page({
            pageIndex: 1,
            pageSize: 20,
        });
        expect(pageResult.data.some(filter => filter.id === added.id)).toBe(true);

        // 删除
        const deletedCount = await gatewayApi.delete([added.id!]);
        expect(deletedCount).toBe(1);

        // 验证删除成功
        const pageAfterDelete = await gatewayApi.page({
            pageIndex: 1,
            pageSize: 20,
        });
        expect(pageAfterDelete.data.some(filter => filter.id === added.id)).toBe(false);
    });

    /**
     * 测试过滤器修改流程（新增 → 修改 enabled → 详情查询验证修改 → 删除）
     * 与后端 TestFilterController#case1 保持一致
     */
    it('case1: 新增过滤器后修改enabled并验证', async () => {
        const gatewayApi = new GatewayApi(client);
        const testPath = `/test-${Date.now()}`;

        // 新增
        const added = await gatewayApi.add({
            type: 'set_request_header',
            path: testPath,
            order: 1000,
            enabled: true,
            remark: '测试用策略',
            params: JSON.stringify({
                name: 'X-Forward-Test',
                value: 'test'
            }),
        });
        expect(added.id).toBeDefined();
        expect(added.enabled).toBe(true);

        // 修改（修改了 enabled 属性，与后端 case1 一致）
        const updated = await gatewayApi.update({
            id: added.id,
            type: 'set_request_header',
            path: testPath,
            order: 1000,
            enabled: false,
            remark: '测试用策略',
            params: JSON.stringify({
                name: 'X-Forward-Test',
                value: 'test'
            }),
        });
        expect(updated.id).toBe(added.id);
        expect(updated.enabled).toBe(false);

        // 详情查询验证修改
        const details = await gatewayApi.details(added.id!);
        expect(details.id).toBe(added.id);
        expect(details.enabled).toBe(false);

        // 清理
        await gatewayApi.delete([added.id!]);
    });

    /**
     * 测试过滤器启用/禁用功能（新增 → 禁用 → 详情验证 → 启用 → 详情验证 → 删除）
     */
    it('case2: 测试过滤器启用禁用功能', async () => {
        const gatewayApi = new GatewayApi(client);
        const testPath = `/test-toggle-${Date.now()}`;

        // 新增（默认启用）
        const added = await gatewayApi.add({
            type: 'set_request_header',
            path: testPath,
            order: 1000,
            enabled: true,
            remark: '测试用策略',
            params: JSON.stringify({
                name: 'X-Forward-Test',
                value: 'test'
            }),
        });
        expect(added.enabled).toBe(true);

        // 禁用
        const disabled = await gatewayApi.disable(added.id!);
        expect(disabled.enabled).toBe(false);

        // 详情验证禁用状态
        const detailsAfterDisable = await gatewayApi.details(added.id!);
        expect(detailsAfterDisable.enabled).toBe(false);

        // 启用
        const enabled = await gatewayApi.enable(added.id!);
        expect(enabled.enabled).toBe(true);

        // 详情验证启用状态
        const detailsAfterEnable = await gatewayApi.details(added.id!);
        expect(detailsAfterEnable.enabled).toBe(true);

        // 清理
        await gatewayApi.delete([added.id!]);
    });
});
