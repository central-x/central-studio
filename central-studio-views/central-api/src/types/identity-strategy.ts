/**
 * 身份认证策略类型定义
 *
 * @author Alan Yeh
 */

import type { ModifiableEntity } from './common';
import type { IdentityAccount } from './identity-account';

/**
 * 身份认证策略
 *
 * 用于配置系统的认证方式
 */
export interface IdentityStrategy extends ModifiableEntity {
  /** 标识 */
  code: string;
  /** 名称 */
  name: string;
  /** 类型 */
  type: string;
  /** 是否启用 */
  enabled: boolean;
  /** 备注 */
  remark?: string;
  /** 初始化参数（JSON 格式） */
  params: string;
  /** 创建人信息 */
  creator?: IdentityAccount;
  /** 修改人信息 */
  modifier?: IdentityAccount;
}

/**
 * 密码
 */
export interface IdentityPassword {
  /** 主键 ID */
  id: string;
  /** 帐户主键 */
  accountId: string;
  /** 帐户信息 */
  account?: any;
  /** 密码值 */
  value: string;
  /** 是否启用 */
  enabled: boolean;
  /** 创建人 ID */
  creatorId: string;
  /** 创建时间 */
  createDate: number;
}

/**
 * 认证记录
 */
export interface IdentityRecord extends ModifiableEntity {
  /** 会话主键 */
  sessionId: string;
  /** 终端类型 */
  endpoint: string;
  /** 主机归属地 */
  address: string;
  /** 主机地址 */
  host: string;
  /** 设备 */
  device: string;
  /** 创建人信息 */
  creator?: IdentityAccount;
  /** 修改人信息 */
  modifier?: IdentityAccount;
}
