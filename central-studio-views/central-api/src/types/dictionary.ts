/**
 * 字典类型定义
 *
 * @author Alan Yeh
 */

import type { ModifiableEntity } from './common';
import type { IdentityAccount } from './identity-account';
import type { Application } from './application';

/**
 * 字典项
 *
 * 注意：DictionaryItem 是以 JSON 方式存储在 Dictionary 内的，没有单独的 CRUD 操作
 */
export interface DictionaryItem {
  /** 标识 */
  code: string;
  /** 名称 */
  name: string;
  /** 是否主选项 */
  primary: boolean;
  /** 排序号 */
  order: number;
}

/**
 * 字典
 *
 * 用于存储系统配置选项的键值对
 */
export interface Dictionary extends ModifiableEntity {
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
  remark: string;
  /** 字典项列表 */
  items?: DictionaryItem[];
  /** 创建人信息 */
  creator?: IdentityAccount;
  /** 修改人信息 */
  modifier?: IdentityAccount;
}
