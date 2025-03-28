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

package central.studio.dashboard.logic.identity;

import central.bean.Page;
import central.data.identity.IdentityAccount;
import central.data.identity.IdentityAccountInput;
import central.lang.Stringx;
import central.provider.graphql.identity.IdentityAccountProvider;
import central.sql.query.Conditions;
import central.sql.query.Orders;
import central.util.Collectionx;
import central.validation.group.Insert;
import central.validation.group.Update;
import jakarta.annotation.Nonnull;
import jakarta.annotation.Nullable;
import jakarta.validation.groups.Default;
import lombok.Setter;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.stereotype.Service;
import org.springframework.validation.annotation.Validated;
import org.springframework.web.server.ResponseStatusException;

import java.util.List;

/// Account Logic
///
/// 帐户业务逻辑
///
/// @author Alan Yeh
@Service
public class IdentityAccountLogic {

    @Setter(onMethod_ = @Autowired)
    private IdentityAccountProvider provider;

    /// 如用用户没有指定排序条件，则构建默认的排序条件
    ///
    /// @param orders 用户指定的排序条件
    private Orders<IdentityAccount> getDefaultOrders(Orders<IdentityAccount> orders) {
        if (Collectionx.isNotEmpty(orders)) {
            return orders;
        }
        return Orders.of(IdentityAccount.class).desc(IdentityAccount::getUsername);
    }

    /// 分页查询
    ///
    /// @param pageIndex  分页下标
    /// @param pageSize   分页大小
    /// @param conditions 筛选条件
    /// @param orders     排序条件
    /// @param tenant     租户标识
    /// @return 分页数据
    public Page<IdentityAccount> pageBy(@Nonnull Long pageIndex, @Nonnull Long pageSize, @Nullable Conditions<IdentityAccount> conditions, @Nullable Orders<IdentityAccount> orders, @Nonnull String tenant) {
        orders = this.getDefaultOrders(orders);
        return this.provider.pageBy(pageIndex, pageSize, conditions, orders, tenant);
    }

    /// 列表查询
    ///
    /// @param limit      数据量（不传的话，就返回所有数据）
    /// @param offset     偏移量（跳过前 N 条数据）
    /// @param conditions 筛选条件
    /// @param orders     排序条件
    /// @param tenant     租户标识
    /// @return 列表数据
    public List<IdentityAccount> findBy(Long limit, Long offset, @Nullable Conditions<IdentityAccount> conditions, @Nullable Orders<IdentityAccount> orders, @Nonnull String tenant) {
        orders = this.getDefaultOrders(orders);
        return this.provider.findBy(limit, offset, conditions, orders, tenant);
    }

    /// 主键查询
    ///
    /// @param id     主键
    /// @param tenant 租户标识
    /// @return 详情
    public IdentityAccount findById(@Nonnull String id, @Nonnull String tenant) {
        return this.provider.findById(id, tenant);
    }

    /// 插入数据
    ///
    /// @param input     数据输入
    /// @param accountId 操作帐号主键
    /// @param tenant    租户标识
    /// @return 插入后的数据
    public IdentityAccount insert(@Nonnull @Validated({Insert.class, Default.class}) IdentityAccountInput input, @Nonnull String accountId, @Nonnull String tenant) {
        return this.provider.insert(input, accountId, tenant);
    }

    /// 更新数据
    ///
    /// @param input     数据输入
    /// @param accountId 操作帐号主键
    /// @param tenant    租户标识
    /// @return 更新后的数据
    public IdentityAccount update(@Nonnull @Validated({Update.class, Default.class}) IdentityAccountInput input, @Nonnull String accountId, @Nonnull String tenant) {
        return this.provider.update(input, accountId, tenant);
    }

    /// 启用数据
    ///
    /// @param id        待启用主键
    /// @param accountId 当前登录帐号
    /// @param tenant    租户标识
    /// @return 启用后的数据
    public @Nonnull IdentityAccount enable(@Nonnull String id, @Nonnull String accountId, @Nonnull String tenant) {
        var data = this.provider.findById(id, tenant);
        if (data == null) {
            throw new ResponseStatusException(HttpStatus.BAD_REQUEST, Stringx.format("找不到帐户数据[id={}]", id));
        }
        return this.provider.update(data.toInput().enabled(Boolean.TRUE).build(), accountId, tenant);
    }

    /// 禁用数据
    ///
    /// @param id        待禁用主键
    /// @param accountId 当前登录帐号
    /// @param tenant    租户标识
    /// @return 禁用后的数据
    public @Nonnull IdentityAccount disable(@Nonnull String id, @Nonnull String accountId, @Nonnull String tenant) {
        var data = this.provider.findById(id, tenant);
        if (data == null) {
            throw new ResponseStatusException(HttpStatus.BAD_REQUEST, Stringx.format("找不到帐户数据[id={}]", id));
        }
        return this.provider.update(data.toInput().enabled(Boolean.FALSE).build(), accountId, tenant);
    }

    /// 根据主键删除数据
    ///
    /// @param ids       主键
    /// @param accountId 操作帐号主键
    /// @param tenant    租户标识
    /// @return 受影响数据行数
    public long deleteByIds(@Nullable List<String> ids, @Nonnull String accountId, @Nonnull String tenant) {
        return this.provider.deleteByIds(ids, tenant);
    }

    /// 删除数据
    ///
    /// @param conditions 条件
    /// @param accountId  操作帐号主键
    /// @param tenant     租户标识
    /// @return 受影响数据行数
    public long deleteBy(@Nonnull Conditions<IdentityAccount> conditions, @Nonnull String accountId, @Nonnull String tenant) {
        return this.provider.deleteBy(conditions, tenant);
    }
}
