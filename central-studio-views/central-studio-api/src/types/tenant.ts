/**
 * 租户类型定义
 *
 * @author Alan Yeh
 */

import type { ModifiableEntity } from './common';
import type { IdentityAccount } from './identity-account';
import type { Database } from './database';
import type { TenantApplication } from './application';

/**
 * 租户
 *
 * 代表一个独立的租户组织
 */
export interface Tenant extends ModifiableEntity {
  /** 标识 */
  code: string;
  /** 名称 */
  name: string;
  /** 数据库主键 */
  databaseId: string;
  /** 数据库信息 */
  database?: Database;
  /** 是否启用 */
  enabled: boolean;
  /** 备注 */
  remark?: string;
  /** 租用信息（应用列表） */
  applications?: TenantApplication[];
  /** 创建人信息 */
  creator?: IdentityAccount;
  /** 修改人信息 */
  modifier?: IdentityAccount;
}
