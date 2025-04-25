/**
 * Authority API
 *
 * 权限管理（角色、菜单）
 *
 * @author Alan Yeh
 */

import {AxiosInstance} from 'axios';
import {Menu, Page, PageQuery, PrincipalType, RangeType, Role, RolePermission, RolePrincipal, RoleRange} from './types';
import {getClient} from './client';

// ============ Role API ============

export interface RoleParams {
    id?: string;
    applicationId: string;
    name: string;
    code: string;
    remark?: string;
    enabled: boolean;
}

export interface RolePageQuery extends PageQuery {
    applicationId: string;
    id?: string;
    name?: string;
    code?: string;
}

export interface RolePermissionParams {
    applicationId: string;
    roleId: string;
    permissionIds: string[];
}

export interface RolePrincipalParams {
    applicationId: string;
    roleId: string;
    principals: { id: string; type: PrincipalType }[];
}

export interface RoleRangeParams {
    applicationId: string;
    roleId: string;
    ranges: { type: RangeType; targetId: string }[];
}

export const RolePermissions = {
    VIEW: '*:authority:role:view',
    ADD: '*:authority:role:add',
    EDIT: '*:authority:role:edit',
    DELETE: '*:authority:role:delete',
    ENABLE: '*:authority:role:enable',
    DISABLE: '*:authority:role:disable',
    GRANT: '*:authority:role:grant',
} as const;

/**
 * Role API 客户端
 */
export class RoleApi {
    constructor(client?: AxiosInstance) {
        this.client = client ?? getClient();
    }

    private client: AxiosInstance;

    /**
     * 按条件分页查询数据列表
     */
    async page(query: RolePageQuery): Promise<Page<Role>> {
        const response = await this.client.get('/dashboard/api/authority/roles/page', {params: query});
        return response.data;
    }

    /**
     * 根据主键查询数据详情
     */
    async details(applicationId: string, id: string): Promise<Role> {
        const response = await this.client.get('/dashboard/api/authority/roles/details', {params: {applicationId, id}});
        return response.data;
    }

    /**
     * 新增数据
     */
    async add(params: RoleParams): Promise<Role> {
        const response = await this.client.post('/dashboard/api/authority/roles', params);
        return response.data;
    }

    /**
     * 更新数据
     */
    async update(params: RoleParams): Promise<Role> {
        const response = await this.client.put('/dashboard/api/authority/roles', params);
        return response.data;
    }

    /**
     * 启用数据
     */
    async enable(applicationId: string, id: string): Promise<Role> {
        const response = await this.client.put('/dashboard/api/authority/roles/enable', {params: {applicationId, id}});
        return response.data;
    }

    /**
     * 禁用数据
     */
    async disable(applicationId: string, id: string): Promise<Role> {
        const response = await this.client.put('/dashboard/api/authority/roles/disable', {params: {applicationId, id}});
        return response.data;
    }

    /**
     * 删除数据
     */
    async delete(applicationId: string, ids: string[]): Promise<number> {
        const response = await this.client.delete('/dashboard/api/authority/roles', {params: {applicationId, ids}});
        return response.data;
    }

    /**
     * 获取已授权的权限（菜单树形式）
     */
    async getPermissions(applicationId: string, roleId: string): Promise<Menu[]> {
        const response = await this.client.get('/dashboard/api/authority/roles/permissions', {
            params: {
                applicationId,
                id: roleId
            }
        });
        return response.data;
    }

    /**
     * 为角色授权权限
     */
    async addPermissions(params: RolePermissionParams): Promise<RolePermission[]> {
        const response = await this.client.post('/dashboard/api/authority/roles/permissions', params);
        return response.data;
    }

    /**
     * 移除角色的权限
     */
    async deletePermissions(applicationId: string, ids: string[]): Promise<number> {
        const response = await this.client.delete('/dashboard/api/authority/roles/permissions', {
            params: {
                applicationId,
                ids
            }
        });
        return response.data;
    }

    /**
     * 获取已授权的主体
     */
    async getPrincipals(applicationId: string, roleId: string): Promise<RolePrincipal[]> {
        const response = await this.client.get('/dashboard/api/authority/roles/principals', {
            params: {
                applicationId,
                id: roleId
            }
        });
        return response.data;
    }

    /**
     * 添加授权主体
     */
    async addPrincipals(params: RolePrincipalParams): Promise<RolePrincipal[]> {
        const response = await this.client.post('/dashboard/api/authority/roles/principals', params);
        return response.data;
    }

