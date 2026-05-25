const baseURL = import.meta.env.VITE_API_BASE_URL || 'http://localhost:8000/api'

interface RequestOptions {
  method?: 'GET' | 'POST' | 'PUT' | 'DELETE'
  data?: Record<string, unknown>
  header?: Record<string, string>
}

export async function request<T = unknown>(
  url: string,
  options: RequestOptions = {}
): Promise<T> {
  const { method = 'GET', data, header } = options
  
  const fullUrl = url.startsWith('http') ? url : `${baseURL}${url}`
  
  const config: RequestInit = {
    method,
    headers: {
      'Content-Type': 'application/json',
      ...header
    }
  }
  
  if (data && (method === 'POST' || method === 'PUT')) {
    config.body = JSON.stringify(data)
  }
  
  try {
    const response = await fetch(fullUrl, config)
    
    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`)
    }
    
    const result = await response.json()
    
    if (result.code !== 200) {
      throw new Error(result.message || 'Request failed')
    }
    
    return result.data
  } catch (error) {
    console.error('Request error:', error)
    throw error
  }
}

export function get<T = unknown>(url: string, options?: Omit<RequestOptions, 'method'>): Promise<T> {
  return request(url, { method: 'GET', ...options })
}

export function post<T = unknown>(url: string, data?: Record<string, unknown>, options?: Omit<RequestOptions, 'method' | 'data'>): Promise<T> {
  return request(url, { method: 'POST', data, ...options })
}

export function put<T = unknown>(url: string, data?: Record<string, unknown>, options?: Omit<RequestOptions, 'method' | 'data'>): Promise<T> {
  return request(url, { method: 'PUT', data, ...options })
}

export function del<T = unknown>(url: string, options?: Omit<RequestOptions, 'method'>): Promise<T> {
  return request(url, { method: 'DELETE', ...options })
}
