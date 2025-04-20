/**
 * HTTP 客户端工厂
 *
 * @author Alan Yeh
 */

import axios, {AxiosInstance} from 'axios';

export type {AxiosInstance};

let client: AxiosInstance | null = null;

/**
 * 获取 HTTP 客户端
 *
 * 使用相对路径，适用于浏览器环境
 *
 * @returns 配置好的 axios 实例
 */
export function createClient(): AxiosInstance {
    if (client) {
        return client;
    }

    client = axios.create({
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

export default createClient;
