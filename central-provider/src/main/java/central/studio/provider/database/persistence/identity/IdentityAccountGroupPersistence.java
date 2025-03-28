/*
 * MIT License
 *
 * Copyright (c) 2022-present Alan Yeh <alan@yeh.cn>
 *
 * Permission is hereby granted, free of charge, to any person obtaining a copy
 * of this software and associated documentation files (the "Software"), to deal
 * in the Software without restriction, including without limitation the rights
 * to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
 * copies of the Software, and to permit persons to whom the Software is
 * furnished to do so, subject to the following conditions:
 *
 * The above copyright notice and this permission notice shall be included in all
 * copies or substantial portions of the Software.
 *
 * THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
 * IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
 * FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
 * AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
 * LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
 * OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
 * SOFTWARE.
 */

package central.studio.provider.database.persistence.identity;

import central.bean.Page;
import central.data.identity.IdentityAccountGroupInput;
import central.lang.Stringx;
import central.sql.data.Entity;
import central.sql.query.Columns;
import central.sql.query.Conditions;
import central.sql.query.Orders;
import central.studio.provider.database.persistence.identity.entity.IdentityAccountGroupEntity;
import central.studio.provider.database.persistence.identity.mapper.IdentityAccountGroupMapper;
import central.util.Listx;
import central.validation.group.Insert;
import central.validation.group.Update;
import jakarta.annotation.Nonnull;
import jakarta.annotation.Nullable;
import jakarta.validation.groups.Default;
import lombok.Setter;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.stereotype.Component;
import org.springframework.validation.annotation.Validated;
import org.springframework.web.server.ResponseStatusException;

import java.util.ArrayList;
import java.util.List;

/// Identity Account Group Relation Persistence
///
/// 帐户组关联持久化
///
/// @author Alan Yeh
@Component
public class IdentityAccountGroupPersistence {

    @Setter(onMethod_ = @Autowired)
    private IdentityAccountGroupMapper mapper;

    /// 根据主键查询数据
    ///
    /// @param id      主键
    /// @param columns 查询字段
    /// @param tenant  租户标识
    public @Nullable IdentityAccountGroupEntity findById(@Nullable String id,
                                                         @Nonnull Columns<? extends IdentityAccountGroupEntity> columns,
                                                         @Nonnull String tenant) {
        if (Stringx.isNullOrBlank(id)) {
            return null;
        }

        return this.mapper.findFirstBy(columns, Conditions.of(IdentityAccountGroupEntity.class).eq(IdentityAccountGroupEntity::getId, id).eq(IdentityAccountGroupEntity::getTenantCode, tenant));
    }

    /// 查询数据
    ///
    /// @param ids     主键
    /// @param columns 查询字段
    /// @param tenant  租户标识
    public @Nonnull List<IdentityAccountGroupEntity> findByIds(@Nullable List<String> ids,
                                                               @Nonnull Columns<? extends IdentityAccountGroupEntity> columns,
                                                               @Nonnull String tenant) {
        if (Listx.isNullOrEmpty(ids)) {
            return new ArrayList<>();
        }

        return this.mapper.findBy(columns, Conditions.of(IdentityAccountGroupEntity.class).in(IdentityAccountGroupEntity::getId, ids).eq(IdentityAccountGroupEntity::getTenantCode, tenant));
    }

    /// 查询数据
    ///
    /// @param limit      获取前 N 条数据
    /// @param offset     偏移量
    /// @param columns    字段列表
    /// @param conditions 过滤条件
    /// @param orders     排序条件
    /// @param tenant     租户标识
    public @Nonnull List<IdentityAccountGroupEntity> findBy(@Nullable Long limit,
                                                            @Nullable Long offset,
                                                            @Nullable Columns<? extends IdentityAccountGroupEntity> columns,
                                                            @Nullable Conditions<? extends IdentityAccountGroupEntity> conditions,
                                                            @Nullable Orders<? extends IdentityAccountGroupEntity> orders,
                                                            @Nonnull String tenant) {
        conditions = Conditions.group(conditions).eq(IdentityAccountGroupEntity::getTenantCode, tenant);
        return this.mapper.findBy(limit, offset, columns, conditions, orders);
    }

    /// 根据条件查询第一条数据
    ///
    /// @param columns    字段列表
    /// @param conditions 过滤条件
    /// @param orders     排序条件
    /// @param tenant     租户标识
    public @Nullable IdentityAccountGroupEntity findFirstBy(@Nullable Columns<? extends IdentityAccountGroupEntity> columns,
                                                            @Nullable Conditions<? extends IdentityAccountGroupEntity> conditions,
                                                            @Nullable Orders<? extends IdentityAccountGroupEntity> orders,
                                                            @Nonnull String tenant) {
        conditions = Conditions.group(conditions).eq(IdentityAccountGroupEntity::getTenantCode, tenant);
        return this.mapper.findFirstBy(columns, conditions, orders);
    }

