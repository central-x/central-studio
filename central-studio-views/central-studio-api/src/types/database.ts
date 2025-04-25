/**
 * 数据库类型定义
 *
 * @author Alan Yeh
 */

import type { ModifiableEntity } from './common';
import type { IdentityAccount } from './identity-account';
import type { Application } from './application';

/**
 * 数据库类型枚举
 *
 * @see central.data.system.option.DatabaseType
 */
export type DatabaseType = 'mysql' | 'oracle' | 'dameng' | 'kingbase' | 'oscar' | 'highgo' | 'h2' | 'postgresql' | 'vasebase';

/**
 * 数据库属性
 */
export interface DatabaseProperties {
  /** 驱动 */
  driver: string;
  /** 连接字符串 */
  url: string;
  /** 用户名 */
  username: string;
  /** 密码 */
  password?: string;
}

/**
 * 数据库
 *
 * 定义系统可以连接的数据库实例
 */
export interface Database extends ModifiableEntity {
  /** 应用主键 */
  applicationId: string;
  /** 应用信息 */
  application?: Application;
  /** 标识 */
  code: string;
  /** 名称 */
  name: string;
  /** 类型 */
  type: DatabaseType;
  /** 是否启用 */
  enabled: boolean;
  /** 备注 */
  remark?: string;
  /** 主数据库属性 */
  master?: DatabaseProperties;
  /** 从数据库属性列表 */
  slaves?: DatabaseProperties[];
  /** 初始化参数（JSON 格式） */
  params: string;
  /** 创建人信息 */
  creator?: IdentityAccount;
  /** 修改人信息 */
  modifier?: IdentityAccount;
}
