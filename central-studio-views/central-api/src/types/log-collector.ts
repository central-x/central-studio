/**
 * 日志采集器类型定义
 *
 * @author Alan Yeh
 */

import type { ModifiableEntity } from './common';
import type { IdentityAccount } from './identity-account';

/**
 * 日志采集器
 *
 * 负责从各个服务采集日志的组件
 */
export interface LogCollector extends ModifiableEntity {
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
