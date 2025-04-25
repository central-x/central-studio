/**
 * Identity API 集成测试
 *
 * 使用实际后端接口进行测试
 * 测试逻辑: 新增 → 查询 → 修改 → 查询验证修改 → 删除 → 验证删除成功
 *
 * @author Alan Yeh
 */

import {beforeAll, describe, expect, it} from 'vitest';
import {createTestClient, uniqueUsername} from './helpers/test-client';
import {IdentityAccountApi, IdentityGroupApi, IdentityStrategyApi} from '../src/identity';
import {AxiosInstance} from 'axios';

/**
 * 生成随机邮箱（@central-x.com 格式）
 */
function randomEmail(): string {
    return `${uniqueUsername()}@central-x.com`;
}

/**
 * 生成随机手机号（134 开头，11 位数字）
 */
function randomMobile(): string {
    const suffix = Math.floor(Math.random() * 1000000000).toString().padStart(7, '0');
    return `134${suffix}`;
}

/**
 * 获取测试用的组ID
 */
async function getTestGroupId(groupApi: IdentityGroupApi): Promise<string | undefined> {
    const response = await groupApi.page({pageIndex: 1, pageSize: 1});
    return response.data.length > 0 ? response.data[0].id : undefined;
}

describe('IdentityAccountApi', () => {
    let client: AxiosInstance;
    let groupId: string | undefined;

    beforeAll(async () => {
        client = await createTestClient();
        const groupApi = new IdentityGroupApi(client);
        groupId = await getTestGroupId(groupApi);
    });

    /**
     * 测试账户完整 CRUD 流程（新增 → 详情查询 → 分页查询 → 删除 → 验证删除）
     */
    it('case0: 新增账户后查询并删除', async () => {
        if (!groupId) {
            console.log('无可用组，跳过账户测试');
            return;
        }

        const accountApi = new IdentityAccountApi(client);
        const testUsername = uniqueUsername();
        const testEmail = randomEmail();
        const testMobile = randomMobile();

        // 新增
        const added = await accountApi.add({
            username: testUsername,
            name: 'CentralX',
            email: testEmail,
            mobile: testMobile,
            avatar: 'man',
            enabled: true,
            deleted: false,
            profile: {},
        });
        expect(added.id).toBeDefined();
        expect(added.username).toBe(testUsername);
        expect(added.email).toBe(testEmail);
        expect(added.mobile).toBe(testMobile);
        expect(added.enabled).toBe(true);

        // 详情查询
        const details = await accountApi.details(added.id!);
        expect(details.id).toBe(added.id);
        expect(details.username).toBe(testUsername);

        // 分页查询
        const pageResult = await accountApi.page({
            pageIndex: 1,
            pageSize: 20,
        });
        expect(pageResult.data.some(account => account.id === added.id)).toBe(true);

        // 删除
        const deletedCount = await accountApi.delete([added.id!]);
        expect(deletedCount).toBe(1);

        // 验证删除成功
        const pageAfterDelete = await accountApi.page({
            pageIndex: 1,
            pageSize: 20,
        });
        expect(pageAfterDelete.data.some(account => account.id === added.id)).toBe(false);
    });

    /**
     * 测试账户修改流程（新增 → 修改 username → 详情查询验证修改 → 删除）
     * 与后端 TestIdentityAccountController#case1 保持一致
     */
    it('case1: 新增账户后修改username并验证', async () => {
        if (!groupId) {
            console.log('无可用组，跳过账户测试');
            return;
        }

        const accountApi = new IdentityAccountApi(client);
        const testUsername = uniqueUsername();
        const testEmail = randomEmail();
        const testMobile = randomMobile();

        // 新增
        const added = await accountApi.add({
            username: testUsername,
            name: 'CentralX',
            email: testEmail,
            mobile: testMobile,
            avatar: 'man',
            enabled: true,
            deleted: false,
            profile: {},
        });
        expect(added.id).toBeDefined();

        // 修改（修改了 username 属性，与后端 case1 一致）
        const updatedUsername = uniqueUsername();
        const updatedEmail = randomEmail();
        const updatedMobile = randomMobile();
        const updated = await accountApi.update({
            id: added.id,
            username: updatedUsername,
            name: 'CentralX',
            email: updatedEmail,
            mobile: updatedMobile,
            avatar: 'man',
            enabled: true,
            deleted: false,
            profile: {},
        });
        expect(updated.id).toBe(added.id);
        expect(updated.username).toBe(updatedUsername);
        expect(updated.email).toBe(updatedEmail);
        expect(updated.mobile).toBe(updatedMobile);

        // 详情查询验证修改
        const details = await accountApi.details(added.id!);
        expect(details.id).toBe(added.id);
        expect(details.username).toBe(updatedUsername);

        // 清理
        await accountApi.delete([added.id!]);
    });
});

