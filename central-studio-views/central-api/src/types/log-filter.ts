/**
 * 日志过滤器类型定义
 *
 * @author Alan Yeh
 */

import type { ModifiableEntity } from './common';
import type { IdentityAccount } from './identity-account';
import type { LogCollector } from './log-collector';
import type { LogStorage } from './log-storage';

/**
 * 日志断言
 */
export interface LogPredicate {
  /** 类型 */
  type: string;
  /** 初始化参数（JSON 格式） */
  params: string;
}

/**
 * 日志过滤器
 *
 * 用于过滤采集到的日志内容
 */
export interface LogFilter extends ModifiableEntity {
  /** 标识 */
  code: string;
  /** 名称 */
  name: string;
  /** 是否启用 */
  enabled: boolean;
  /** 备注 */
  remark?: string;
  /** 采集器列表 */
  collectors?: LogCollector[];
  /** 存储器列表 */
  storages?: LogStorage[];
  /** 断言列表 */
  predicates?: LogPredicate[];
  /** 创建人信息 */
  creator?: IdentityAccount;
  /** 修改人信息 */
  modifier?: IdentityAccount;
}
