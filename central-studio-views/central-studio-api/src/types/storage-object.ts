/**
 * 存储对象类型定义
 *
 * @author Alan Yeh
 */

import type { ModifiableEntity } from './common';
import type { IdentityAccount } from './identity-account';
import type { StorageBucket } from './storage-bucket';

/**
 * 存储对象
 *
 * 存储在桶中的文件对象
 */
export interface StorageObject extends ModifiableEntity {
  /** 存储桶主键 */
  bucketId: string;
  /** 存储桶信息 */
  bucket?: StorageBucket;
  /** 文件名 */
  name: string;
  /** 扩展名 */
  extension: string;
  /** 文件大小（字节） */
  size: number;
  /** 摘要（sha256） */
  digest: string;
  /** 存储键 */
  key?: string;
  /** 确认状态（未确认的对象会被清除） */
  confirmed: boolean;
  /** 创建人信息 */
  creator?: IdentityAccount;
  /** 修改人信息 */
  modifier?: IdentityAccount;
}
