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

package central.studio.provider.graphql.identity;

import central.starter.graphql.annotation.GraphQLGetter;
import central.starter.graphql.annotation.GraphQLSchema;
import central.studio.provider.graphql.identity.query.*;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Component;

/// Authority Query
///
/// 认证中心查询
///
/// @author Alan Yeh
@Component
@GraphQLSchema(path = "identity", types = {IdentityGroupQuery.class, IdentityAccountQuery.class, IdentityAccountGroupQuery.class, IdentityPasswordQuery.class, IdentityStrategyQuery.class, IdentityRecordQuery.class})
public class IdentityQuery {
    /// Group Query
    ///
    /// 组查询
    @GraphQLGetter
    public IdentityGroupQuery getGroups(@Autowired IdentityGroupQuery query) {
        return query;
    }

    /// Account Query
    ///
    /// 帐户查询
    @GraphQLGetter
    public IdentityAccountQuery getAccounts(@Autowired IdentityAccountQuery query) {
        return query;
    }

    /// AccountGroup Query
    ///
    /// 帐户组关联关系查询
    @GraphQLGetter
    public IdentityAccountGroupQuery getAccountGroups(@Autowired IdentityAccountGroupQuery query) {
        return query;
    }

    /// Password Query
    ///
    /// 密码查询
    @GraphQLGetter
    public IdentityPasswordQuery getPasswords(@Autowired IdentityPasswordQuery query) {
        return query;
    }

    /// Strategy Query
    ///
    /// 安全策略查询
    @GraphQLGetter
    public IdentityStrategyQuery getStrategies(@Autowired IdentityStrategyQuery query) {
        return query;
    }

    /// Record Query
    ///
    /// 认证记录查询
    @GraphQLGetter
    public IdentityRecordQuery getRecords(@Autowired IdentityRecordQuery query) {
        return query;
    }
}
