/**
 * SaaS API 集成测试
 *
 * 使用实际后端接口进行测试
 * 测试逻辑: 新增 → 查询 → 修改 → 查询验证修改 → 删除 → 验证删除成功
 *
 * @author Alan Yeh
 */

import {describe, it, expect, beforeAll} from 'vitest';
import {createTestClient} from './helpers/test-client';
import {TenantApi, ApplicationApi} from '../src/saas';
import {AxiosInstance} from 'axios';

const TEST_DATABASE_ID = 'OIJN8cob9iZzJ1NigWE';

/**
 * 生成简单的 Base64 编码的 PNG 图片（1x1 透明像素）
 * 实际测试中后端会读取真实的 logo 文件
 */
function generateTestLogo(): string {
    // 1x1 透明 PNG 的 Base64 编码
    return 'iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mNk+M9QDwADhgGAWjR9awAAAABJRU5ErkJggg==';
}

describe('TenantApi', () => {
    let client: AxiosInstance;

    beforeAll(async () => {
        client = await createTestClient();
    });

    /**
     * 测试租户完整 CRUD 流程（新增 → 详情查询 → 分页查询 → 删除 → 验证删除）
     * 与后端 TestTenantController#case0 保持一致
     */
    it('case0: 新增租户后查询并删除', async () => {
        const tenantApi = new TenantApi(client);
        const testCode = `test${Date.now()}`;

        // 新增
        const added = await tenantApi.add({
            code: testCode,
            name: '测试租户',
            databaseId: TEST_DATABASE_ID,
            enabled: true,
            remark: '测试用租户',
        });
        expect(added.id).toBeDefined();
        expect(added.code).toBe(testCode);
        expect(added.name).toBe('测试租户');
        expect(added.databaseId).toBe(TEST_DATABASE_ID);
        expect(added.enabled).toBe(true);
        expect(added.remark).toBe('测试用租户');

        // 详情查询
        const details = await tenantApi.details(added.id!);
        expect(details.id).toBe(added.id);
        expect(details.code).toBe(testCode);
        expect(details.name).toBe('测试租户');
        expect(details.databaseId).toBe(TEST_DATABASE_ID);
        expect(details.enabled).toBe(true);
        expect(details.remark).toBe('测试用租户');

        // 分页查询
        const pageResult = await tenantApi.page({
            pageIndex: 1,
            pageSize: 20,
        });
        expect(pageResult.pager.itemCount).toBeGreaterThanOrEqual(1);
        expect(pageResult.data.some(tenant => tenant.id === added.id)).toBe(true);

        // 删除
        const deletedCount = await tenantApi.delete([added.id!]);
        expect(deletedCount).toBe(1);

        // 验证删除成功
        const pageAfterDelete = await tenantApi.page({
            pageIndex: 1,
            pageSize: 20,
        });
        expect(pageAfterDelete.data.some(tenant => tenant.id === added.id)).toBe(false);
    });

    /**
     * 测试租户修改流程（新增 → 修改 enabled → 详情查询验证修改 → 删除）
     * 与后端 TestTenantController#case1 保持一致
     */
    it('case1: 新增租户后修改enabled并验证', async () => {
        const tenantApi = new TenantApi(client);
        const testCode = `test${Date.now()}`;

        // 新增
        const added = await tenantApi.add({
            code: testCode,
            name: '测试租户',
            databaseId: TEST_DATABASE_ID,
            enabled: true,
            remark: '测试用租户',
        });
        expect(added.id).toBeDefined();
        expect(added.enabled).toBe(true);

        // 修改（修改了 enabled 属性，与后端 case1 一致）
        const updated = await tenantApi.update({
            id: added.id,
            code: testCode,
            name: '测试租户',
            databaseId: TEST_DATABASE_ID,
            enabled: false,
            remark: '测试用租户',
        });
        expect(updated.id).toBe(added.id);
        expect(updated.enabled).toBe(false);

        // 详情查询验证修改
        const details = await tenantApi.details(added.id!);
        expect(details.id).toBe(added.id);
        expect(details.enabled).toBe(false);

        // 清理
        await tenantApi.delete([added.id!]);
    });
});