    /// 分页查询数据
    ///
    /// @param pageIndex  分页下标
    /// @param pageSize   分页大小
    /// @param columns    字段列表
    /// @param conditions 过滤条件
    /// @param orders     排序条件
    /// @param tenant     租户标识
    public @Nonnull Page<IdentityAccountGroupEntity> pageBy(@Nonnull Long pageIndex,
                                                            @Nonnull Long pageSize,
                                                            @Nullable Columns<? extends IdentityAccountGroupEntity> columns,
                                                            @Nullable Conditions<? extends IdentityAccountGroupEntity> conditions,
                                                            @Nullable Orders<? extends IdentityAccountGroupEntity> orders,
                                                            @Nonnull String tenant) {
        conditions = Conditions.group(conditions).eq(IdentityAccountGroupEntity::getTenantCode, tenant);
        return this.mapper.findPageBy(pageIndex, pageSize, columns, conditions, orders);
    }

    /// 查询符合条件的数据数量
    ///
    /// @param conditions 筛选条件
    /// @param tenant     租户标识
    public Long countBy(@Nullable Conditions<? extends IdentityAccountGroupEntity> conditions,
                        @Nonnull String tenant) {
        conditions = Conditions.group(conditions).eq(IdentityAccountGroupEntity::getTenantCode, tenant);
        return this.mapper.countBy(conditions);
    }

    /// 保存数据
    ///
    /// @param input    数据输入
    /// @param operator 操作帐号
    /// @param tenant   租户标识
    /// @return 保存后的数据
    public @Nonnull IdentityAccountGroupEntity insert(@Nonnull @Validated({Insert.class, Default.class}) IdentityAccountGroupInput input,
                                                      @Nonnull String operator,
                                                      @Nonnull String tenant) {
        // 唯一性校验
        if (this.mapper.existsBy(Conditions.of(IdentityAccountGroupEntity.class)
                .eq(IdentityAccountGroupEntity::getAccountId, input.getAccountId())
                .eq(IdentityAccountGroupEntity::getGroupId, input.getGroupId())
                .eq(IdentityAccountGroupEntity::getTenantCode, tenant))) {
            throw new ResponseStatusException(HttpStatus.BAD_REQUEST, Stringx.format("已存在关联[accountId={}, groupId={}]", input.getAccountId(), input.getGroupId()));
        }

        var entity = new IdentityAccountGroupEntity();
        entity.fromInput(input);
        entity.setTenantCode(tenant);
        entity.updateCreator(operator);
        this.mapper.insert(entity);

        return entity;
    }

    /// 更新数据
    ///
    /// @param input    数据输入
    /// @param operator 操作人
    /// @param tenant   租户标识
    public @Nonnull IdentityAccountGroupEntity update(@Nonnull @Validated({Update.class, Default.class}) IdentityAccountGroupInput input,
                                                      @Nonnull String operator,
                                                      @Nonnull String tenant) {
        var entity = this.mapper.findFirstBy(Conditions.of(IdentityAccountGroupEntity.class).eq(IdentityAccountGroupEntity::getId, input.getId()).eq(IdentityAccountGroupEntity::getTenantCode, tenant));
        if (entity == null) {
            throw new ResponseStatusException(HttpStatus.BAD_REQUEST, Stringx.format("数据[id={}]不存在", input.getId()));
        }

        entity.fromInput(input);
        entity.updateModifier(operator);
        this.mapper.update(entity);

        return entity;
    }

    /// 批量保存数据
    ///
    /// @param inputs   数据输入
    /// @param operator 操作人
    /// @param tenant   租户标识
    /// @return 保存后的数据
    public @Nonnull List<IdentityAccountGroupEntity> insertBatch(@Nullable @Validated({Insert.class, Default.class}) List<IdentityAccountGroupInput> inputs,
                                                                 @Nonnull String operator,
                                                                 @Nonnull String tenant) {
        return Listx.asStream(inputs).map(it -> this.insert(it, operator, tenant)).toList();
    }

    /// 批量更新数据
    ///
    /// @param inputs   数据输入
    /// @param operator 操作人
    /// @param tenant   租户标识
    public @Nonnull List<IdentityAccountGroupEntity> updateBatch(@Nullable @Validated({Update.class, Default.class}) List<IdentityAccountGroupInput> inputs,
                                                                 @Nonnull String operator,
                                                                 @Nonnull String tenant) {
        return Listx.asStream(inputs).map(it -> this.update(it, operator, tenant)).toList();
    }

    /// 根据主键删除数据
    ///
    /// @param ids    主键
    /// @param tenant 租户标识
    /// @return 受影响数据量
    public long deleteByIds(@Nonnull List<String> ids,
                            @Nonnull String tenant) {
        if (Listx.isNullOrEmpty(ids)) {
            return 0;
        }

        return this.mapper.deleteBy(Conditions.of(IdentityAccountGroupEntity.class).in(IdentityAccountGroupEntity::getId, ids).eq(IdentityAccountGroupEntity::getTenantCode, tenant));
    }

    /// 根据条件删除数据
    ///
    /// @param conditions 条件
    /// @param tenant     租户标识
    /// @return 受影响数据量
    public long deleteBy(@Nonnull Conditions<? extends IdentityAccountGroupEntity> conditions,
                         @Nonnull String tenant) {
        var ids = this.mapper.findBy(Columns.of(Entity::getId), Conditions.group(conditions).eq(IdentityAccountGroupEntity::getTenantCode, tenant)).stream()
                .map(Entity::getId).toList();
        return this.deleteByIds(ids, tenant);
    }
}
