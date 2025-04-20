/**
 * Client 集成测试
 *
 * @author Alan Yeh
 */

import {beforeAll, describe, expect, it} from 'vitest';
import {createTestClient} from './helpers/test-client';


describe('Client', () => {
    describe('createTestClient', () => {
        it('应该创建已认证的客户端实例', async () => {
            const client = await createTestClient();
            expect(client).toBeDefined();
        });
    });

    describe('HTTP Methods (with real server)', () => {
        let client: Awaited<ReturnType<typeof createTestClient>>;

        beforeAll(async () => {
            client = await createTestClient();
        });

        it('GET 请求应该正确执行', async () => {
            const response: any = await client.get('/dashboard/api/session/account');

            expect(response.data).toBeDefined();
            expect(response.data.username).toBeDefined();
        });

        it('分页查询应该正确返回数据结构', async () => {
            const response: any = await client.get('/dashboard/api/saas/tenants/page', {
                params: {pageIndex: 1, pageSize: 20},
            });

            expect(response.data.pager).toBeDefined();
            expect(response.data.data).toBeDefined();
        });
    });
});
