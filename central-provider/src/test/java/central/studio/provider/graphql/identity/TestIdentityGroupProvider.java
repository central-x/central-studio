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

import central.data.identity.IdentityGroup;
import central.data.identity.IdentityGroupInput;
import central.data.identity.option.IdentityGroupType;
import central.lang.Stringx;
import central.provider.graphql.identity.IdentityGroupProvider;
import central.provider.scheduled.DataContext;
import central.provider.scheduled.fetcher.DataFetcherType;
import central.provider.scheduled.fetcher.saas.SaasContainer;
import central.sql.query.Columns;
import central.sql.query.Conditions;
import central.studio.provider.ProviderApplication;
import central.studio.provider.database.persistence.identity.IdentityGroupPersistence;
import central.studio.provider.database.persistence.identity.entity.IdentityGroupEntity;
import central.studio.provider.graphql.TestContext;
import central.studio.provider.graphql.TestProvider;
import central.util.Listx;
import lombok.Setter;
import org.junit.jupiter.api.AfterEach;
import org.junit.jupiter.api.BeforeAll;
import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.context.SpringBootTest;

import java.util.List;

import static org.junit.jupiter.api.Assertions.*;

/// Identity Group Provider Test Cases
///
/// @author Alan Yeh
@SpringBootTest(webEnvironment = SpringBootTest.WebEnvironment.DEFINED_PORT, classes = ProviderApplication.class)
public class TestIdentityGroupProvider extends TestProvider {

    @Setter(onMethod_ = @Autowired)
    private IdentityGroupProvider provider;

    @Setter(onMethod_ = @Autowired)
    private IdentityGroupPersistence persistence;

    @Setter(onMethod_ = @Autowired)
    private TestContext context;

    @BeforeAll
    public static void setup(@Autowired DataContext context) throws Exception {
        SaasContainer container = null;
        while (container == null || container.getApplications().isEmpty()) {
            Thread.sleep(100);
            container = context.getData(DataFetcherType.SAAS);
        }
    }

    @AfterEach
    public void clear() {
        // 清空数据
        var tenant = this.context.getTenant();

        this.persistence.deleteBy(Conditions.of(IdentityGroupEntity.class).like(IdentityGroupEntity::getCode, "test%"), tenant.getCode());
    }

    /// @see IdentityGroupProvider#insert
    /// @see IdentityGroupProvider#findById
    /// @see IdentityGroupProvider#update
    /// @see IdentityGroupProvider#findByIds
    /// @see IdentityGroupProvider#countBy
    /// @see IdentityGroupProvider#deleteByIds
    @Test
    public void case1() {
        var tenant = this.context.getTenant();

        var input = IdentityGroupInput.builder()
                .code("test-group")
                .name("测试组")
                .type(IdentityGroupType.DEPARTMENT)
                .order(1)
                .build();

        // test insert
        var insert = this.provider.insert(input, "syssa", tenant.getCode());
        assertNotNull(insert);
        assertNotNull(insert.getId());
        assertEquals(input.getCode(), insert.getCode());
        assertEquals(input.getName(), insert.getName());
        assertEquals(input.getType(), insert.getType());
        assertEquals(input.getOrder(), insert.getOrder());
        assertTrue(Stringx.isNullOrEmpty(insert.getParentId()));
        assertNull(insert.getParent());
        assertNotNull(insert.getCreator());
        assertEquals("syssa", insert.getCreator().getId());
        assertNotNull(insert.getModifier());
        assertEquals("syssa", insert.getModifier().getId());
        assertNotNull(insert.getCreateDate());
        assertNotNull(insert.getModifyDate());

        var entity = this.persistence.findById(insert.getId(), Columns.all(), tenant.getCode());
        assertNotNull(entity);

        // test findById
        var findById = this.provider.findById(insert.getId(), tenant.getCode());
        assertNotNull(findById);
        assertEquals(insert.getId(), findById.getId());
        assertEquals(insert.getCode(), findById.getCode());
        assertEquals(insert.getName(), findById.getName());
        assertEquals(insert.getType(), findById.getType());
        assertEquals(insert.getOrder(), findById.getOrder());

        // test countBy
        var count = this.provider.countBy(Conditions.of(IdentityGroup.class).like(IdentityGroup::getCode, "test%"), tenant.getCode());
        assertEquals(1, count);

        // test update
        this.provider.update(insert.toInput().name("测试组2").build(), "syssa", tenant.getCode());

        // test findByIds
        var findByIds = this.provider.findByIds(List.of(insert.getId()), tenant.getCode());
        assertNotNull(findByIds);
        assertEquals(1, findByIds.size());

        var fetched = Listx.getFirstOrNull(findByIds);
        assertNotNull(fetched);
        assertEquals(insert.getId(), fetched.getId());
        assertEquals("测试组2", fetched.getName());

        // test deleteByIds
        count = this.provider.deleteByIds(List.of(insert.getId()), tenant.getCode());
        assertEquals(1, count);

        count = this.persistence.countBy(Conditions.of(IdentityGroupEntity.class).like(IdentityGroupEntity::getCode, "test%"), tenant.getCode());
        assertEquals(0, count);
    }

