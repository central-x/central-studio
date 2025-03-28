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

import central.sql.SqlExecutor;
import central.sql.datasource.migration.Migration;
import central.studio.provider.database.initialization.MasterTenantInitializer;
import central.util.Version;
import lombok.SneakyThrows;

import java.sql.SQLException;

/// 初始化数据
///
/// @author Alan Yeh
public class v0_0_8_initialize extends Migration {
    public v0_0_8_initialize() {
        super(Version.of("0.0.7"), Version.of("0.0.8"));
    }

    @Override
    @SneakyThrows
    public void upgrade(SqlExecutor executor) throws SQLException {
        // 初始化主租户
        var masterTenantInitializer = new MasterTenantInitializer(executor);
        masterTenantInitializer.initialize();
    }
}
