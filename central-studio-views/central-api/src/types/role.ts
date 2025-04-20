/**
 * 角色权限类型定义
 *
 * @author Alan Yeh
 */

import type { ModifiableEntity, PrincipalType, RangeType } from './common';
import type { IdentityAccount } from './identity-account';
import type { Application } from './application';
import type { Menu } from './menu';
import type { IdentityGroup } from './identity-group';

/**
 * 授权范围分类枚举
 *
 * @see central.data.authority.option.RangeCategory
 */
export type RangeCategory = 'organization' | 'data';

/**
 * 角色
 *
 * 用于权限管理的角色
 */
export interface Role extends ModifiableEntity {
  /** 应用主键 */
  applicationId: string;
  /** 应用信息 */
  application?: Application;
  /** 标识 */
  code: string;
  /** 名称 */
  name: string;
  /** 是否启用 */
  enabled: boolean;
  /** 备注 */
  remark?: string;
  /** 创建人信息 */
  creator?: IdentityAccount;
  /** 修改人信息 */
  modifier?: IdentityAccount;
}

/**
 * 权限
 *
 * 菜单或按钮的权限标识
 */
export interface Permission extends ModifiableEntity {
  /** 应用主键 */
  applicationId: string;
  /** 应用信息 */
  application?: Application;
  /** 菜单主键 */
  menuId: string;
  /** 菜单信息 */
  menu?: Menu;
  /** 标识 */
  code: string;
  /** 名称 */
  name: string;
  /** 创建人信息 */
  creator?: IdentityAccount;
  /** 修改人信息 */
  modifier?: IdentityAccount;
}

/**
 * 角色权限关联
 *
 * 记录角色与权限（菜单/按钮）的关联关系
 */
export interface RolePermission {
  /** 主键 ID */
  id: string;
  /** 应用主键 */
  applicationId: string;
  /** 应用信息 */
  application?: Application;
  /** 角色主键 */
  roleId: string;
  /** 角色信息 */
  role?: Role;
  /** 权限主键 */
  permissionId: string;
  /** 权限信息 */
  permission?: Permission;
  /** 创建人 ID */
  creatorId: string;
  /** 创建时间 */
  createDate: number;
}

/**
 * 角色主体关联
 *
 * 记录角色与用户/用户组的关联关系
 */
export interface RolePrincipal {
  /** 主键 ID */
  id: string;
  /** 应用主键 */
  applicationId: string;
  /** 应用信息 */
  application?: Application;
  /** 角色主键 */
  roleId: string;
  /** 角色信息 */
  role?: Role;
  /** 授权主体主键（用户 ID 或用户组 ID） */
  principalId: string;
  /** 授权主体类型 */
  type: PrincipalType;
  /** 帐号信息（当 type 为 account 时） */
  account?: IdentityAccount;
  /** 组信息（当 type 为 group 时） */
  group?: IdentityGroup;
  /** 创建人 ID */
  creatorId: string;
  /** 创建时间 */
  createDate: number;
}

/**
 * 角色数据范围关联
 *
 * 记录角色的数据权限范围
 */
export interface RoleRange {
  /** 主键 ID */
  id: string;
  /** 应用主键 */
  applicationId: string;
  /** 应用信息 */
  application?: Application;
  /** 角色主键 */
  roleId: string;
  /** 角色信息 */
  role?: Role;
  /** 范围分类 */
  category: RangeCategory;
  /** 授权数据类型 */
  type: RangeType;
  /** 数据主键 */
  dataId: string;
  /** 创建人 ID */
  creatorId: string;
  /** 创建时间 */
  createDate: number;
}
