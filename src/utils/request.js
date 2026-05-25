const baseURL = import.meta.env.VITE_API_BASE_URL || 'http://localhost:8000/api';
export async function request(url, options = {}) {
    const { method = 'GET', data, header } = options;
    const fullUrl = url.startsWith('http') ? url : `${baseURL}${url}`;
    const config = {
        method,
        headers: {
            'Content-Type': 'application/json',
            ...header
        }
    };
    if (data && (method === 'POST' || method === 'PUT')) {
        config.body = JSON.stringify(data);
    }
    try {
        const response = await fetch(fullUrl, config);
        if (!response.ok) {
            throw new Error(`HTTP error! status: ${response.status}`);
        }
        const result = await response.json();
        if (result.code !== 200) {
            throw new Error(result.message || 'Request failed');
        }
        return result.data;
    }
    catch (error) {
        console.error('Request error:', error);
        throw error;
    }
}
export function get(url, options) {
    return request(url, { method: 'GET', ...options });
}
export function post(url, data, options) {
    return request(url, { method: 'POST', data, ...options });
}
export function put(url, data, options) {
    return request(url, { method: 'PUT', data, ...options });
}
export function del(url, options) {
    return request(url, { method: 'DELETE', ...options });
}
//# sourceMappingURL=request.js.map