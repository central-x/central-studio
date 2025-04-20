/**
 * Authority API 集成测试
 *
 * 使用实际后端接口进行测试
 * 测试逻辑: 新增 → 查询 → 修改 → 查询验证修改 → 删除 → 验证删除成功
 *
 * @author Alan Yeh
 */

import {beforeAll, describe, expect, it} from 'vitest';
import {createTestClient} from './helpers/test-client';
import {ApplicationApi, MenuApi, RoleApi} from '../src';
import {AxiosInstance} from 'axios';

/**
 * 获取测试用的应用ID
 */
async function getTestApplicationId(applicationApi: ApplicationApi): Promise<string | undefined> {
    const response = await applicationApi.page({pageIndex: 1, pageSize: 1});
    return response.data.length > 0 ? response.data[0].id : undefined;
}

describe('RoleApi', () => {
    let client: AxiosInstance;
    let applicationId: string | undefined;

    beforeAll(async () => {
        client = await createTestClient();
        const applicationApi = new ApplicationApi(client);
        applicationId = await getTestApplicationId(applicationApi);
    });

    /**
     * 测试角色完整 CRUD 流程（新增 → 详情查询 → 分页查询 → 删除 → 验证删除）
     */
    it('case0: 新增角色后查询并删除', async () => {
        if (!applicationId) {
            console.log('无可用应用，跳过角色测试');
            return;
        }

        const roleApi = new RoleApi(client);
        const testCode = `test-role-${Date.now()}`;

        // 新增
        const added = await roleApi.add({
            applicationId,
            name: '测试角色',
            code: testCode,
            enabled: true,
        });
        expect(added.id).toBeDefined();
        expect(added.code).toBe(testCode);
        expect(added.enabled).toBe(true);

        // 详情查询
        const details = await roleApi.details(applicationId, added.id!);
        expect(details.id).toBe(added.id);
        expect(details.code).toBe(testCode);

        // 分页查询
        const pageResult = await roleApi.page({
            applicationId,
            pageIndex: 1,
            pageSize: 20,
        });
        expect(pageResult.data.some(role => role.id === added.id)).toBe(true);

        // 删除
        const deletedCount = await roleApi.delete(applicationId, [added.id!]);
        expect(deletedCount).toBe(1);

        // 验证删除成功
        const pageAfterDelete = await roleApi.page({
            applicationId,
            pageIndex: 1,
            pageSize: 20,
        });
        expect(pageAfterDelete.data.some(role => role.id === added.id)).toBe(false);
    });

    /**
     * 测试角色修改流程（新增 → 修改 code → 详情查询验证修改 → 删除）
     * 与后端 TestRoleController#case1 保持一致
     */
    it('case1: 新增角色后修改code并验证', async () => {
        if (!applicationId) {
            console.log('无可用应用，跳过角色测试');
            return;
        }

        const roleApi = new RoleApi(client);
        const testCode = `test-role-${Date.now()}`;

        // 新增
        const added = await roleApi.add({
            applicationId,
            name: '测试角色',
            code: testCode,
            enabled: true,
            remark: '测试时使用的菜单',
        });
        expect(added.id).toBeDefined();
        expect(added.code).toBe(testCode);

        // 修改（修改了 code 属性，与后端 case1 一致）
        const updatedCode = `test-role2-${Date.now()}`;
        const updated = await roleApi.update({
            id: added.id,
            applicationId,
            name: '测试角色',
            code: updatedCode,
            enabled: true,
            remark: '测试时使用的菜单',
        });
        expect(updated.id).toBe(added.id);
        expect(updated.code).toBe(updatedCode);

        // 详情查询验证修改
        const details = await roleApi.details(applicationId, added.id!);
        expect(details.id).toBe(added.id);
        expect(details.code).toBe(updatedCode);

        // 清理
        await roleApi.delete(applicationId, [added.id!]);
    });
});

