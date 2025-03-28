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

package central.studio.provider.graphql.identity.dto;

import central.provider.graphql.DTO;
import central.sql.query.Columns;
import central.sql.query.Conditions;
import central.sql.query.Orders;
import central.starter.graphql.annotation.GraphQLGetter;
import central.starter.graphql.annotation.GraphQLType;
import central.studio.provider.database.persistence.identity.IdentityGroupPersistence;
import central.studio.provider.database.persistence.identity.entity.IdentityGroupEntity;
import central.web.XForwardedHeaders;
import graphql.schema.DataFetchingEnvironment;
import graphql.schema.SelectedField;
import lombok.EqualsAndHashCode;
import org.dataloader.DataLoader;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.RequestHeader;
import org.springframework.web.bind.annotation.RequestParam;

import java.io.Serial;
import java.util.List;
import java.util.concurrent.CompletableFuture;

/// Identity Group
///
/// 组信息
///
/// @author Alan Yeh
@GraphQLType("IdentityGroup")
@EqualsAndHashCode(callSuper = true)
public class IdentityGroupDTO extends IdentityGroupEntity implements DTO {
    @Serial
    private static final long serialVersionUID = 1L;

    /// 父组信息
    @GraphQLGetter
    public CompletableFuture<IdentityGroupDTO> getParent(DataLoader<String, IdentityGroupDTO> loader) {
        return loader.load(this.getParentId());
    }

    /// 获取子组
    @GraphQLGetter
    public List<IdentityGroupDTO> getChildren(DataFetchingEnvironment environment,
                                              @RequestParam(required = false) Long limit,
                                              @RequestParam(required = false) Long offset,
                                              @RequestParam Conditions<IdentityGroupDTO> conditions,
                                              @RequestParam Orders<IdentityGroupDTO> orders,
                                              @RequestHeader(XForwardedHeaders.TENANT) String tenant,
                                              @Autowired IdentityGroupPersistence persistence) {
        var columns = Columns.of(IdentityGroupDTO.class, environment.getSelectionSet().getFields().stream()
                .filter(it -> "groups".equals(it.getParentField().getName()))
                .map(SelectedField::getName).toList().toArray(new String[0]));

        var data = persistence.findBy(limit, offset, columns, Conditions.group(conditions).eq("parent.id", this.getId()), orders, tenant);
        return DTO.wrap(data, IdentityGroupDTO.class);
    }

    /// 创建人信息
    @GraphQLGetter
    public CompletableFuture<IdentityAccountDTO> getCreator(DataLoader<String, IdentityAccountDTO> loader) {
        return loader.load(this.getCreatorId());
    }

    /// 修改人信息
    @GraphQLGetter
    public CompletableFuture<IdentityAccountDTO> getModifier(DataLoader<String, IdentityAccountDTO> loader) {
        return loader.load(this.getModifierId());
    }
}