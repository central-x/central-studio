/**
 * 存储桶类型定义
 *
 * @author Alan Yeh
 */

import type { ModifiableEntity } from './common';
import type { IdentityAccount } from './identity-account';
import type { Application } from './application';

/**
 * 存储桶
 *
 * 用于存储文件的容器，类似于 OSS 的 Bucket
 */
export interface StorageBucket extends ModifiableEntity {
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

/**
 * 存储文件
 *
 * 存储在桶中的文件或文件夹
 */
export interface StorageFile extends ModifiableEntity {
  /** 存储桶主键 */
  bucketId: string;
  /** 存储桶信息 */
  bucket?: StorageBucket;
  /** 父文件夹主键 */
  parentId?: string;
  /** 父文件夹信息 */
  parent?: StorageFile;
  /** 标识 */
  code: string;
  /** 名称 */
  name: string;
  /** 扩展名 */
  extension: string;
  /** 是否文件夹 */
  directory: boolean;
  /** 确认状态（未确认的文件会被清除） */
  confirmed: boolean;
  /** 子文件 */
  children?: StorageFile[];
  /** 创建人信息 */
  creator?: IdentityAccount;
  /** 修改人信息 */
  modifier?: IdentityAccount;
}
