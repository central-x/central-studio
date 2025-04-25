/**
 * 广播器类型定义
 *
 * @author Alan Yeh
 */

import type { ModifiableEntity } from './common';
import type { IdentityAccount } from './identity-account';
import type { Application } from './application';

/**
 * 广播器
 *
 * 用于向多个客户端推送消息的广播服务
 */
export interface MulticastBroadcaster extends ModifiableEntity {
  /** 应用主键 */
  applicationId: string;
  /** 应用信息 */
  application?: Application;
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