describe('MenuApi', () => {
    let client: AxiosInstance;
    let applicationId: string | undefined;

    beforeAll(async () => {
        client = await createTestClient();
        const applicationApi = new ApplicationApi(client);
        applicationId = await getTestApplicationId(applicationApi);
    });

    /**
     * 测试菜单完整 CRUD 流程（新增 → 详情查询 → 分页查询 → 删除 → 验证删除）
     */
    it('case0: 新增菜单后查询并删除', async () => {
        if (!applicationId) {
            console.log('无可用应用，跳过菜单测试');
            return;
        }

        const menuApi = new MenuApi(client);
        const testCode = `dashboard-test-${Date.now()}`;

        // 新增
        const added = await menuApi.add({
            applicationId,
            parentId: '',
            name: '测试菜单',
            code: testCode,
            icon: '',
            url: '@/test/index',
            type: 'console',
            enabled: true,
            order: 0,
            remark: '测试时使用的菜单',
        });
        expect(added.id).toBeDefined();
        expect(added.code).toBe(testCode);

        // 详情查询
        const details = await menuApi.details(applicationId, added.id!);
        expect(details.id).toBe(added.id);
        expect(details.code).toBe(testCode);

        // 分页查询
        const pageResult = await menuApi.page({
            applicationId,
            pageIndex: 1,
            pageSize: 20,
        });
        expect(pageResult.some(menu => menu.id === added.id)).toBe(true);

        // 删除
        const deletedCount = await menuApi.delete(applicationId, [added.id!]);
        expect(deletedCount).toBe(1);

        // 验证删除成功
        const pageAfterDelete = await menuApi.page({
            applicationId,
            pageIndex: 1,
            pageSize: 20,
        });
        expect(pageAfterDelete.some(menu => menu.id === added.id)).toBe(false);
    });

    /**
     * 测试菜单修改流程（新增 → 修改 → 详情查询验证修改 → 删除）
     */
    it('case1: 新增菜单后修改并验证', async () => {
        if (!applicationId) {
            console.log('无可用应用，跳过菜单测试');
            return;
        }

        const menuApi = new MenuApi(client);
        const testCode = `dashboard-test-${Date.now()}`;

        // 新增
        const added = await menuApi.add({
            applicationId,
            parentId: '',
            name: '测试菜单',
            code: testCode,
            icon: '',
            url: '@/test/index',
            type: 'console',
            enabled: true,
            order: 0,
            remark: '测试时使用的菜单',
        });
        expect(added.id).toBeDefined();
        expect(added.remark).toBe('测试时使用的菜单');

        // 修改
        const updated = await menuApi.update({
            id: added.id,
            applicationId,
            parentId: '',
            name: '修改后的菜单',
            code: testCode,
            icon: '',
            url: '@/test/index',
            type: 'console',
            enabled: false,
            order: 1,
            remark: '修改后的备注',
        });
        expect(updated.id).toBe(added.id);
        expect(updated.name).toBe('修改后的菜单');
        expect(updated.remark).toBe('修改后的备注');
        expect(updated.enabled).toBe(false);

        // 详情查询验证修改
        const details = await menuApi.details(applicationId, added.id!);
        expect(details.id).toBe(added.id);
        expect(details.name).toBe('修改后的菜单');
        expect(details.remark).toBe('修改后的备注');
        expect(details.enabled).toBe(false);

        // 清理
        await menuApi.delete(applicationId, [added.id!]);
    });

    /**
     * 测试菜单权限管理流程（新增菜单 → 新增权限 → 更新权限 → 列表查询 → 删除权限 → 删除菜单）
     * 与后端 TestMenuController#case2 保持一致
     */
    it('case2: 测试菜单权限管理', async () => {
        if (!applicationId) {
            console.log('无可用应用，跳过菜单权限测试');
            return;
        }

        const menuApi = new MenuApi(client);
        const testCode = `dashboard-test-${Date.now()}`;

        // 新增一个菜单
        const added = await menuApi.add({
            applicationId,
            parentId: '',
            name: '测试菜单',
            code: testCode,
            icon: '',
            url: '@/test/index',
            type: 'console',
            enabled: true,
            order: 0,
            remark: '测试时使用的菜单',
        });

        // 新增权限
        const permissionAdded = await menuApi.addPermission({
            applicationId,
            menuId: added.id!,
            code: 'test',
            name: '测试权限',
        });
        expect(permissionAdded.id).toBeDefined();
        expect(permissionAdded.code).toBe('test');

        // 更新权限
        const permissionUpdated = await menuApi.updatePermission({
            id: permissionAdded.id,
            applicationId,
            menuId: added.id!,
            code: 'test2',
            name: '测试权限',
        });
        expect(permissionUpdated.code).toBe('test2');

        // 列表查询权限
        const permissions = await menuApi.listPermissions(applicationId, added.id!);
        expect(Array.isArray(permissions)).toBe(true);
        expect(permissions.some(p => p.id === permissionAdded.id)).toBe(true);

        // 删除权限
        const deletedCount = await menuApi.deletePermissions(applicationId, [permissionAdded.id!]);
        expect(deletedCount).toBe(1);

        // 清理 - 删除菜单
        await menuApi.delete(applicationId, [added.id!]);
    });
});
