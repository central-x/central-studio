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

package central.studio.provider.database.migration.v0;

import central.sql.SqlType;
import central.sql.datasource.migration.*;
import central.util.Version;

import java.sql.SQLException;
import java.util.List;

/// 初始化每个应用都有的基础数据结构
/// - 权限
/// - 系统设置
///
/// @author Alan Yeh
public class v0_0_2_applicational extends Migration {

    public v0_0_2_applicational() {
        super(Version.of("0.0.1"), Version.of("0.0.2"));
    }

    @Override
    public void upgrade(Database database) throws SQLException {
        /***************************************************************************************************************
         * authority
         **************************************************************************************************************/
        {
            // 菜单
            var columns = List.of(
                    Column.of("ID", true, SqlType.STRING, 32, "主键"),
                    Column.of("APPLICATION_ID", SqlType.STRING, 32, "应用主键"),
                    Column.of("PARENT_ID", SqlType.STRING, 32, "父菜单主键"),
                    Column.of("CODE", SqlType.STRING, 128, "标识"),
                    Column.of("NAME", SqlType.STRING, 50, "名称"),
                    Column.of("ICON", SqlType.STRING, 255, "图标"),
                    Column.of("URL", SqlType.STRING, 255, "地址"),
                    Column.of("TYPE", SqlType.STRING, 32, "类型"),
                    Column.of("ENABLED", SqlType.BOOLEAN, "是否启用"),
                    Column.of("ORDER", SqlType.INTEGER, "排序号"),
                    Column.of("REMARK", SqlType.STRING, 1024, "备注"),
                    Column.of("CREATOR_ID", SqlType.STRING, 36, "创建人主键"),
                    Column.of("CREATE_DATE", SqlType.DATETIME, "创建时间"),
                    Column.of("MODIFIER_ID", SqlType.STRING, 36, "更新人主键"),
                    Column.of("MODIFY_DATE", SqlType.DATETIME, "更新时间"),
                    Column.of("TENANT_CODE", SqlType.STRING, 32, "租户编码")
            );

            var indies = List.of(
                    Index.of("X_AUTH_MEN_PI", false, "PARENT_ID"),
                    Index.of("X_AUTH_MEN_CODE", false, "CODE")
            );

            var table = Table.of("X_AUTH_MENU", "菜单", columns, indies);

            database.addTable(table);
        }
        {
            // 权限
            var columns = List.of(
                    Column.of("ID", true, SqlType.STRING, 32, "主键"),
                    Column.of("APPLICATION_ID", SqlType.STRING, 32, "应用主键"),
                    Column.of("MENU_ID", SqlType.STRING, 32, "菜单主键"),
                    Column.of("CODE", SqlType.STRING, 128, "标识"),
                    Column.of("NAME", SqlType.STRING, 50, "名称"),
                    Column.of("CREATOR_ID", SqlType.STRING, 36, "创建人主键"),
                    Column.of("CREATE_DATE", SqlType.DATETIME, "创建时间"),
                    Column.of("MODIFIER_ID", SqlType.STRING, 36, "更新人主键"),
                    Column.of("MODIFY_DATE", SqlType.DATETIME, "更新时间"),
                    Column.of("TENANT_CODE", SqlType.STRING, 32, "租户编码")
            );

            var indies = List.of(
                    Index.of("X_AUTH_PER_MI", false, "MENU_ID"),
                    Index.of("X_AUTH_PER_CODE", false, "CODE")
            );

            var table = Table.of("X_AUTH_PERMISSION", "功能", columns, indies);

            database.addTable(table);
        }
        {
            // 角色
            var columns = List.of(
                    Column.of("ID", true, SqlType.STRING, 32, "主键"),
                    Column.of("APPLICATION_ID", SqlType.STRING, 32, "应用主键"),
                    Column.of("CODE", SqlType.STRING, 128, "标识"),
                    Column.of("NAME", SqlType.STRING, 50, "名称"),
                    Column.of("ENABLED", SqlType.BOOLEAN, "是否启用"),
                    Column.of("REMARK", SqlType.STRING, 1024, "备注"),
                    Column.of("CREATOR_ID", SqlType.STRING, 36, "创建人主键"),
                    Column.of("CREATE_DATE", SqlType.DATETIME, "创建时间"),
                    Column.of("MODIFIER_ID", SqlType.STRING, 36, "更新人主键"),
                    Column.of("MODIFY_DATE", SqlType.DATETIME, "更新时间"),
                    Column.of("TENANT_CODE", SqlType.STRING, 32, "租户编码")
            );

            var indies = List.of(
                    Index.of("X_AUTH_ROL_CODE", false, "CODE")
            );

            var table = Table.of("X_AUTH_ROLE", "角色", columns, indies);

            database.addTable(table);
        }
        {
            // 角色与权限关联关系
            var columns = List.of(
                    Column.of("ID", true, SqlType.STRING, 32, "主键"),
                    Column.of("APPLICATION_ID", SqlType.STRING, 32, "应用主键"),
                    Column.of("ROLE_ID", SqlType.STRING, 32, "角色主键"),
                    Column.of("PERMISSION_ID", SqlType.STRING, 32, "权限主键"),
                    Column.of("CREATOR_ID", SqlType.STRING, 36, "创建人主键"),
                    Column.of("CREATE_DATE", SqlType.DATETIME, "创建时间"),
                    Column.of("TENANT_CODE", SqlType.STRING, 32, "租户编码")
            );

            var indies = List.of(
                    Index.of("X_AUTH_RP_AI", false, "APPLICATION_ID"),
                    Index.of("X_AUTH_RP_RI", false, "ROLE_ID"),
                    Index.of("X_AUTH_RP_PI", false, "PERMISSION_ID")
            );

            var table = Table.of("X_AUTH_ROLE_PERMISSION", "角色与权限关联关系", columns, indies);

            database.addTable(table);
        }
        {
            // 角色与授权主体关联关系
            var columns = List.of(
                    Column.of("ID", true, SqlType.STRING, 32, "主键"),
                    Column.of("APPLICATION_ID", SqlType.STRING, 32, "应用主键"),
                    Column.of("ROLE_ID", SqlType.STRING, 32, "角色主键"),
                    Column.of("PRINCIPAL_ID", SqlType.STRING, 32, "授权主体主键"),
                    Column.of("TYPE", SqlType.STRING, 32, "主体类型"),
                    Column.of("CREATOR_ID", SqlType.STRING, 36, "创建人主键"),
                    Column.of("CREATE_DATE", SqlType.DATETIME, "创建时间"),
                    Column.of("TENANT_CODE", SqlType.STRING, 32, "租户编码")
            );

            // Permission 和 Principal 的缩写相同了
            var indies = List.of(
                    Index.of("X_AUTH_RPR_AI", false, "APPLICATION_ID"),
                    Index.of("X_AUTH_RPR_RI", false, "ROLE_ID"),
                    Index.of("X_AUTH_RPR_PI", false, "PRINCIPAL_ID")
            );

            var table = Table.of("X_AUTH_ROLE_PRINCIPAL", "角色与授权主体关联关系", columns, indies);

            database.addTable(table);
        }
        {
            // 角色与数据范围关联关系
            var columns = List.of(
                    Column.of("ID", true, SqlType.STRING, 32, "主键"),
                    Column.of("APPLICATION_ID", SqlType.STRING, 32, "应用主键"),
                    Column.of("ROLE_ID", SqlType.STRING, 32, "角色主键"),
                    Column.of("CATEGORY", SqlType.STRING, 32, "范围分类"),
                    Column.of("TYPE", SqlType.STRING, 32, "授权数据类型"),
                    Column.of("DATA_ID", SqlType.STRING, 32, "数据主键"),
                    Column.of("CREATOR_ID", SqlType.STRING, 36, "创建人主键"),
                    Column.of("CREATE_DATE", SqlType.DATETIME, "创建时间"),
                    Column.of("TENANT_CODE", SqlType.STRING, 32, "租户编码")
            );

            var indies = List.of(
                    Index.of("X_AUTH_RR_AI", false, "APPLICATION_ID"),
                    Index.of("X_AUTH_RR_RI", false, "ROLE_ID"),
                    Index.of("X_AUTH_RR_CA", false, "CATEGORY"),
                    Index.of("X_AUTH_RR_TY", false, "TYPE")
            );

            var table = Table.of("X_AUTH_ROLE_RANGE", "角色与数据范围关联关系", columns, indies);

            database.addTable(table);
        }

        /***************************************************************************************************************
         * sys
         **************************************************************************************************************/

        {
            // 数据库
            var columns = List.of(
                    Column.of("ID", true, SqlType.STRING, 32, "主键"),
                    Column.of("APPLICATION_ID", SqlType.STRING, 32, "应用主键"),
                    Column.of("CODE", SqlType.STRING, 128, "标识"),
                    Column.of("NAME", SqlType.STRING, 50, "名称"),
                    Column.of("TYPE", SqlType.STRING, 32, "类型"),
                    Column.of("ENABLED", SqlType.BOOLEAN, "是否启用"),
                    Column.of("REMARK", SqlType.STRING, 1024, "备注"),
                    Column.of("MASTER_JSON", SqlType.CLOB, "主数据库"),
                    Column.of("SLAVES_JSON", SqlType.CLOB, "从数据库"),
                    Column.of("PARAMS", SqlType.CLOB, "初始化参数"),
                    Column.of("CREATOR_ID", SqlType.STRING, 36, "创建人主键"),
                    Column.of("CREATE_DATE", SqlType.DATETIME, "创建时间"),
                    Column.of("MODIFIER_ID", SqlType.STRING, 36, "更新人主键"),
                    Column.of("MODIFY_DATE", SqlType.DATETIME, "更新时间"),
                    Column.of("TENANT_CODE", SqlType.STRING, 32, "租户编码")
            );

            var indies = List.of(
                    Index.of("X_SYS_DB_CODE", false, "CODE")
            );

            var table = Table.of("X_SYS_DATABASE", "数据库", columns, indies);

            database.addTable(table);
        }
        {
            // 字典
            var columns = List.of(
                    Column.of("ID", true, SqlType.STRING, 32, "主键"),
                    Column.of("APPLICATION_ID", SqlType.STRING, 32, "所属应用主键"),
                    Column.of("CODE", SqlType.STRING, 128, "标识"),
                    Column.of("NAME", SqlType.STRING, 50, "名称"),
                    Column.of("ENABLED", SqlType.BOOLEAN, "是否启用"),
                    Column.of("REMARK", SqlType.STRING, 1024, "备注"),
                    Column.of("ITEMS_JSON", SqlType.CLOB, "字典项"),
                    Column.of("CREATOR_ID", SqlType.STRING, 36, "创建人主键"),
                    Column.of("CREATE_DATE", SqlType.DATETIME, "创建时间"),
                    Column.of("MODIFIER_ID", SqlType.STRING, 36, "更新人主键"),
                    Column.of("MODIFY_DATE", SqlType.DATETIME, "更新时间"),
                    Column.of("TENANT_CODE", SqlType.STRING, 32, "租户编码")
            );

            var indies = List.of(
                    Index.of("X_SYS_DICT_CODE", false, "CODE")
            );

            var table = Table.of("X_SYS_DICTIONARY", "字典", columns, indies);

            database.addTable(table);
        }
    }

    @Override
    public void downgrade(Database database) throws SQLException {
        // auth
        {
            var menu = database.getTable("X_AUTH_MENU");
            if (menu != null) {
                menu.drop();
            }

            var function = database.getTable("X_AUTH_PERMISSION");
            if (function != null) {
                function.drop();
            }

            var role = database.getTable("X_AUTH_ROLE");
            if (role != null) {
                role.drop();
            }

            var rolePermission = database.getTable("X_AUTH_ROLE_PERMISSION");
            if (rolePermission != null) {
                rolePermission.drop();
            }

            var rolePrincipal = database.getTable("X_AUTH_ROLE_PRINCIPAL");
            if (rolePrincipal != null) {
                rolePrincipal.drop();
            }

            var roleRange = database.getTable("X_AUTH_ROLE_RANGE");
            if (roleRange != null) {
                roleRange.drop();
            }
        }

        // sys
        {
            var db = database.getTable("X_SYS_DATABASE");
            if (db != null) {
                db.drop();
            }
            var dictionary = database.getTable("X_SYS_DICTIONARY");
            if (dictionary != null) {
                dictionary.drop();
            }
        }
    }
}
