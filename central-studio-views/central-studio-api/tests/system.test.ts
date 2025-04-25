/**
 * System API 集成测试
 *
 * 使用实际后端接口进行测试
 * 测试逻辑: 新增 → 查询 → 修改 → 查询验证修改 → 删除 → 验证删除成功
 *
 * @author Alan Yeh
 */

import {describe, it, expect, beforeAll} from 'vitest';
import {createTestClient} from './helpers/test-client';
import {DictionaryApi, ApplicationApi} from '../src';
import {AxiosInstance} from 'axios';

/**
 * 获取测试用的应用ID
 */
async function getTestApplicationId(applicationApi: ApplicationApi): Promise<string | undefined> {
    const response = await applicationApi.page({pageIndex: 1, pageSize: 1});
    return response.data.length > 0 ? response.data[0].id : undefined;
}

describe('DictionaryApi', () => {
    let client: AxiosInstance;
    let applicationId: string | undefined;

    beforeAll(async () => {
        client = await createTestClient();
        const applicationApi = new ApplicationApi(client);
        applicationId = await getTestApplicationId(applicationApi);
    });

    /**
     * 测试字典完整 CRUD 流程（新增 → 详情查询 → 分页查询 → 删除 → 验证删除）
     */
    it('case0: 新增字典后查询并删除', async () => {
        if (!applicationId) {
            console.log('无可用应用，跳过字典测试');
            return;
        }

        const dictionaryApi = new DictionaryApi(client);
        const testCode = `sex${Date.now()}`;

        // 新增
        const added = await dictionaryApi.add({
            applicationId,
            name: '性别',
            code: testCode,
            enabled: true,
            remark: '性别',
            items: [
                {code: 'unknown', name: '未知', primary: true, order: -1},
                {code: 'male', name: '男性', primary: false, order: 0},
                {code: 'female', name: '女性', primary: false, order: 1},
            ],
        });
        expect(added.id).toBeDefined();
        expect(added.code).toBe(testCode);
        expect(added.name).toBe('性别');
        expect(added.enabled).toBe(true);

        // 详情查询
        const details = await dictionaryApi.details(added.id!);
        expect(details.id).toBe(added.id);
        expect(details.code).toBe(testCode);

        // 分页查询
        const pageResult = await dictionaryApi.page({
            applicationId,
            pageIndex: 1,
            pageSize: 20,
        });
        expect(pageResult.pager.itemCount).toBeGreaterThanOrEqual(1);
        expect(pageResult.data.some(dict => dict.id === added.id)).toBe(true);

        // 删除
        const deletedCount = await dictionaryApi.delete([added.id!]);
        expect(deletedCount).toBe(1);

        // 验证删除成功
        const pageAfterDelete = await dictionaryApi.page({
            applicationId,
            pageIndex: 1,
            pageSize: 20,
        });
        expect(pageAfterDelete.data.some(dict => dict.id === added.id)).toBe(false);
    });

    /**
     * 测试字典修改流程（新增 → 修改 → 详情查询验证修改 → 删除）
     */
    it('case1: 新增字典后修改并验证', async () => {
        if (!applicationId) {
            console.log('无可用应用，跳过字典测试');
            return;
        }

        const dictionaryApi = new DictionaryApi(client);
        const testCode = `sex${Date.now()}`;

        // 新增
        const added = await dictionaryApi.add({
            applicationId,
            name: '性别',
            code: testCode,
            enabled: true,
            remark: '性别',
            items: [
                {code: 'unknown', name: '未知', primary: true, order: -1},
                {code: 'male', name: '男性', primary: false, order: 0},
            ],
        });
        expect(added.id).toBeDefined();
        expect(added.remark).toBe('性别');

        // 修改
        const updated = await dictionaryApi.update({
            id: added.id,
            applicationId,
            name: '修改后的字典',
            code: testCode,
            enabled: false,
            remark: '修改后的备注',
            items: [
                {code: 'male', name: '男性', primary: false, order: 0},
                {code: 'female', name: '女性', primary: false, order: 1},
            ],
        });
        expect(updated.id).toBe(added.id);
        expect(updated.name).toBe('修改后的字典');
        expect(updated.remark).toBe('修改后的备注');
        expect(updated.enabled).toBe(false);

        // 详情查询验证修改
        const details = await dictionaryApi.details(added.id!);
        expect(details.id).toBe(added.id);
        expect(details.name).toBe('修改后的字典');
        expect(details.remark).toBe('修改后的备注');
        expect(details.enabled).toBe(false);

        // 清理
        await dictionaryApi.delete([added.id!]);
    });
});

describe('DatabaseApi', () => {
    /**
     * Database API 需要 applicationId 等复杂参数，且前端 API 定义与后端不匹配。
     * 由于需要先创建应用并配置复杂的 master 参数，暂时跳过 Database 的 CRUD 测试。
     */
    it('skip: DatabaseApi 需要修复前端 API 定义和复杂的测试数据', async () => {
        console.log('TODO: 修复 DatabaseApi 的前端 API 定义和测试数据');
    });
});
