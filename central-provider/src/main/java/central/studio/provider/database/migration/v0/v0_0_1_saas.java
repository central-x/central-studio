package central.studio.provider.database.migration.v0;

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

import central.sql.SqlType;
import central.sql.datasource.migration.*;
import central.util.Version;

import java.sql.SQLException;
import java.util.List;

/// 初始化租户数据结构
///
/// @author Alan Yeh
public class v0_0_1_saas extends Migration {

    public v0_0_1_saas() {
        super(Version.of("0.0.1"));
    }

    @Override
    public void upgrade(Database database) throws SQLException {
        {
            // 应用
            var columns = List.of(
                    Column.of("ID", true, SqlType.STRING, 32, "主键"),
                    Column.of("CODE", SqlType.STRING, 128, "标识"),
                    Column.of("NAME", SqlType.STRING, 50, "名称"),
                    Column.of("LOGO_BYTES", SqlType.BLOB, "图标"),
                    Column.of("URL", SqlType.STRING, 1024, "服务地址"),
                    Column.of("CONTEXT_PATH", SqlType.STRING, 64, "上下文地址"),
                    Column.of("BUSINESS_VIEW", SqlType.STRING, 4096, "业务视图首页"),
                    Column.of("CONSOLE_VIEW", SqlType.STRING, 4096, "管理视图首页"),
                    Column.of("SECRET", SqlType.STRING, 128, "密钥"),
                    Column.of("ENABLED", SqlType.BOOLEAN, "是否启用"),
                    Column.of("REMARK", SqlType.STRING, 1024, "备注"),
                    Column.of("ROUTES_JSON", SqlType.CLOB, "路由"),
                    Column.of("CREATOR_ID", SqlType.STRING, 36, "创建人主键"),
                    Column.of("CREATE_DATE", SqlType.DATETIME, "创建时间"),
                    Column.of("MODIFIER_ID", SqlType.STRING, 36, "更新人主键"),
                    Column.of("MODIFY_DATE", SqlType.DATETIME, "更新时间")
            );

            var indies = List.of(
                    Index.of("X_SAAS_APP_CODE", false, "CODE")
            );

            var table = Table.of("X_SAAS_APPLICATION", "应用", columns, indies);

            database.addTable(table);
        }
        {
            // 租户
            var columns = List.of(
                    Column.of("ID", true, SqlType.STRING, 32, "主键"),
                    Column.of("CODE", SqlType.STRING, 128, "标识"),
                    Column.of("NAME", SqlType.STRING, 50, "名称"),
                    Column.of("DATABASE_ID", SqlType.STRING, 32, "数据库主键"),
                    Column.of("ENABLED", SqlType.BOOLEAN, "是否启用"),
                    Column.of("REMARK", SqlType.STRING, 1024, "备注"),
                    Column.of("CREATOR_ID", SqlType.STRING, 36, "创建人主键"),
                    Column.of("CREATE_DATE", SqlType.DATETIME, "创建时间"),
                    Column.of("MODIFIER_ID", SqlType.STRING, 36, "更新人主键"),
                    Column.of("MODIFY_DATE", SqlType.DATETIME, "更新时间")
            );

            var indies = List.of(
                    Index.of("X_SAAS_TEN_DI", false, "DATABASE_ID")
            );

            var table = Table.of("X_SAAS_TENANT", "租户", columns, indies);

            database.addTable(table);
        }
        {
            // 租户租约
            var columns = List.of(
                    Column.of("ID", true, SqlType.STRING, 32, "主键"),
                    Column.of("TENANT_ID", SqlType.STRING, 32, "租户主键"),
                    Column.of("APPLICATION_ID", SqlType.STRING, 32, "应用主键"),
                    Column.of("ENABLED", SqlType.BOOLEAN, "是否启用"),
                    Column.of("PRIMARY", SqlType.BOOLEAN, "是否主选项"),
                    Column.of("CREATOR_ID", SqlType.STRING, 36, "创建人主键"),
                    Column.of("CREATE_DATE", SqlType.DATETIME, "创建时间"),
                    Column.of("MODIFIER_ID", SqlType.STRING, 36, "更新人主键"),
                    Column.of("MODIFY_DATE", SqlType.DATETIME, "更新时间")
            );

            var indies = List.of(
                    Index.of("X_SAAS_TA_TI", false, "TENANT_ID"),
                    Index.of("X_SAAS_TA_AI", false, "APPLICATION_ID")
            );

            var table = Table.of("X_SAAS_TENANT_APPLICATION", "租户与应用关联关系", columns, indies);

            database.addTable(table);
        }
    }

    @Override
    public void downgrade(Database database) throws SQLException {
        var application = database.getTable("X_SAAS_APPLICATION");
        if (application != null) {
            application.drop();
        }

        var tenant = database.getTable("X_SAAS_TENANT");
        if (tenant != null) {
            tenant.drop();
        }

        var tenantApplication = database.getTable("X_SAAS_TENANT_APPLICATION");
        if (tenantApplication != null) {
            tenantApplication.drop();
        }
    }
}
