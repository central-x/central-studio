/**
 * Multicast API 集成测试
 *
 * 使用实际后端接口进行测试
 * 测试逻辑: 新增 → 查询 → 修改 → 查询验证修改 → 删除 → 验证删除成功
 *
 * @author Alan Yeh
 */

import {describe, it, expect, beforeAll} from 'vitest';
import {createTestClient} from './helpers/test-client';
import {MulticastApi, ApplicationApi} from '../src';
import {AxiosInstance} from 'axios';

/**
 * 获取测试用的应用ID
 */
async function getTestApplicationId(applicationApi: ApplicationApi): Promise<string | undefined> {
    const response = await applicationApi.page({pageIndex: 1, pageSize: 1});
    return response.data.length > 0 ? response.data[0].id : undefined;
}

describe('MulticastApi', () => {
    let client: AxiosInstance;
    let applicationId: string | undefined;

    beforeAll(async () => {
        client = await createTestClient();
        const applicationApi = new ApplicationApi(client);
        applicationId = await getTestApplicationId(applicationApi);
    });

    /**
     * 测试广播器完整 CRUD 流程（新增 → 详情查询 → 分页查询 → 删除 → 验证删除）
     */
    it('case0: 新增广播器后查询并删除', async () => {
        if (!applicationId) {
            console.log('无可用应用，跳过广播器测试');
            return;
        }

        const multicastApi = new MulticastApi(client);
        const testCode = `test-${Date.now()}`;

        // 新增
        const added = await multicastApi.add({
            applicationId,
            name: '测试邮件广播器',
            code: testCode,
            type: 'email_smtp',
            enabled: true,
            remark: '测试用广播器',
            params: JSON.stringify({
                host: 'smtp.exmail.qq.com',
                useSsl: 'enabled',
                port: 465,
                username: 'noreply@central-x.com',
                password: 'x.123456',
                name: 'CentralX Support'
            }),
        });
        expect(added.id).toBeDefined();
        expect(added.code).toBe(testCode);
        expect(added.enabled).toBe(true);

        // 详情查询
        const details = await multicastApi.details(added.id!);
        expect(details.id).toBe(added.id);
        expect(details.code).toBe(testCode);

        // 分页查询
        const pageResult = await multicastApi.page({
            pageIndex: 1,
            pageSize: 20,
        });
        expect(pageResult.pager.itemCount).toBeGreaterThanOrEqual(1);
        expect(pageResult.data.some(bc => bc.id === added.id)).toBe(true);

        // 删除
        const deletedCount = await multicastApi.delete([added.id!]);
        expect(deletedCount).toBe(1);

        // 验证删除成功
        const pageAfterDelete = await multicastApi.page({
            pageIndex: 1,
            pageSize: 20,
        });
        expect(pageAfterDelete.data.some(bc => bc.id === added.id)).toBe(false);
    });

    /**
     * 测试广播器修改流程（新增 → 修改 enabled → 详情查询验证修改 → 删除）
     * 与后端 TestBroadcasterController#case1 保持一致
     */
    it('case1: 新增广播器后修改enabled并验证', async () => {
        if (!applicationId) {
            console.log('无可用应用，跳过广播器测试');
            return;
        }

        const multicastApi = new MulticastApi(client);
        const testCode = `test-${Date.now()}`;

        // 新增
        const added = await multicastApi.add({
            applicationId,
            name: '测试邮件广播器',
            code: testCode,
            type: 'email_smtp',
            enabled: true,
            remark: '测试用广播器',
            params: JSON.stringify({
                host: 'smtp.exmail.qq.com',
                useSsl: 'enabled',
                port: 465,
                username: 'noreply@central-x.com',
                password: 'x.123456',
                name: 'CentralX Support'
            }),
        });
        expect(added.id).toBeDefined();
        expect(added.enabled).toBe(true);

        // 修改（修改了 enabled 属性，与后端 case1 一致）
        const updated = await multicastApi.update({
            id: added.id,
            applicationId,
            name: '测试邮件广播器',
            code: testCode,
            type: 'email_smtp',
            enabled: false,
            remark: '测试用广播器',
            params: JSON.stringify({
                host: 'smtp.exmail.qq.com',
                useSsl: 'enabled',
                port: 465,
                username: 'noreply@central-x.com',
                password: 'x.123456',
                name: 'CentralX Support'
            }),
        });
        expect(updated.id).toBe(added.id);
        expect(updated.enabled).toBe(false);

        // 详情查询验证修改
        const details = await multicastApi.details(added.id!);
        expect(details.id).toBe(added.id);
        expect(details.enabled).toBe(false);

        // 清理
        await multicastApi.delete([added.id!]);
    });

    /**
     * 测试广播器启用/禁用功能（新增 → 禁用 → 详情验证 → 启用 → 详情验证 → 删除）
     */
    it('case2: 测试广播器启用禁用功能', async () => {
        if (!applicationId) {
            console.log('无可用应用，跳过广播器测试');
            return;
        }

        const multicastApi = new MulticastApi(client);
        const testCode = `test-toggle-${Date.now()}`;

        // 新增（默认启用）
        const added = await multicastApi.add({
            applicationId,
            name: '状态切换测试',
            code: testCode,
            type: 'email_smtp',
            enabled: true,
            remark: '测试用广播器',
            params: JSON.stringify({
                host: 'smtp.exmail.qq.com',
                useSsl: 'enabled',
                port: 465,
                username: 'noreply@central-x.com',
                password: 'x.123456',
                name: 'CentralX Support'
            }),
        });
        expect(added.enabled).toBe(true);

        // 禁用
        const disabled = await multicastApi.disable(added.id!);
        expect(disabled.enabled).toBe(false);

        // 详情验证禁用状态
        const detailsAfterDisable = await multicastApi.details(added.id!);
        expect(detailsAfterDisable.enabled).toBe(false);

        // 启用
        const enabled = await multicastApi.enable(added.id!);
        expect(enabled.enabled).toBe(true);

        // 详情验证启用状态
        const detailsAfterEnable = await multicastApi.details(added.id!);
        expect(detailsAfterEnable.enabled).toBe(true);

        // 清理
        await multicastApi.delete([added.id!]);
    });

    /**
     * 测试消息查询功能（新增广播器 → 分页查询消息 → 清理广播器）
     */
    it('case3: 测试消息查询功能', async () => {
        if (!applicationId) {
            console.log('无可用应用，跳过消息查询测试');
            return;
        }

        const multicastApi = new MulticastApi(client);
        const testCode = `test-msg-${Date.now()}`;

        // 新增广播器
        const added = await multicastApi.add({
            applicationId,
            name: '消息测试广播器',
            code: testCode,
            type: 'email_smtp',
            enabled: true,
            remark: '测试用广播器',
            params: JSON.stringify({
                host: 'smtp.exmail.qq.com',
                useSsl: 'enabled',
                port: 465,
                username: 'noreply@central-x.com',
                password: 'x.123456',
                name: 'CentralX Support'
            }),
        });
        expect(added.id).toBeDefined();

        // 分页查询消息
        const pageResult = await multicastApi.pageMessages({
            pageIndex: 1,
            pageSize: 20,
            broadcasterId: added.id!,
        });
        expect(pageResult.pager).toBeDefined();
        expect(pageResult.data).toBeDefined();
        expect(Array.isArray(pageResult.data)).toBe(true);

        // 清理（删除广播器）
        await multicastApi.delete([added.id!]);
    });
});
