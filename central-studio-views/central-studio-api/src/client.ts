/**
 * HTTP 客户端工厂
 *
 * @author Alan Yeh
 */

import axios, {AxiosInstance, AxiosStatic} from 'axios';

export type {AxiosInstance, AxiosStatic};

let globalClient: AxiosInstance | null = null;
let configured = false;

/**
 * 默认 client 工厂
 */
function createDefaultClient(axios: AxiosStatic): AxiosInstance {
    const client = axios.create({
        timeout: 30000,
        headers: {
            'Content-Type': 'application/json',
        },
    });

    client.interceptors.response.use(
        (response) => response,
        (error) => {
            if (error.response?.status === 401 && typeof window !== 'undefined') {
                window.location.href = '/secureity?redirect_uri=' + window.location.href;
            }
            return Promise.reject(error);
        }
    );

    return client;
}

/**
 * 配置全局 HTTP 客户端
 *
 * 只需调用一次，后续所有 API 共用同一个 client 实例
 *
 * @param factory 工厂函数，传入 axios 模块，返回配置好的 AxiosInstance
 * @example
 * configureClient(axios => {
 *   const client = axios.create({ baseURL: '/dashboard/api', timeout: 5000 });
 *   client.interceptors.request.use(tokenInterceptor);
 *   return client;
 * });
 */
export function configureClient(factory: (axios: AxiosStatic) => AxiosInstance): void {
    if (configured) {
        throw new Error('configureClient 只能调用一次，请确保只在应用入口调用一次');
    }

    globalClient = factory(axios);
    configured = true;
}

/**
 * 获取全局 HTTP 客户端
 *
 * 已配置则返回已配置的 client，未配置则使用默认 client
 */
export function getClient(): AxiosInstance {
    if (!globalClient) {
        globalClient = createDefaultClient(axios);
        configured = true; // 标记已初始化，后续重复调用不会重新创建
    }
    return globalClient;
}
