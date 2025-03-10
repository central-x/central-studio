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

package central.studio.dashboard.controller.organization.query;

import central.data.organization.Group;
import central.data.organization.option.GroupType;
import central.lang.Stringx;
import central.sql.query.Conditions;
import central.starter.web.query.PageQuery;
import central.validation.Label;
import lombok.Data;
import lombok.EqualsAndHashCode;

import java.io.Serial;

/// 组分页查询
///
/// @author Alan Yeh
@Data
@EqualsAndHashCode(callSuper = true)
public class GroupPageQuery extends PageQuery<Group> {
    @Serial
    private static final long serialVersionUID = 1L;

    @Label("主键")
    private String id;

    @Label("父组主键")
    private String parentId;

    @Label("标识")
    private String code;

    @Label("名称")
    private String name;

    @Label("类型")
    private GroupType type;

    @Override
    public Conditions<Group> build() {
        var conditions = Conditions.of(Group.class);

        // 精确字段搜索
        if (Stringx.isNotEmpty(this.getId())) {
            conditions.eq(Group::getId, this.getId());
        }
        if (Stringx.isNotEmpty(this.getParentId())) {
            conditions.eq(Group::getParentId, this.getParentId());
        }
        if (Stringx.isNotEmpty(this.getCode())) {
            conditions.like(Group::getCode, this.getCode());
        }
        if (Stringx.isNotEmpty(this.getName())) {
            conditions.like(Group::getName, this.getName());
        }
        if (this.getType() != null) {
            conditions.eq(Group::getType, this.getType().getValue());
        }

        // 模糊字段搜索
        for (String keyword : this.getKeywords()) {
            conditions.and(filter -> filter.like(Group::getCode, keyword).or().like(Group::getName, keyword));
        }

        return conditions;
    }
}