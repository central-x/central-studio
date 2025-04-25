/**
 * 通用类型定义
 *
 * @author Alan Yeh
 */

/**
 * 分页结果
 *
 * @template T 数据类型
 */
export interface Page<T> {
    /** 数据列表 */
    data: T[];
    /** 分页信息 */
    pager: {
        /** 页码（从 1 开始） */
        pageIndex: number;
        /** 每页数据行数 */
        pageSize: number;
        /** 分页总数 */
        pageCount: number;
        /** 数据总数 */
        itemCount: number;
    };
}

/**
 * 基础实体
 *
 * 所有业务实体都继承自此接口
 */
export interface Entity {
    /** 主键 ID */
    id: string;
    /** 创建人 ID */
    creatorId: string;
    /** 创建时间（时间戳，epoch millis） */
    createDate: number;
}

/**
 * 可修改实体
 *
 * 包含修改人信息的实体继承自此接口
 */
export interface ModifiableEntity extends Entity {
    /** 修改人 ID */
    modifierId: string;
    /** 修改时间（时间戳，epoch millis） */
    modifyDate: number;
}

/**
 * 通用 ID 参数
 */
export interface IdParams {
    /** 主键 ID */
    id: string;
}

/**
 * 通用 ID 列表参数
 */
export interface IdsParams {
    /** 主键 ID 列表 */
    ids: string[];
}

/**
 * ID 查询参数
 */
export interface IdQuery {
    /** 主键 ID */
    id: string;
}

/**
 * 分页查询参数
 */
export interface PageQuery {
    /** 页码（从 1 开始，默认 1） */
    pageIndex?: number;
    /** 每页数据行数（默认 20） */
    pageSize?: number;
    /** 关键字搜索列表 */
    keywords?: string[];
}

/**
 * 授权主体类型
 *
 * @see central.data.authority.option.PrincipalType
 */
export type PrincipalType = 'account' | 'group';

/**
 * 授权范围类型
 *
 * @see central.data.authority.option.RangeType
 */
export type RangeType = 'account' | 'account_group' | 'account_group_recursion' | 'group' | 'group_recursion';
