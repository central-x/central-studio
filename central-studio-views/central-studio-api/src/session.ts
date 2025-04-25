/**
 * Session API
 *
 * 会话管理
 *
 * @author Alan Yeh
 */

import {AxiosInstance} from 'axios';
import {Application, IdentityAccount, Menu} from './types';
import {getClient} from './client';

export interface SessionAccount extends Omit<IdentityAccount, 'password' | 'groupId'> {
    password?: string;
    groupId?: string;
}

export interface UpdatePasswordParams {
    oldPassword: string;
    newPassword: string;
}

/**
 * Session API 客户端
 */
export class SessionApi {
    constructor(client?: AxiosInstance) {
        this.client = client ?? getClient();
    }

    private client: AxiosInstance;

    /**
     * 获取当前用户信息
     */
    async getAccount(): Promise<SessionAccount> {
        const response = await this.client.get('/dashboard/api/session/account');
        return response.data;
    }

    /**
     * 获取当前用户可以访问的应用列表
     */
    async getApplications(): Promise<Application[]> {
        const response = await this.client.get('/dashboard/api/session/applications');
        return response.data;
    }

    /**
     * 获取当前用户在指定应用下可以访问的菜单列表
     * @param applicationId 应用主键
     */
    async getMenus(applicationId: string): Promise<Menu[]> {
        const response = await this.client.get('/dashboard/api/session/applications/menus', {params: {applicationId}});
        return response.data;
    }

    /**
     * 获取当前用户在指定应用下可以访问的权限列表
     * @param applicationId 应用主键
     */
    async getPermissions(applicationId: string): Promise<string[]> {
        const response = await this.client.get('/dashboard/api/session/applications/permissions', {params: {applicationId}});
        return response.data;
    }

    /**
     * 更新密码
     */
    async updatePassword(params: UpdatePasswordParams): Promise<boolean> {
        const response = await this.client.post('/dashboard/api/session/password', params);
        return response.data;
    }
}

const sessionApi = new SessionApi();
export default sessionApi;
