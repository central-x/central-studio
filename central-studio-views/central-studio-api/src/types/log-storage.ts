/**
 * 日志存储器类型定义
 *
 * @author Alan Yeh
 */

import type { ModifiableEntity } from './common';
import type { IdentityAccount } from './identity-account';

/**
 * 日志存储器
 *
 * 用于存储过滤后日志的目标存储
 */
export interface LogStorage extends ModifiableEntity {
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
 * 日志类型枚举
 *
 * @see central.data.log.option.LogType
 */
export type LogType = 'debug' | 'action' | 'network' | 'access' | 'login' | 'db';

/**
 * 日志等级枚举
 *
 * @see central.data.log.option.LogLevel
 */
export type LogLevel = 'info' | 'debug' | 'warn' | 'error';

/**
 * 日志
 */
export interface Log {
  /** 主键 ID */
  id: string;
  /** 日志类型 */
  type: LogType;
  /** 跟踪标识 */
  traceId?: string;
  /** 等级 */
  level: LogLevel;
  /** 记录时间（时间戳） */
  timestamp: number;
  /** 内容 */
  content: string;
  /** 应用主键 */
  applicationId?: string;
  /** 应用标识 */
  applicationCode?: string;
  /** 租户标识 */
  tenantCode?: string;
  /** 微服务主机地址 */
  serverHost?: string;
  /** 微服务端口 */
  serverPort?: string;
  /** 微服务名 */
  service?: string;
  /** 微服务版本号 */
  version?: string;
  /** 线程名称 */
  thread?: string;
  /** 进程标识 */
  pid?: string;
  /** 日志名 */
  logger?: string;
  /** 日志产生位置 */
  location?: string;
  /** 耗时（毫秒） */
  duration?: number;
  /** 请求来源 */
  referer?: string;
  /** 浏览器信息 */
  userAgent?: string;
  /** 客户端 IP */
  remoteHost?: string;
  /** 访问方法 */
  method?: string;
  /** 访问地址 */
  url?: string;
  /** 模块名 */
  module?: string;
  /** 操作行为 */
  action?: string;
  /** 用户主键 */
  accountId?: string;
  /** 用户名（冗余保存） */
  username?: string;
  /** 用户姓名（冗余保存） */
  name?: string;
  /** 创建人 ID */
  creatorId?: string;
  /** 创建时间 */
  createDate?: number;
}
