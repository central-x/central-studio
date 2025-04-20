/**
 * SaaS 应用类型定义
 *
 * @author Alan Yeh
 */

import type { ModifiableEntity } from './common';
import type { IdentityAccount } from './identity-account';

/**
 * 应用路由
 *
 * 定义应用的路由规则，用于网关路由转发
 */
export interface ApplicationRoute {
  /** 上下文路径 */
  contextPath: string;
  /** 服务地址 */
  url: string;
  /** 是否启用 */
  enabled: boolean;
  /** 备注 */
  remark: string;
}

/**
 * 应用
 *
 * 代表一个微服务应用
 */
export interface Application extends ModifiableEntity {
  /** 标识 */
  code: string;
  /** 名称 */
  name: string;
  /** 图标 */
  logo: string;
  /** 服务地址 */
  url: string;
  /** 上下文路径 */
  contextPath: string;
  /** 业务视图首页 */
  businessView: string;
  /** 管理视图首页 */
  consoleView: string;
  /** 密钥 */
  secret?: string;
  /** 是否启用 */
  enabled: boolean;
  /** 备注 */
  remark?: string;
  /** 路由列表 */
  routes?: ApplicationRoute[];
  /** 创建人信息 */
  creator?: IdentityAccount;
  /** 修改人信息 */
  modifier?: IdentityAccount;
}

/**
 * 租户与应用关联关系
 */
export interface TenantApplication extends ModifiableEntity {
  /** 租户主键 */
  tenantId: string;
  /** 租户信息 */
  tenant?: any;
  /** 应用主键 */
  applicationId: string;
  /** 应用信息 */
  application?: Application;
  /** 是否启用 */
  enabled: boolean;
  /** 是否为主要（访问租户时不带路径则跳转到此应用） */
  primary: boolean;
  /** 创建人信息 */
  creator?: IdentityAccount;
  /** 修改人信息 */
  modifier?: IdentityAccount;
}