    /// @see IdentityGroupProvider#insertBatch
    /// @see IdentityGroupProvider#findBy
    /// @see IdentityGroupProvider#updateBatch
    /// @see IdentityGroupProvider#pageBy
    /// @see IdentityGroupProvider#deleteBy
    @Test
    public void case2() {
        var tenant = this.context.getTenant();

        var input = IdentityGroupInput.builder()
                .code("test-group")
                .name("测试组")
                .type(IdentityGroupType.DEPARTMENT)
                .order(1)
                .build();

        // test insertBatch
        var insertBatch = this.provider.insertBatch(List.of(input), "syssa", tenant.getCode());
        assertNotNull(insertBatch);
        assertEquals(1, insertBatch.size());

        var insert = Listx.getFirstOrNull(insertBatch);
        assertNotNull(insert);
        assertNotNull(insert.getId());
        assertEquals(input.getCode(), insert.getCode());
        assertEquals(input.getName(), insert.getName());
        assertEquals(input.getType(), insert.getType());
        assertEquals(input.getOrder(), insert.getOrder());

        var entity = this.persistence.findById(insert.getId(), Columns.all(), tenant.getCode());
        assertNotNull(entity);

        // test findBy
        var findBy = this.provider.findBy(null, null, Conditions.of(IdentityGroup.class).like(IdentityGroup::getCode, "test%"), null, tenant.getCode());
        assertNotNull(findBy);
        assertEquals(1, findBy.size());

        var fetched = Listx.getFirstOrNull(findBy);
        assertNotNull(fetched);
        assertEquals(insert.getId(), fetched.getId());
        assertEquals(insert.getCode(), fetched.getCode());
        assertEquals(insert.getName(), fetched.getName());
        assertEquals(insert.getType(), fetched.getType());
        assertEquals(insert.getOrder(), fetched.getOrder());

        // test updateBatch
        this.provider.updateBatch(List.of(insert.toInput().name("测试组2").build()), "syssa", tenant.getCode());

        // test pageBy
        var pageBy = this.provider.pageBy(1, 10, Conditions.of(IdentityGroup.class).like(IdentityGroup::getCode, "test%"), null, tenant.getCode());
        assertNotNull(pageBy);
        assertEquals(1, pageBy.getPager().getPageIndex());
        assertEquals(10, pageBy.getPager().getPageSize());
        assertEquals(1, pageBy.getPager().getPageCount());
        assertEquals(1, pageBy.getPager().getItemCount());
        assertEquals(1, pageBy.getData().size());

        fetched = Listx.getFirstOrNull(pageBy.getData());
        assertNotNull(fetched);
        assertEquals(insert.getId(), fetched.getId());
        assertEquals("测试组2", fetched.getName());

        // test deleteBy
        var count = this.provider.deleteBy(Conditions.of(IdentityGroup.class).like(IdentityGroup::getCode, "test%"), tenant.getCode());
        assertEquals(1, count);

        count = this.persistence.countBy(Conditions.of(IdentityGroupEntity.class).like(IdentityGroupEntity::getCode, "test%"), tenant.getCode());
        assertEquals(0, count);
    }

    /// 测试父子组关系
    @Test
    public void case3() {
        var tenant = this.context.getTenant();

        // 创建父组
        var parentInput = IdentityGroupInput.builder()
                .code("test-parent")
                .name("父组")
                .type(IdentityGroupType.UNIT)
                .order(1)
                .build();
        var parent = this.provider.insert(parentInput, "syssa", tenant.getCode());
        assertNotNull(parent);
        assertTrue(Stringx.isNullOrBlank(parent.getParentId()));

        // 创建子组
        var childInput = IdentityGroupInput.builder()
                .code("test-child")
                .name("子组")
                .type(IdentityGroupType.DEPARTMENT)
                .order(1)
                .parentId(parent.getId())
                .build();
        var child = this.provider.insert(childInput, "syssa", tenant.getCode());
        assertNotNull(child);
        assertEquals(parent.getId(), child.getParentId());
        assertNotNull(child.getParent());
        assertEquals(parent.getId(), child.getParent().getId());
        assertEquals(parent.getCode(), child.getParent().getCode());
        assertEquals(parent.getName(), child.getParent().getName());

        // 查询父组的子组
        var parentFetched = this.provider.findById(parent.getId(), tenant.getCode());
        assertNotNull(parentFetched.getChildren());
        assertEquals(1, parentFetched.getChildren().size());
        assertEquals(child.getId(), parentFetched.getChildren().get(0).getId());

        // 清理
        this.provider.deleteByIds(List.of(child.getId(), parent.getId()), tenant.getCode());
    }
}