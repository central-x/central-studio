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
import central.data.identity.IdentityAccountInput;
import central.lang.Stringx;
import central.sql.data.Entity;
import central.sql.query.Columns;
import central.sql.query.Conditions;
import central.sql.query.Orders;
import central.studio.provider.ProviderProperties;
import central.studio.provider.database.persistence.identity.entity.IdentityAccountEntity;
import central.studio.provider.database.persistence.identity.entity.IdentityAccountGroupEntity;
import central.studio.provider.database.persistence.identity.mapper.IdentityAccountMapper;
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
import java.util.Objects;

/// Identity Account Persistence
///
/// 帐户持久化
///
/// @author Alan Yeh
@Component
public class IdentityAccountPersistence {

    @Setter(onMethod_ = @Autowired)
    private IdentityAccountMapper mapper;

    @Setter(onMethod_ = @Autowired)
    private ProviderProperties properties;

    @Setter(onMethod_ = @Autowired)
    private IdentityAccountGroupPersistence accountGroupPersistence;

    /// 获取超级管理员帐号信息
    ///
    /// @param tenant 租户标识
    public @Nonnull IdentityAccountEntity getSupervisor(@Nonnull String tenant) {
        var props = this.properties.getSupervisor();

        var supervisor = new IdentityAccountEntity();
        supervisor.setId(props.getUsername());
        supervisor.setUsername(props.getUsername());
        supervisor.setEmail(props.getEmail());
        supervisor.setMobile(null);
        supervisor.setName(props.getName());
        supervisor.setLocation(props.getLocation());
        supervisor.setWebsite(props.getWebsite());
        supervisor.setAvatar(props.getAvatar());
        supervisor.setAdmin(Boolean.TRUE);
        supervisor.setEnabled(props.getEnabled());
        supervisor.setDeleted(Boolean.FALSE);
        supervisor.setTenantCode(tenant);
        supervisor.updateCreator(props.getUsername());
        return supervisor;
    }

    /// 判断指定主键的帐户是否超级管理员
    ///
    /// @param accountId 帐户主键
    public Boolean isSupervisor(String accountId) {
        return Objects.equals(this.properties.getSupervisor().getUsername(), accountId);
    }

    /// 根据主键查询数据
    ///
    /// @param id      主键
    /// @param columns 字段列表
    /// @param tenant  租户标识
    public @Nullable IdentityAccountEntity findById(@Nullable String id,
                                                    @Nullable Columns<? extends IdentityAccountEntity> columns,
                                                    @Nonnull String tenant) {
        if (Stringx.isNullOrBlank(id)) {
            return null;
        }

        if (Objects.equals(this.properties.getSupervisor().getUsername(), id)) {
            return this.getSupervisor(tenant);
        }

        return this.mapper.findFirstBy(columns, Conditions.of(IdentityAccountEntity.class).eq(IdentityAccountEntity::getId, id).eq(IdentityAccountEntity::getTenantCode, tenant));
    }

    /// 查询数据
    ///
    /// @param ids     主键
    /// @param columns 字段列表
    /// @param tenant  租户标识
    public @Nonnull List<IdentityAccountEntity> findByIds(@Nullable List<String> ids,
                                                          @Nullable Columns<? extends IdentityAccountEntity> columns,
                                                          @Nonnull String tenant) {
        if (Listx.isNullOrEmpty(ids)) {
            return new ArrayList<>();
        }

        var entities = this.mapper.findBy(columns, Conditions.of(IdentityAccountEntity.class).in(IdentityAccountEntity::getId, ids).eq(IdentityAccountEntity::getTenantCode, tenant));

        // 添加超级管理员数据，因此超级管理员的数据不在数据库里
        if (ids.contains(this.properties.getSupervisor().getUsername())) {
            entities.add(this.getSupervisor(tenant));
        }

        return entities;
    }

