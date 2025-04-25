/**
 * 广播消息类型定义
 *
 * @author Alan Yeh
 */

import type { ModifiableEntity } from './common';
import type { IdentityAccount } from './identity-account';
import type { MulticastBroadcaster } from './multicast-broadcaster';

/**
 * 消息状态枚举
 *
 * @see central.data.multicast.option.MessageStatus
 */
export type MessageStatus = 'staged' | 'running' | 'retrying' | 'succeed' | 'failed';

/**
 * 推送模式枚举
 *
 * @see central.data.multicast.option.PublishMode
 */
export type PublishMode = 'standard' | 'custom';

/**
 * 广播消息
 *
 * 通过广播器发送的消息记录
 */
export interface MulticastMessage extends ModifiableEntity {
  /** 广播器主键 */
  broadcasterId: string;
  /** 广播器信息 */
  broadcaster?: MulticastBroadcaster;
  /** 消息体 */
  body: string;
  /** 推送模式 */
  mode: PublishMode;
  /** 消息状态 */
  status: MessageStatus;
  /** 创建人信息 */
  creator?: IdentityAccount;
  /** 修改人信息 */
  modifier?: IdentityAccount;
}
