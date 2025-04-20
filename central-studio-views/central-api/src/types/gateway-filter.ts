/**
 * 网关过滤器类型定义
 *
 * @author Alan Yeh
 */

import type { ModifiableEntity } from './common';
import type { IdentityAccount } from './identity-account';

/**
 * 网关断言
 */
export interface GatewayPredicate {
  /** 类型 */
  type: string;
  /** 参数（JSON 格式） */
  params: string;
}

/**
 * 网关过滤器
 *
 * 用于网关的过滤器配置，控制请求的路由和处理
 */
export interface GatewayFilter extends ModifiableEntity {
  /** 类型 */
  type: string;
  /** 匹配路径 */
  path: string;
  /** 排序号 */
  order: number;
  /** 是否启用 */
  enabled: boolean;
  /** 备注 */
  remark?: string;
  /** 初始化参数（JSON 格式） */
  params: string;
  /** 断言列表 */
  predicates?: GatewayPredicate[];
  /** 创建人信息 */
  creator?: IdentityAccount;
  /** 修改人信息 */
  modifier?: IdentityAccount;
}