describe('IdentityGroupApi', () => {
    let client: AxiosInstance;

    beforeAll(async () => {
        client = await createTestClient();
    });

    /**
     * 测试组完整 CRUD 流程（新增 → 详情查询 → 分页查询 → 删除 → 验证删除）
     */
    it('case0: 新增组后查询并删除', async () => {
        const groupApi = new IdentityGroupApi(client);
        const testCode = `centralx${Date.now()}`;

        // 新增
        const added = await groupApi.add({
            name: 'CentralX',
            code: testCode,
            type: 'unit',
            order: 0,
        });
        expect(added.id).toBeDefined();
        expect(added.code).toBe(testCode);
        expect(added.type).toBe('unit');

        // 详情查询
        const details = await groupApi.details(added.id!);
        expect(details.id).toBe(added.id);
        expect(details.code).toBe(testCode);

        // 分页查询
        const pageResult = await groupApi.page({
            pageIndex: 1,
            pageSize: 20,
        });
        expect(pageResult.pager.itemCount).toBeGreaterThanOrEqual(1);
        expect(pageResult.data.some(group => group.id === added.id)).toBe(true);

        // 删除
        const deletedCount = await groupApi.delete([added.id!]);
        expect(deletedCount).toBe(1);

        // 验证删除成功
        const pageAfterDelete = await groupApi.page({
            pageIndex: 1,
            pageSize: 20,
        });
        expect(pageAfterDelete.data.some(group => group.id === added.id)).toBe(false);
    });

    /**
     * 测试组修改流程（新增 → 修改 name → 详情查询验证修改 → 删除）
     * 与后端 TestIdentityGroupController#case1 保持一致
     */
    it('case1: 新增组后修改name并验证', async () => {
        const groupApi = new IdentityGroupApi(client);
        const testCode = `centralx${Date.now()}`;

        // 新增
        const added = await groupApi.add({
            name: 'CentralX',
            code: testCode,
            type: 'unit',
            order: 0,
        });
        expect(added.id).toBeDefined();

        // 修改（修改了 name 属性，与后端 case1 一致）
        const updated = await groupApi.update({
            id: added.id,
            name: 'CentralX Updated',
            code: testCode,
            type: 'unit',
            order: 0,
        });
        expect(updated.id).toBe(added.id);
        expect(updated.name).toBe('CentralX Updated');

        // 详情查询验证修改
        const details = await groupApi.details(added.id!);
        expect(details.id).toBe(added.id);
        expect(details.name).toBe('CentralX Updated');

        // 清理
        await groupApi.delete([added.id!]);
    });
});

describe('IdentityStrategyApi', () => {
    let client: AxiosInstance;

    beforeAll(async () => {
        client = await createTestClient();
    });

    /**
     * 测试策略完整 CRUD 流程（新增 → 详情查询 → 分页查询 → 删除 → 验证删除）
     */
    it('case0: 新增策略后查询并删除', async () => {
        const strategyApi = new IdentityStrategyApi(client);
        const testCode = `oauth${Date.now()}`;

        // 新增
        const added = await strategyApi.add({
            name: '测试 OAuth 策略',
            code: testCode,
            type: 'oauth',
            enabled: true,
            remark: '测试用策略',
            params: JSON.stringify({
                enabled: 'true',
                scopes: ['user:basic', 'user:contract'],
                autoGranting: 'true',
                timeout: 86400000
            }),
        });
        expect(added.id).toBeDefined();
        expect(added.code).toBe(testCode);

        // 详情查询
        const details = await strategyApi.details(added.id!);
        expect(details.id).toBe(added.id);
        expect(details.code).toBe(testCode);

        // 分页查询
        const pageResult = await strategyApi.page({
            pageIndex: 1,
            pageSize: 20,
        });
        expect(pageResult.pager.itemCount).toBeGreaterThanOrEqual(1);
        expect(pageResult.data.some(strategy => strategy.id === added.id)).toBe(true);

        // 删除
        const deletedCount = await strategyApi.delete([added.id!]);
        expect(deletedCount).toBe(1);

        // 验证删除成功
        const pageAfterDelete = await strategyApi.page({
            pageIndex: 1,
            pageSize: 20,
        });
        expect(pageAfterDelete.data.some(strategy => strategy.id === added.id)).toBe(false);
    });

    /**
     * 测试策略修改流程（新增 → 修改 → 详情查询验证修改 → 删除）
     */
    it('case1: 新增策略后修改并验证', async () => {
        const strategyApi = new IdentityStrategyApi(client);
        const testCode = `oauth${Date.now()}`;

        // 新增
        const added = await strategyApi.add({
            name: '测试 OAuth 策略',
            code: testCode,
            type: 'oauth',
            enabled: true,
            remark: '测试用策略',
            params: JSON.stringify({
                enabled: 'true',
                scopes: ['user:basic'],
                autoGranting: 'true',
                timeout: 86400000
            }),
        });
        expect(added.id).toBeDefined();

        // 修改
        const updated = await strategyApi.update({
            id: added.id,
            name: '测试 OAuth 策略 Updated',
            code: testCode,
            type: 'oauth',
            enabled: false,
            remark: '测试用策略 Updated',
            params: JSON.stringify({
                enabled: 'false',
                scopes: ['user:basic'],
                autoGranting: 'false',
                timeout: 86400000
            }),
        });
        expect(updated.id).toBe(added.id);
        expect(updated.name).toBe('测试 OAuth 策略 Updated');
        expect(updated.enabled).toBe(false);

        // 详情查询验证修改
        const details = await strategyApi.details(added.id!);
        expect(details.id).toBe(added.id);
        expect(details.name).toBe('测试 OAuth 策略 Updated');
        expect(details.enabled).toBe(false);

        // 清理
        await strategyApi.delete([added.id!]);
    });
});