    /**
     * 删除授权主体
     */
    async deletePrincipals(applicationId: string, ids: string[]): Promise<number> {
        const response = await this.client.delete('/dashboard/api/authority/roles/principals', {
            params: {
                applicationId,
                ids
            }
        });
        return response.data;
    }

    /**
     * 获取已授权的范围
     */
    async getRanges(applicationId: string, roleId: string): Promise<RoleRange[]> {
        const response = await this.client.get('/dashboard/api/authority/roles/ranges', {
            params: {
                applicationId,
                id: roleId
            }
        });
        return response.data;
    }

    /**
     * 添加授权范围
     */
    async addRanges(params: RoleRangeParams): Promise<RoleRange[]> {
        const response = await this.client.post('/dashboard/api/authority/roles/ranges', params);
        return response.data;
    }

    /**
     * 删除授权范围
     */
    async deleteRanges(applicationId: string, ids: string[]): Promise<number> {
        const response = await this.client.delete('/dashboard/api/authority/roles/ranges', {
            params: {
                applicationId,
                ids
            }
        });
        return response.data;
    }
}

// ============ Menu API ============

export interface MenuParams {
    id?: string;
    applicationId: string;
    parentId?: string;
    name: string;
    code: string;
    icon?: string;
    url?: string;
    order: number;
    type: 'business' | 'console';
    enabled: boolean;
    remark?: string;
}

export interface MenuPageQuery extends PageQuery {
    applicationId: string;
    parentId?: string;
    type?: 'business' | 'console';
}

export const MenuPermissions = {
    VIEW: '*:authority:menu:view',
    ADD: '*:authority:menu:add',
    EDIT: '*:authority:menu:edit',
    DELETE: '*:authority:menu:delete',
} as const;

/**
 * Menu API 客户端
 */
export class MenuApi {
    constructor(client?: AxiosInstance) {
        this.client = client ?? getClient();
    }

    private client: AxiosInstance;

    /**
     * 按条件查询数据列表（菜单数据量不大，一次性返回所有数据）
     */
    async page(query: MenuPageQuery): Promise<Menu[]> {
        const response = await this.client.get('/dashboard/api/authority/menus', {params: query});
        return response.data;
    }

    /**
     * 根据主键查询数据详情
     */
    async details(applicationId: string, id: string): Promise<Menu> {
        const response = await this.client.get('/dashboard/api/authority/menus/details', {params: {applicationId, id}});
        return response.data;
    }

    /**
     * 新增数据
     */
    async add(params: MenuParams): Promise<Menu> {
        const response = await this.client.post('/dashboard/api/authority/menus', params);
        return response.data;
    }

    /**
     * 更新数据
     */
    async update(params: MenuParams): Promise<Menu> {
        const response = await this.client.put('/dashboard/api/authority/menus', params);
        return response.data;
    }

    /**
     * 删除数据
     */
    async delete(applicationId: string, ids: string[]): Promise<number> {
        const response = await this.client.delete('/dashboard/api/authority/menus', {params: {applicationId, ids}});
        return response.data;
    }

    /**
     * 获取菜单树
     */
    async tree(applicationId: string): Promise<Menu[]> {
        const response = await this.client.get('/dashboard/api/authority/menus/tree', {params: {applicationId}});
        return response.data;
    }

    /**
     * 查询权限列表
     */
    async listPermissions(applicationId: string, menuId: string): Promise<any[]> {
        const response = await this.client.get('/dashboard/api/authority/menus/permissions', {params: {applicationId, menuId}});
        return response.data;
    }

    /**
     * 新增权限
     */
    async addPermission(params: { applicationId: string; menuId: string; code: string; name: string }): Promise<any> {
        const response = await this.client.post('/dashboard/api/authority/menus/permissions', params);
        return response.data;
    }

    /**
     * 更新权限
     */
    async updatePermission(params: { id: string; applicationId: string; menuId: string; code: string; name: string }): Promise<any> {
        const response = await this.client.put('/dashboard/api/authority/menus/permissions', params);
        return response.data;
    }

    /**
     * 删除权限
     */
    async deletePermissions(applicationId: string, ids: string[]): Promise<number> {
        const response = await this.client.delete('/dashboard/api/authority/menus/permissions', {params: {applicationId, ids}});
        return response.data;
    }
}

const roleApi = new RoleApi();
const menuApi = new MenuApi();
export {roleApi, menuApi};
export default {roleApi, menuApi};
