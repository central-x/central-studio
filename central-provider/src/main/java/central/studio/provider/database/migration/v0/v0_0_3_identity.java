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

/// 初始化认证中心
///
/// @author Alan Yeh
public class v0_0_3_identity extends Migration {
    public v0_0_3_identity() {
        super(Version.of("0.0.2"), Version.of("0.0.3"));
    }

    @Override
    public void upgrade(Database database) throws SQLException {
        {
            // 帐户
            var columns = List.of(
                    Column.of("ID", true, SqlType.STRING, 32, "主键"),
                    Column.of("USERNAME", SqlType.STRING, 16, "用户名"),
                    Column.of("EMAIL", SqlType.STRING, 50, "邮箱"),
                    Column.of("MOBILE", SqlType.STRING, 16, "手机号"),
                    Column.of("NAME", SqlType.STRING, 50, "姓名"),
                    Column.of("LOCATION", SqlType.STRING, 50, "位置"),
                    Column.of("WEBSITE", SqlType.STRING, 512, "个人网站"),
                    Column.of("AVATAR", SqlType.STRING, "头像"),
                    Column.of("ADMIN", SqlType.BOOLEAN, "是否管理员"),
                    Column.of("ENABLED", SqlType.BOOLEAN, "是否启用"),
                    Column.of("DELETED", SqlType.BOOLEAN, "是否己删除"),
                    Column.of("PROFILE_JSON", SqlType.CLOB, "配置信息"),
                    Column.of("CREATOR_ID", SqlType.STRING, 36, "创建人主键"),
                    Column.of("CREATE_DATE", SqlType.DATETIME, "创建时间"),
                    Column.of("MODIFIER_ID", SqlType.STRING, 36, "更新人主键"),
                    Column.of("MODIFY_DATE", SqlType.DATETIME, "更新时间"),
                    Column.of("TENANT_CODE", SqlType.STRING, 32, "租户编码")
            );

            var indies = List.of(
                    Index.of("X_ID_ACC_USERNAME", false, "USERNAME"),
                    Index.of("X_ID_ACC_EMAIL", false, "EMAIL"),
                    Index.of("X_ID_ACC_MOBILE", false, "MOBILE")
            );

            var table = Table.of("X_ID_ACCOUNT", "帐户", columns, indies);

            database.addTable(table);
        }
        {
            // 组
            var columns = List.of(
                    Column.of("ID", true, SqlType.STRING, 32, "主键"),
                    Column.of("PARENT_ID", SqlType.STRING, 32, "父组主键"),
                    Column.of("CODE", SqlType.STRING, 128, "标识"),
                    Column.of("NAME", SqlType.STRING, 50, "名称"),
                    Column.of("TYPE", SqlType.STRING, 32, "类型"),
                    Column.of("ORDER", SqlType.INTEGER, "排序号"),
                    Column.of("CREATOR_ID", SqlType.STRING, 36, "创建人主键"),
                    Column.of("CREATE_DATE", SqlType.DATETIME, "创建时间"),
                    Column.of("MODIFIER_ID", SqlType.STRING, 36, "更新人主键"),
                    Column.of("MODIFY_DATE", SqlType.DATETIME, "更新时间"),
                    Column.of("TENANT_CODE", SqlType.STRING, 32, "租户编码")
            );

            var indies = List.of(
                    Index.of("X_ID_GRO_PI", false, "PARENT_ID"),
                    Index.of("X_ID_GRO_CODE", false, "CODE")
            );

            var table = Table.of("X_ID_GROUP", "组", columns, indies);

            database.addTable(table);
        }
        {
            // 帐户组关联关系
            var columns = List.of(
                    Column.of("ID", true, SqlType.STRING, 32, "主键"),
                    Column.of("ACCOUNT_ID", SqlType.STRING, 32, "帐户主键"),
                    Column.of("GROUP_ID", SqlType.STRING, 32, "组主键"),
                    Column.of("CREATOR_ID", SqlType.STRING, 36, "创建人主键"),
                    Column.of("CREATE_DATE", SqlType.DATETIME, "创建时间"),
                    Column.of("TENANT_CODE", SqlType.STRING, 32, "租户编码")
            );

            var indies = List.of(
                    Index.of("X_ID_AG_AI", false, "ACCOUNT_ID"),
                    Index.of("X_ID_AG_GI", false, "GROUP_ID")
            );

            var table = Table.of("X_ID_ACCOUNT_GROUP", "帐户组关联关系", columns, indies);

            database.addTable(table);
        }

        {
            // 密码
            var columns = List.of(
                    Column.of("ID", true, SqlType.STRING, 32, "主键"),
                    Column.of("ACCOUNT_ID", SqlType.STRING, 36, "帐户主键"),
                    Column.of("VALUE", SqlType.STRING, 256, "密码"),
                    Column.of("ENABLED", SqlType.BOOLEAN, "是否有效"),
                    Column.of("CREATOR_ID", SqlType.STRING, 36, "创建人主键"),
                    Column.of("CREATE_DATE", SqlType.DATETIME, "创建时间"),
                    Column.of("TENANT_CODE", SqlType.STRING, 32, "租户编码")
            );

            var indies = List.of(
                    Index.of("X_ID_PASS_AI", false, "ACCOUNT_ID")
            );

            var table = Table.of("X_ID_PASSWORD", "密码", columns, indies);
            database.addTable(table);
        }

        {
            // 策略
            var columns = List.of(
                    Column.of("ID", true, SqlType.STRING, 32, "主键"),
                    Column.of("CODE", SqlType.STRING, 128, "标识"),
                    Column.of("NAME", SqlType.STRING, 50, "名称"),
                    Column.of("TYPE", SqlType.STRING, 32, "类型"),
                    Column.of("ENABLED", SqlType.BOOLEAN, "是否启用"),
                    Column.of("REMARK", SqlType.STRING, 1024, "备注"),
                    Column.of("PARAMS", SqlType.CLOB, "初始化参数"),
                    Column.of("CREATOR_ID", SqlType.STRING, 36, "创建人主键"),
                    Column.of("CREATE_DATE", SqlType.DATETIME, "创建时间"),
                    Column.of("MODIFIER_ID", SqlType.STRING, 36, "更新人主键"),
                    Column.of("MODIFY_DATE", SqlType.DATETIME, "更新时间"),
                    Column.of("TENANT_CODE", SqlType.STRING, 32, "租户编码")
            );

            var indies = List.of(
                    Index.of("X_ID_STR_CODE", false, "CODE")
            );

            var table = Table.of("X_ID_STRATEGY", "安全策略", columns, indies);
            database.addTable(table);
        }
        {
            // 认证记录
            var columns = List.of(
                    Column.of("ID", true, SqlType.STRING, 32, "主键"),
                    Column.of("SESSION_ID", SqlType.STRING, 32, "会话主键"),
                    Column.of("ENDPOINT", SqlType.STRING, 32, "终端类型"),
                    Column.of("ADDRESS", SqlType.STRING, 32, "主机归属地"),
                    Column.of("HOST", SqlType.STRING, 64, "主机地址"),
                    Column.of("DEVICE", SqlType.STRING, 128, "登录设备"),
                    Column.of("CREATOR_ID", SqlType.STRING, 36, "创建人主键"),
                    Column.of("CREATE_DATE", SqlType.DATETIME, "创建时间"),
                    Column.of("MODIFIER_ID", SqlType.STRING, 36, "更新人主键"),
                    Column.of("MODIFY_DATE", SqlType.DATETIME, "更新时间"),
                    Column.of("TENANT_CODE", SqlType.STRING, 32, "租户编码")
            );

            var table = Table.of("X_ID_RECORD", "认证记录", columns, List.of());
            database.addTable(table);
        }
    }

    @Override
    public void downgrade(Database database) throws SQLException {
        // 用户组
        var account = database.getTable("X_ID_ACCOUNT");
        if (account != null) {
            account.drop();
        }

        // 用户组
        var group = database.getTable("X_ID_GROUP");
        if (group != null) {
            group.drop();
        }

        // 用户与组的关联关系
        var accountGroup = database.getTable("X_ID_ACCOUNT_GROUP");
        if (accountGroup != null) {
            accountGroup.drop();
        }

        // 密码
        var password = database.getTable("X_ID_PASSWORD");
        if (password != null) {
            password.drop();
        }

        // 策略
        var strategy = database.getTable("X_ID_STRATEGY");
        if (strategy != null) {
            strategy.drop();
        }
    }
}
