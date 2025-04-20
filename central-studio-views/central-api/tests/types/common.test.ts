/**
 * 通用类型单元测试
 *
 * @author Alan Yeh
 */

import {describe, expect, it} from 'vitest';
import type {Entity, IdParams, IdQuery, IdsParams, ModifiableEntity, Page, PageQuery} from '../../src/types/index';

describe('通用类型', () => {
    describe('Page', () => {
        it('应该正确分页结构', () => {
            const page: Page<{ id: string }> = {
                data: [{id: '1'}, {id: '2'}],
                pager: {
                    pageIndex: 1,
                    pageSize: 20,
                    pageCount: 5,
                    itemCount: 100,
                },
            };

            expect(page.data).toHaveLength(2);
            expect(page.pager.itemCount).toBe(100);
            expect(page.pager.pageIndex).toBe(1);
            expect(page.pager.pageSize).toBe(20);
            expect(page.pager.pageCount).toBe(5);
        });
    });

    describe('Entity', () => {
        it('应该包含基础字段', () => {
            const entity: Entity = {
                id: 'entity-123',
                creatorId: 'creator-1',
                createDate: 1704067200000,
            };

            expect(entity.id).toBe('entity-123');
            expect(entity.creatorId).toBe('creator-1');
            expect(entity.createDate).toBe(1704067200000);
        });
    });

    describe('ModifiableEntity', () => {
        it('应该包含基础字段和修改字段', () => {
            const entity: ModifiableEntity = {
                id: 'entity-123',
                creatorId: 'creator-1',
                createDate: 1704067200000,
                modifierId: 'modifier-1',
                modifyDate: 1704153600000,
            };

            expect(entity.id).toBe('entity-123');
            expect(entity.creatorId).toBe('creator-1');
            expect(entity.createDate).toBe(1704067200000);
            expect(entity.modifierId).toBe('modifier-1');
            expect(entity.modifyDate).toBe(1704153600000);
        });
    });

    describe('IdParams', () => {
        it('应该包含 id 字段', () => {
            const params: IdParams = {id: 'test-id'};
            expect(params.id).toBe('test-id');
        });
    });

    describe('IdsParams', () => {
        it('应该包含 ids 数组', () => {
            const params: IdsParams = {ids: ['id-1', 'id-2', 'id-3']};
            expect(params.ids).toHaveLength(3);
            expect(params.ids[0]).toBe('id-1');
        });
    });

    describe('IdQuery', () => {
        it('应该包含 id 字段', () => {
            const query: IdQuery = {id: 'query-id'};
            expect(query.id).toBe('query-id');
        });
    });

    describe('PageQuery', () => {
        it('应该包含分页字段', () => {
            const query: PageQuery = {
                pageIndex: 2,
                pageSize: 50,
                keywords: ['keyword1', 'keyword2'],
            };

            expect(query.pageIndex).toBe(2);
            expect(query.pageSize).toBe(50);
            expect(query.keywords).toHaveLength(2);
        });

        it('可选字段可以省略', () => {
            const query: PageQuery = {};
            expect(query.pageIndex).toBeUndefined();
            expect(query.pageSize).toBeUndefined();
            expect(query.keywords).toBeUndefined();
        });
    });
});
