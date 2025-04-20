/**
 * 身份账户类型定义
 *
 * @author Alan Yeh
 */

import type { ModifiableEntity } from './common';
import type { IdentityGroup } from './identity-group';
import type { Role } from './role';

/**
 * 身份账户
 *
 * 系统的用户账户
 */
export interface IdentityAccount extends ModifiableEntity {
  /** 用户名（登录账号） */
  username: string;
  /** 邮箱 */
  email?: string;
  /** 手机号 */
  mobile?: string;
  /** 姓名 */
  name: string;
  /** 位置 */
  location?: string;
  /** 个人网站 */
  website?: string;
  /** 头像 */
  avatar?: string;
  /** 是否管理员（三员：系统管理员、安全管理员、安全保密员） */
  admin: boolean;
  /** 是否超级管理员（虚拟账户，不存在数据库表中） */
  supervisor: boolean;
  /** 是否启用 */
  enabled: boolean;
  /** 是否已删除 */
  deleted: boolean;
  /** 配置信息 */
  profile?: IdentityAccountProfile;
  /** 组列表 */
  groups?: IdentityGroup[];
  /** 角色列表 */
  roles?: Role[];
  /** 创建人信息 */
  creator?: IdentityAccount;
  /** 修改人信息 */
  modifier?: IdentityAccount;
}

/**
 * 身份账户配置
 */
export interface IdentityAccountProfile {
  /** 用户保存的壁纸 */
  wallpaper?: string;
}

/**
 * 身份账户与组关系
 */
export interface IdentityAccountGroup {
  /** 主键 ID */
  id: string;
  /** 帐户主键 */
  accountId: string;
  /** 帐户信息 */
  account?: IdentityAccount;
  /** 组主键 */
  groupId: string;
  /** 组信息 */
  group?: IdentityGroup;
  /** 创建人 ID */
  creatorId: string;
  /** 创建时间 */
  createDate: number;
}
