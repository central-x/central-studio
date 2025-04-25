/**
 * 测试认证辅助模块
 *
 * @author Alan Yeh
 */

import axios, {AxiosInstance} from 'axios';

const BASE_URL = process.env.TEST_BASE_URL!;

/**
 * 生成指定长度的随机字符串
 */
export function randomString(length: number = 8): string {
    const chars = 'abcdefghijklmnopqrstuvwxyz0123456789';
    let result = '';
    for (let i = 0; i < length; i++) {
        result += chars.charAt(Math.floor(Math.random() * chars.length));
    }
    return result;
}

/**
 * 生成唯一用户名（用于测试，最大 16 字符）
 */
export function uniqueUsername(): string {
    const timestamp = Date.now().toString(36);
    const random = randomString(3);
    return `a${timestamp}${random}`.slice(0, 16);
}

/**
 * 计算 SHA256 哈希值
 */
export function sha256(message: string): string {
    const crypto = require('crypto');
    return crypto.createHash('sha256').update(message).digest('hex');
}

/**
 * 登录并获取 token（从 set-cookie 中提取 JWT）
 */
export async function login(): Promise<string> {
    const response = await axios.post(
        `${BASE_URL}/identity/api/login`,
        {
            account: process.env.TEST_ACCOUNT!,
            password: sha256(process.env.TEST_PASSWORD!),
            secret: process.env.TEST_SECRET!,
        },
        {
            headers: {
                'X-Tenant': process.env.TEST_TENANT!,
                'Content-Type': 'application/json',
            },
            withCredentials: true,
        }
    );

    const setCookie = response.headers['set-cookie'] as string | string[] | undefined;
    if (setCookie) {
        const cookies = Array.isArray(setCookie) ? setCookie : [setCookie];
        for (const cookie of cookies) {
            const parts = cookie.split(';')[0];
            const [key, value] = parts.split('=');
            if (key && value && key.trim() === 'Authorization') {
                return value.trim();
            }
        }
    }
    throw new Error('Login failed: no Authorization cookie found');
}

/**
 * 创建已认证的 axios 实例
 */
let cachedClient: AxiosInstance | null = null;
let clientPromise: Promise<AxiosInstance> | null = null;

export async function createTestClient(): Promise<AxiosInstance> {
    if (cachedClient) {
        return cachedClient;
    }

    if (clientPromise) {
        return clientPromise;
    }

    clientPromise = (async () => {
        cachedClient = axios.create({
            baseURL: BASE_URL,
            headers: {
                'Content-Type': 'application/json',
            },
            withCredentials: true
        });

        const token = await login();

        cachedClient.interceptors.request.use((request) => {
            request.headers.set("Authorization", `Bearer ${token}`);
            return request;
        })

        return cachedClient;
    })();

    return clientPromise;
}
