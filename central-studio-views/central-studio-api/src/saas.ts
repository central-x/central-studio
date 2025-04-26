/**
 * SaaS API
 *
 * 租户与应用管理
 *
 * @author Alan Yeh
 */

import {AxiosInstance} from 'axios';
import {Application, Page, PageQuery, Tenant} from './types';

// ============ Tenant API ============

/**
 * 租户参数
 */
export interface TenantParams {
    /** 主键 */
    id?: string;
    /** 标识 */
    code: string;
    /** 名称 */
    name: string;
    /** 数据库主键 */
    databaseId: string;
    /** 是否启用 */
    enabled: boolean;
    /** 备注 */
    remark?: string;
}

/**
 * 租户分页查询
 */
export interface TenantPageQuery extends PageQuery {
    /** 主键 */
    id?: string;
    /** 名称 */
    name?: string;
    /** 标识 */
    code?: string;
}

export const TenantPermissions = {
    VIEW: 'saas:tenant:view',
    ADD: 'saas:tenant:add',
    EDIT: 'saas:tenant:edit',
    DELETE: 'saas:tenant:delete',
    ENABLE: 'saas:tenant:enable',
    DISABLE: 'saas:tenant:disable',
} as const;

import {getClient} from './client';

/**
 * Tenant API 客户端
 */
export class TenantApi {
    constructor(client?: AxiosInstance) {
        this.client = client ?? getClient();
    }

    private client: AxiosInstance;

    /**
     * 按条件分页查询列表
     */
    async page(query: TenantPageQuery): Promise<Page<Tenant>> {
        const response = await this.client.get('/dashboard/api/saas/tenants/page', {params: query});
        return response.data;
    }

    /**
     * 根据主键查询详情
     */
    async details(id: string): Promise<Tenant> {
        const response = await this.client.get('/dashboard/api/saas/tenants/details', {params: {id}});
        return response.data;
    }

    /**
     * 新增数据
     */
    async add(params: TenantParams): Promise<Tenant> {
        const response = await this.client.post('/dashboard/api/saas/tenants', params);
        return response.data;
    }

    /**
     * 更新数据
     */
    async update(params: TenantParams): Promise<Tenant> {
        const response = await this.client.put('/dashboard/api/saas/tenants', params);
        return response.data;
    }

    /**
     * 启用数据
     */
    async enable(id: string): Promise<Tenant> {
        const response = await this.client.put('/dashboard/api/saas/tenants/enable', {params: {id}});
        return response.data;
    }

    /**
     * 禁用数据
     */
    async disable(id: string): Promise<Tenant> {
        const response = await this.client.put('/dashboard/api/saas/tenants/disable', {params: {id}});
        return response.data;
    }

    /**
     * 根据主键删除数据
     */
    async delete(ids: string[]): Promise<number> {
        const response = await this.client.delete('/dashboard/api/saas/tenants', {params: {ids}});
        return response.data;
    }
}

// ============ Application API ============

/**
 * 应用路由参数
 */
export interface ApplicationRouteParams {
    /** 上下文路径 */
    contextPath: string;
    /** 服务地址 */
    url: string;
    /** 是否启用 */
    enabled: boolean;
    /** 备注 */
    remark?: string;
}

/**
 * 应用参数
 */
export interface ApplicationParams {
    /** 主键 */
    id?: string;
    /** 标识 */
    code: string;
    /** 名称 */
    name: string;
    /** 图标 */
    logo: string;
    /** 上下文路径 */
    contextPath: string;
    /** 业务视图首页 */
    businessView: string;
    /** 管理视图首页 */
    consoleView: string;
    /** 服务地址 */
    url: string;
    /** 密钥 */
    secret: string;
    /** 是否启用 */
    enabled: boolean;
    /** 备注 */
    remark?: string;
    /** 路由 */
    routes?: ApplicationRouteParams[];
}

/**
 * 应用分页查询
 */
export interface ApplicationPageQuery extends PageQuery {
    /** 主键 */
    id?: string;
    /** 名称 */
    name?: string;
    /** 标识 */
    code?: string;
}

export const ApplicationPermissions = {
    VIEW: 'saas:application:view',
    ADD: 'saas:application:add',
    EDIT: 'saas:application:edit',
    DELETE: 'saas:application:delete',
    ENABLE: 'saas:application:enable',
    DISABLE: 'saas:application:disable',
    ROUTE_VIEW: 'saas:application:route:view',
    ROUTE_ADD: 'saas:application:route:add',
    ROUTE_EDIT: 'saas:application:route:edit',
    ROUTE_DELETE: 'saas:application:route:delete',
} as const;

/**
 * Application API 客户端
 */
export class ApplicationApi {
    constructor(client?: AxiosInstance) {
        this.client = client ?? getClient();
    }

    private client: AxiosInstance;

    /**
     * 按条件分页查询列表
     */
    async page(query: ApplicationPageQuery): Promise<Page<Application>> {
        const response = await this.client.get('/dashboard/api/saas/applications/page', {params: query});
        return response.data;
    }

    /**
     * 根据主键查询详情
     */
    async details(id: string): Promise<Application> {
        const response = await this.client.get('/dashboard/api/saas/applications/details', {params: {id}});
        return response.data;
    }

    /**
     * 新增数据
     */
    async add(params: ApplicationParams): Promise<Application> {
        const response = await this.client.post('/dashboard/api/saas/applications', params);
        return response.data;
    }

    /**
     * 更新数据
     */
    async update(params: ApplicationParams): Promise<Application> {
        const response = await this.client.put('/dashboard/api/saas/applications', params);
        return response.data;
    }

    /**
     * 启用数据
     */
    async enable(id: string): Promise<Application> {
        const response = await this.client.put('/dashboard/api/saas/applications/enable', {params: {id}});
        return response.data;
    }

    /**
     * 禁用数据
     */
    async disable(id: string): Promise<Application> {
        const response = await this.client.put('/dashboard/api/saas/applications/disable', {params: {id}});
        return response.data;
    }

    /**
     * 根据主键删除数据
     */
    async delete(ids: string[]): Promise<number> {
        const response = await this.client.delete('/dashboard/api/saas/applications', {params: {ids}});
        return response.data;
    }

    /**
     * 获取路由列表
     */
    async getRoutes(applicationId: string): Promise<ApplicationRouteParams[]> {
        const response = await this.client.get('/dashboard/api/saas/applications/routes', {params: {applicationId}});
        return response.data;
    }

    /**
     * 新增路由
     */
    async addRoute(applicationId: string, route: ApplicationRouteParams): Promise<Application> {
        const response = await this.client.post('/dashboard/api/saas/applications/routes', {applicationId, route});
        return response.data;
    }

    /**
     * 更新路由
     */
    async updateRoute(applicationId: string, route: ApplicationRouteParams): Promise<Application> {
        const response = await this.client.put('/dashboard/api/saas/applications/routes', {applicationId, route});
        return response.data;
    }

    /**
     * 删除路由
     */
    async deleteRoute(applicationId: string, routeId: string): Promise<number> {
        const response = await this.client.delete('/dashboard/api/saas/applications/routes', {
            params: {
                applicationId,
                routeId
            }
        });
        return response.data;
    }
}

const tenantApi = new TenantApi();
const applicationApi = new ApplicationApi();
export {tenantApi, applicationApi};
export default {tenantApi, applicationApi};
