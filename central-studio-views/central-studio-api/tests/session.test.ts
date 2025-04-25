/**
 * Session API 集成测试
 *
 * 使用实际后端接口进行测试
 *
 * @author Alan Yeh
 */

import { describe, it, expect, beforeAll } from 'vitest';
import { createTestClient } from './helpers/test-client';
import { SessionApi } from '../src/session';
import { AxiosInstance } from 'axios';


describe('SessionApi', () => {
  let client: AxiosInstance;

  beforeAll(async () => {
    client = await createTestClient();
  });

  describe('getAccount', () => {
    it('应该获取当前用户信息', async () => {
      const sessionApi = new SessionApi(client);
      const account = await sessionApi.getAccount();

      expect(account).toBeDefined();
      expect(account.username).toBeDefined();
    });
  });

  describe('getApplications', () => {
    it('应该获取应用列表', async () => {
      const sessionApi = new SessionApi(client);
      const apps = await sessionApi.getApplications();

      expect(Array.isArray(apps)).toBe(true);
    });
  });

  describe('getMenus', () => {
    it('应该获取指定应用的菜单列表', async () => {
      const sessionApi = new SessionApi(client);
      const apps = await sessionApi.getApplications();
      if (apps.length === 0) {
        console.log('无可用应用，跳过菜单测试');
        return;
      }

      const appId = apps[0].id;
      const menus = await sessionApi.getMenus(appId);

      expect(Array.isArray(menus)).toBe(true);
    });
  });

  describe('getPermissions', () => {
    it('应该获取指定应用的权限列表', async () => {
      const sessionApi = new SessionApi(client);
      const apps = await sessionApi.getApplications();
      if (apps.length === 0) {
        console.log('无可用应用，跳过权限测试');
        return;
      }

      const appId = apps[0].id;
      const permissions = await sessionApi.getPermissions(appId);

      expect(Array.isArray(permissions)).toBe(true);
    });
  });

  describe('updatePassword', () => {
    it('应该更新密码（相同密码）', async () => {
      const sessionApi = new SessionApi(client);
      const result = await sessionApi.updatePassword({
        oldPassword: 'x.123456',
        newPassword: 'x.123456',
      });

      expect(result).toBe(true);
    });
  });
});
