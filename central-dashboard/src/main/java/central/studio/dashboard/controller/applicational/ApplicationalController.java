package central.studio.dashboard.controller.applicational;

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

import central.data.saas.Application;
import central.lang.Stringx;
import central.provider.scheduled.DataContext;
import central.provider.scheduled.fetcher.DataFetcherType;
import central.provider.scheduled.fetcher.saas.SaasContainer;
import lombok.Setter;
import org.apache.shiro.SecurityUtils;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.web.server.ResponseStatusException;

/// Applicational Api Controller
///
/// 区分应用的接口
///
/// @author Alan Yeh
public class ApplicationalController {

    @Setter(onMethod_ = @Autowired)
    protected DataContext context;

    /// 检查当前用户是否有指定权限
    ///
    /// @param permission    权限
    /// @param applicationId 应用主键
    protected void checkPermission(String permission, String applicationId) {
        var container = context.getData(DataFetcherType.SAAS, SaasContainer.class);
        Application application = container.getApplicationById(applicationId);
        if (application == null) {
            throw new ResponseStatusException(HttpStatus.NOT_FOUND, Stringx.format("应用[{}]不存在", applicationId));
        }

        var subject = SecurityUtils.getSubject();
        subject.checkPermission(permission.replace("*", application.getCode()));
    }
}
