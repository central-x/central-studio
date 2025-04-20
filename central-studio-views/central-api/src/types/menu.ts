/**
 * 菜单类型定义
 *
 * @author Alan Yeh
 */

import type { ModifiableEntity } from './common';
import type { Application } from './application';
import type { Permission } from './role';

/**
 * 菜单类型枚举
 *
 * @see central.data.authority.option.MenuType
 */
export type MenuType = 'business' | 'console';

/**
 * 菜单
 *
 * 用于构建系统左侧菜单树
 */
export interface Menu extends ModifiableEntity {
  /** 应用主键 */
  applicationId: string;
  /** 应用信息 */
  application?: Application;
  /** 标识 */
  code: string;
  /** 名称 */
  name: string;
  /** 图标 */
  icon?: string;
  /** 地址 */
  url?: string;
  /** 菜单类型 */
  type: MenuType;
  /** 是否启用 */
  enabled: boolean;
  /** 排序号 */
  order: number;
  /** 描述 */
  remark?: string;
  /** 父菜单主键（为空表示根菜单） */
  parentId?: string;
  /** 父菜单信息 */
  parent?: Menu;
  /** 子菜单 */
  children?: Menu[];
  /** 权限列表 */
  permissions?: Permission[];
}
