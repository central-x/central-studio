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

package central.data.identity;

import central.bean.*;
import central.data.identity.option.IdentityGroupType;
import central.sql.data.ModifiableEntity;
import com.fasterxml.jackson.annotation.JsonInclude;
import lombok.*;

import java.io.Serial;
import java.util.List;

/// 组信息
///
/// @author Alan Yeh
@Data
@ToString
@NoArgsConstructor
@AllArgsConstructor
@EqualsAndHashCode(callSuper = true)
public class IdentityGroup extends ModifiableEntity implements Codeable, Orderable<IdentityGroup>, Treeable<IdentityGroup> {
    @Serial
    private static final long serialVersionUID = 1L;

    /// 上级组主键
    /// 如果为空，则表示该组是根组
    @Nullable
    private String parentId;

    /// 上级组信息
    @Nullable
    @JsonInclude(JsonInclude.Include.NON_NULL)
    private IdentityGroup parent;

    /// 标识
    @Nonnull
    private String code;

    /// 名称
    @Nonnull
    private String name;

    /// 类型
    @Nonnull
    private IdentityGroupType type;

    /// 排序号
    @Nonnull
    private Integer order;

    /// 子组
    @Nonnull
    @JsonInclude(JsonInclude.Include.NON_NULL)
    private List<IdentityGroup> children;

    /// 创建人信息
    @Nonnull
    @JsonInclude(JsonInclude.Include.NON_NULL)
    private IdentityAccount creator;

    /// 修改人信息
    @Nonnull
    @JsonInclude(JsonInclude.Include.NON_NULL)
    private IdentityAccount modifier;

    public IdentityGroupInput.Builder toInput() {
        return IdentityGroupInput.builder()
                .id(this.getId())
                .parentId(this.getParentId())
                .code(this.getCode())
                .name(this.getName())
                .type(this.getType())
                .order(this.getOrder());
    }
}