describe('ApplicationApi', () => {
    let client: AxiosInstance;

    beforeAll(async () => {
        client = await createTestClient();
    });

    /**
     * 测试应用完整 CRUD 流程（新增 → 详情查询 → 分页查询 → 删除 → 验证删除）
     * 与后端 TestApplicationController#case0 保持一致
     */
    it('case0: 新增应用后查询并删除', async () => {
        const applicationApi = new ApplicationApi(client);
        const testCode = `test${Date.now()}`;

        // 新增
        const added = await applicationApi.add({
            code: testCode,
            name: '测试应用',
            logo: generateTestLogo(),
            url: 'http://localhost:8080',
            contextPath: '/test/',
            businessView: '/',
            consoleView: '/console',
            secret: 'test-secret',
            enabled: true,
            remark: '测试应用',
            routes: [{
                contextPath: '/test/abc',
                url: 'http://localhost:8081',
                enabled: true,
                remark: '测试路由',
            }],
        });
        expect(added.id).toBeDefined();
        expect(added.code).toBe(testCode);
        expect(added.name).toBe('测试应用');
        expect(added.logo).toBeDefined();
        expect(added.contextPath).toBe('/test/');
        expect(added.url).toBe('http://localhost:8080');
        expect(added.secret).toBe('test-secret');
        expect(added.enabled).toBe(true);
        expect(added.remark).toBe('测试应用');
        expect(added.routes).toBeDefined();
        expect(added.routes!.length).toBe(1);
        expect(added.routes![0].contextPath).toBe('/test/abc');
        expect(added.routes![0].url).toBe('http://localhost:8081');

        // 详情查询
        const details = await applicationApi.details(added.id!);
        expect(details.id).toBe(added.id);
        expect(details.code).toBe(testCode);
        expect(details.name).toBe('测试应用');
        expect(details.contextPath).toBe('/test/');
        expect(details.url).toBe('http://localhost:8080');
        expect(details.secret).toBe('test-secret');
        expect(details.routes![0].contextPath).toBe('/test/abc');
        expect(details.routes![0].url).toBe('http://localhost:8081');

        // 分页查询
        const pageResult = await applicationApi.page({
            pageIndex: 1,
            pageSize: 20,
            code: testCode,
        });
        expect(pageResult.data.some(app => app.id === added.id)).toBe(true);

        // 删除
        const deletedCount = await applicationApi.delete([added.id!]);
        expect(deletedCount).toBe(1);

        // 验证删除成功
        const pageAfterDelete = await applicationApi.page({
            pageIndex: 1,
            pageSize: 20,
        });
        expect(pageAfterDelete.data.some(app => app.id === added.id)).toBe(false);
    });

    /**
     * 测试应用修改流程（新增 → 修改 enabled → 详情查询验证修改 → 删除）
     * 与后端 TestApplicationController#case1 保持一致
     */
    it('case1: 新增应用后修改enabled并验证', async () => {
        const applicationApi = new ApplicationApi(client);
        const testCode = `test${Date.now()}`;

        // 新增
        const added = await applicationApi.add({
            code: testCode,
            name: '测试应用',
            logo: generateTestLogo(),
            url: 'http://localhost:8080',
            contextPath: '/test/',
            businessView: '/',
            consoleView: '/console',
            secret: 'test-secret',
            enabled: true,
            remark: '测试应用',
            routes: [{
                contextPath: '/test/abc',
                url: 'http://localhost:8081',
                enabled: true,
                remark: '测试路由',
            }],
        });
        expect(added.id).toBeDefined();
        expect(added.enabled).toBe(true);

        // 修改（修改了 enabled 属性，与后端 case1 一致）
        const updated = await applicationApi.update({
            id: added.id,
            code: testCode,
            name: '测试应用',
            logo: generateTestLogo(),
            url: 'http://localhost:8080',
            contextPath: '/test/',
            businessView: '/',
            consoleView: '/console',
            secret: 'test-secret',
            enabled: false,
            remark: '测试应用',
            routes: [{
                contextPath: '/test/abc',
                url: 'http://localhost:8081',
                enabled: true,
                remark: '测试路由',
            }],
        });
        expect(updated.id).toBe(added.id);
        expect(updated.enabled).toBe(false);

        // 详情查询验证修改
        const details = await applicationApi.details(added.id!);
        expect(details.id).toBe(added.id);
        expect(details.enabled).toBe(false);

        // 清理
        await applicationApi.delete([added.id!]);
    });
});
