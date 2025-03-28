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

package central.studio.provider.graphql.identity.mutation;

import central.data.identity.IdentityAccountGroupInput;
import central.provider.graphql.DTO;
import central.sql.query.Conditions;
import central.starter.graphql.annotation.GraphQLFetcher;
import central.starter.graphql.annotation.GraphQLSchema;
import central.studio.provider.database.persistence.identity.IdentityAccountGroupPersistence;
import central.studio.provider.graphql.identity.dto.IdentityAccountGroupDTO;
import central.validation.group.Insert;
import central.validation.group.Update;
import central.web.XForwardedHeaders;
import jakarta.annotation.Nonnull;
import jakarta.validation.groups.Default;
import lombok.Setter;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Component;
import org.springframework.validation.annotation.Validated;
import org.springframework.web.bind.annotation.RequestHeader;
import org.springframework.web.bind.annotation.RequestParam;

import java.util.List;

/// Identity Account Group Relation Mutation
///
/// 帐户组关联关系修改
///
/// @author Alan Yeh
@Component
@GraphQLSchema(path = "identity/mutation", types = {IdentityAccountGroupDTO.class})
public class IdentityAccountGroupMutation {

    @Setter(onMethod_ = @Autowired)
    private IdentityAccountGroupPersistence persistence;

    /// 保存数据
    ///
    /// @param input    数据输入
    /// @param operator 操作人
    /// @param tenant   租户标识
    @GraphQLFetcher
    public @Nonnull IdentityAccountGroupDTO insert(@RequestParam @Validated({Insert.class, Default.class}) IdentityAccountGroupInput input,
                                                   @RequestParam String operator,
                                                   @RequestHeader(XForwardedHeaders.TENANT) String tenant) {
        var data = this.persistence.insert(input, operator, tenant);
        return DTO.wrap(data, IdentityAccountGroupDTO.class);
    }

    /// 批量保存数据
    ///
    /// @param inputs   数据输入
    /// @param operator 操作人
    /// @param tenant   租户标识
    @GraphQLFetcher
    public @Nonnull List<IdentityAccountGroupDTO> insertBatch(@RequestParam @Validated({Insert.class, Default.class}) List<IdentityAccountGroupInput> inputs,
                                                              @RequestParam String operator,
                                                              @RequestHeader(XForwardedHeaders.TENANT) String tenant) {
        var data = this.persistence.insertBatch(inputs, operator, tenant);
        return DTO.wrap(data, IdentityAccountGroupDTO.class);
    }

    /// 更新数据
    ///
    /// @param input    数据输入
    /// @param operator 操作人
    /// @param tenant   租户标识
    @GraphQLFetcher
    public @Nonnull IdentityAccountGroupDTO update(@RequestParam @Validated({Update.class, Default.class}) IdentityAccountGroupInput input,
                                                   @RequestParam String operator,
                                                   @RequestHeader(XForwardedHeaders.TENANT) String tenant) {
        var data = this.persistence.update(input, operator, tenant);
        return DTO.wrap(data, IdentityAccountGroupDTO.class);
    }

    /// 批量更新数据
    ///
    /// @param inputs   数据输入
    /// @param operator 操作人
    /// @param tenant   租户标识
    @GraphQLFetcher
    public @Nonnull List<IdentityAccountGroupDTO> updateBatch(@RequestParam @Validated({Update.class, Default.class}) List<IdentityAccountGroupInput> inputs,
                                                              @RequestParam String operator,
                                                              @RequestHeader(XForwardedHeaders.TENANT) String tenant) {
        var data = this.persistence.updateBatch(inputs, operator, tenant);
        return DTO.wrap(data, IdentityAccountGroupDTO.class);
    }

    /// 根据主键删除数据
    ///
    /// @param ids    主键
    /// @param tenant 租户标识
    @GraphQLFetcher
    public long deleteByIds(@RequestParam List<String> ids,
                            @RequestHeader(XForwardedHeaders.TENANT) String tenant) {
        return this.persistence.deleteByIds(ids, tenant);
    }

    /// 根据条件删除数据
    ///
    /// @param conditions 条件
    /// @param tenant     租户标识
    @GraphQLFetcher
    public long deleteBy(@RequestParam Conditions<IdentityAccountGroupDTO> conditions,
                         @RequestHeader(XForwardedHeaders.TENANT) String tenant) {
        return this.persistence.deleteBy(conditions, tenant);
    }
}