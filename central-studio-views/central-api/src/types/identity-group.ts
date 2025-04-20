/**
 * 身份组类型定义
 *
 * @author Alan Yeh
 */

import type { ModifiableEntity } from './common';
import type { IdentityAccount } from './identity-account';

/**
 * 组类型枚举
 *
 * @see central.data.identity.option.IdentityGroupType
 */
export type IdentityGroupType = 'area' | 'unit' | 'department';

/**
 * 身份组
 *
 * 用于组织和管理多个身份账户的组
 */
export interface IdentityGroup extends ModifiableEntity {
  /** 上级组主键（为空表示根组） */
  parentId?: string;
  /** 上级组信息 */
  parent?: IdentityGroup;
  /** 标识 */
  code: string;
  /** 名称 */
  name: string;
  /** 类型 */
  type: IdentityGroupType;
  /** 排序号 */
  order: number;
  /** 子组 */
  children?: IdentityGroup[];
  /** 创建人信息 */
  creator?: IdentityAccount;
  /** 修改人信息 */
  modifier?: IdentityAccount;
}