    /// 查询数据
    ///
    /// @param limit      获取前 N 条数据
    /// @param offset     偏移量
    /// @param columns    字段列表
    /// @param conditions 过滤条件
    /// @param orders     排序条件
    /// @param tenant     租户标识
    public @Nonnull List<IdentityAccountEntity> findBy(@Nullable Long limit,
                                                       @Nullable Long offset,
                                                       @Nullable Columns<? extends IdentityAccountEntity> columns,
                                                       @Nullable Conditions<? extends IdentityAccountEntity> conditions,
                                                       @Nullable Orders<? extends IdentityAccountEntity> orders,
                                                       @Nonnull String tenant) {
        conditions = Conditions.group(conditions).eq(IdentityAccountEntity::getTenantCode, tenant);
        return this.mapper.findBy(limit, offset, columns, conditions, orders);
    }

    /// 根据条件查询第一条数据
    ///
    /// @param columns    字段列表
    /// @param conditions 过滤条件
    /// @param orders     排序条件
    /// @param tenant     租户标识
    public @Nullable IdentityAccountEntity findFirstBy(@Nullable Columns<? extends IdentityAccountEntity> columns,
                                                       @Nullable Conditions<? extends IdentityAccountEntity> conditions,
                                                       @Nullable Orders<? extends IdentityAccountEntity> orders,
                                                       @Nonnull String tenant) {
        conditions = Conditions.group(conditions).eq(IdentityAccountEntity::getTenantCode, tenant);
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
    public @Nonnull Page<IdentityAccountEntity> pageBy(@Nonnull Long pageIndex,
                                                       @Nonnull Long pageSize,
                                                       @Nullable Columns<? extends IdentityAccountEntity> columns,
                                                       @Nullable Conditions<? extends IdentityAccountEntity> conditions,
                                                       @Nullable Orders<? extends IdentityAccountEntity> orders,
                                                       @Nonnull String tenant) {
        conditions = Conditions.group(conditions).eq(IdentityAccountEntity::getTenantCode, tenant);
        return this.mapper.findPageBy(pageIndex, pageSize, columns, conditions, orders);
    }

    /// 查询符合条件的数据数量
    ///
    /// @param conditions 筛选条件
    /// @param tenant     租户标识
    public Long countBy(@Nullable Conditions<? extends IdentityAccountEntity> conditions,
                        @Nonnull String tenant) {
        conditions = Conditions.group(conditions).eq(IdentityAccountEntity::getTenantCode, tenant);
        return this.mapper.countBy(conditions);
    }

    /// 保存数据
    ///
    /// @param input    数据输入
    /// @param operator 操作帐号
    /// @param tenant   租户标识
    /// @return 保存后的数据
    public @Nonnull IdentityAccountEntity insert(@Nonnull @Validated({Insert.class, Default.class}) IdentityAccountInput input,
                                                 @Nonnull String operator,
                                                 @Nonnull String tenant) {
        // 帐号唯一性校验
        if (this.mapper.existsBy(Conditions.of(IdentityAccountEntity.class).eq(IdentityAccountEntity::getUsername, input.getUsername()).eq(IdentityAccountEntity::getTenantCode, tenant))) {
            throw new ResponseStatusException(HttpStatus.BAD_REQUEST, Stringx.format("已存在帐号[username={}]", input.getUsername()));
        }

        // 邮箱唯一性校验
        if (this.mapper.existsBy(Conditions.of(IdentityAccountEntity.class).eq(IdentityAccountEntity::getEmail, input.getEmail()).eq(IdentityAccountEntity::getTenantCode, tenant))) {
            throw new ResponseStatusException(HttpStatus.BAD_REQUEST, Stringx.format("已存在帐号[email={}]", input.getEmail()));
        }

        // 手机号唯一性校验
        if (this.mapper.existsBy(Conditions.of(IdentityAccountEntity.class).eq(IdentityAccountEntity::getMobile, input.getMobile()).eq(IdentityAccountEntity::getTenantCode, tenant))) {
            throw new ResponseStatusException(HttpStatus.BAD_REQUEST, Stringx.format("已存在帐号[mobile={}]", input.getMobile()));
        }

        var entity = new IdentityAccountEntity();
        entity.fromInput(input);
        entity.setAdmin(Boolean.FALSE);
        entity.setTenantCode(tenant);
        entity.updateCreator(operator);
        this.mapper.insert(entity);

        return entity;
    }

    /// 批量保存数据
    ///
    /// @param inputs   数据输入
    /// @param operator 操作人
    /// @param tenant   租户标识
    public @Nonnull List<IdentityAccountEntity> insertBatch(@Nullable @Validated({Update.class, Default.class}) List<IdentityAccountInput> inputs,
                                                            @Nonnull String operator,
                                                            @Nonnull String tenant) {
        return Listx.asStream(inputs).map(it -> this.insert(it, operator, tenant)).toList();
    }

    /// 更新数据
    ///
    /// @param input    数据输入
    /// @param operator 操作人
    /// @param tenant   租户标识
    public @Nonnull IdentityAccountEntity update(@Nonnull @Validated({Update.class, Default.class}) IdentityAccountInput input,
                                                 @Nonnull String operator,
                                                 @Nonnull String tenant) {
        var entity = this.mapper.findFirstBy(Conditions.of(IdentityAccountEntity.class).eq(IdentityAccountEntity::getId, input.getId()).eq(IdentityAccountEntity::getTenantCode, tenant));
        if (entity == null) {
            throw new ResponseStatusException(HttpStatus.BAD_REQUEST, Stringx.format("数据[id={}]不存在", input.getId()));
        }

        // 帐号唯一性校验
        if (!Objects.equals(entity.getUsername(), input.getUsername())) {
            if (this.mapper.existsBy(Conditions.of(IdentityAccountEntity.class).eq(IdentityAccountEntity::getUsername, input.getUsername()).eq(IdentityAccountEntity::getTenantCode, tenant))) {
                throw new ResponseStatusException(HttpStatus.BAD_REQUEST, Stringx.format("已存在帐号[username={}]", input.getUsername()));
            }
        }

        // 邮箱唯一性校验
        if (Stringx.isNotBlank(input.getEmail()) && !Objects.equals(entity.getEmail(), input.getEmail())) {
            if (this.mapper.existsBy(Conditions.of(IdentityAccountEntity.class).eq(IdentityAccountEntity::getEmail, input.getEmail()).eq(IdentityAccountEntity::getTenantCode, tenant))) {
                throw new ResponseStatusException(HttpStatus.BAD_REQUEST, Stringx.format("已存在帐号[email={}]", input.getEmail()));
            }
        }

        // 手机号唯一性校验
        if (Stringx.isNotBlank(input.getMobile()) && !Objects.equals(entity.getMobile(), input.getMobile())) {
            if (this.mapper.existsBy(Conditions.of(IdentityAccountEntity.class).eq(IdentityAccountEntity::getMobile, input.getMobile()).eq(IdentityAccountEntity::getTenantCode, tenant))) {
                throw new ResponseStatusException(HttpStatus.BAD_REQUEST, Stringx.format("已存在帐号[mobile={}]", input.getMobile()));
            }
        }

        entity.fromInput(input);
        entity.updateModifier(operator);
        this.mapper.update(entity);

        return entity;
    }

    /// 批量更新数据
    ///
    /// @param inputs   数据输入
    /// @param operator 操作人
    /// @param tenant   租户标识
    public @Nonnull List<IdentityAccountEntity> updateBatch(@Nullable @Validated({Update.class, Default.class}) List<IdentityAccountInput> inputs,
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

        var effected = this.mapper.deleteBy(Conditions.of(IdentityAccountEntity.class).in(IdentityAccountEntity::getId, ids).eq(IdentityAccountEntity::getTenantCode, tenant));
        if (effected > 0L) {
            // 级联删除
            accountGroupPersistence.deleteBy(Conditions.of(IdentityAccountGroupEntity.class).in(IdentityAccountGroupEntity::getAccountId, ids), tenant);
        }
        return effected;
    }

    /// 根据条件删除数据
    ///
    /// @param conditions 条件
    /// @param tenant     租户标识
    /// @return 受影响数据量
    public long deleteBy(@Nonnull Conditions<? extends IdentityAccountEntity> conditions,
                         @Nonnull String tenant) {
        var ids = this.mapper.findBy(Columns.of(Entity::getId), Conditions.group(conditions).eq(IdentityAccountEntity::getTenantCode, tenant)).stream()
                .map(Entity::getId).toList();
        return this.deleteByIds(ids, tenant);
    }
}
