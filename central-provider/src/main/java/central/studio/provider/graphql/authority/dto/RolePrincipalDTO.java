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

package central.studio.provider.graphql.authority.dto;

import central.data.authority.option.PrincipalType;
import central.starter.graphql.annotation.GraphQLGetter;
import central.starter.graphql.annotation.GraphQLType;
import central.studio.provider.database.persistence.authority.entity.RolePrincipalEntity;
import central.studio.provider.graphql.identity.dto.IdentityAccountDTO;
import central.studio.provider.graphql.identity.dto.IdentityGroupDTO;
import central.studio.provider.graphql.saas.dto.ApplicationDTO;
import lombok.EqualsAndHashCode;
import org.dataloader.DataLoader;

import java.io.Serial;
import java.util.concurrent.CompletableFuture;

/// Role Principal Relation
///
/// 角色与主体关联关系
///
/// @author Alan Yeh
@GraphQLType("RolePrincipal")
@EqualsAndHashCode(callSuper = true)
public class RolePrincipalDTO extends RolePrincipalEntity {
    @Serial
    private static final long serialVersionUID = 1176408641686043776L;

    /// 应用信息
    @GraphQLGetter
    public CompletableFuture<ApplicationDTO> getApplication(DataLoader<String, ApplicationDTO> loader) {
        return loader.load(this.getApplicationId());
    }

    /// 角色信息
    @GraphQLGetter
    public CompletableFuture<RoleDTO> getRole(DataLoader<String, RoleDTO> loader) {
        return loader.load(this.getRoleId());
    }

    /// 帐号信息（当 type 为 account 时）
    @GraphQLGetter
    public CompletableFuture<IdentityAccountDTO> getAccount(DataLoader<String, IdentityAccountDTO> loader) {
        if (PrincipalType.resolve(this.getType()) == PrincipalType.ACCOUNT) {
            return loader.load(this.getPrincipalId());
        } else {
            return loader.load(null);
        }
    }

    /// 组信息（当 type 为 group 时）
    @GraphQLGetter
    public CompletableFuture<IdentityGroupDTO> getGroup(DataLoader<String, IdentityGroupDTO> loader) {
        if (PrincipalType.resolve(this.getType()) == PrincipalType.GROUP) {
            return loader.load(this.getPrincipalId());
        } else {
            return loader.load(null);
        }
    }

    /// 创建人信息
    @GraphQLGetter
    public CompletableFuture<IdentityAccountDTO> getCreator(DataLoader<String, IdentityAccountDTO> loader) {
        return loader.load(this.getCreatorId());
    }
}
