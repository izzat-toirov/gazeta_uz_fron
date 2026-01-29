const API_URL = process.env.NEXT_PUBLIC_API_URL || 'https://gazeta-uz.onrender.com';

export async function fetchApi<T>(endpoint: string, options: RequestInit = {}): Promise<T> {
    const isFormData = options.body instanceof FormData;

    const res = await fetch(`${API_URL}${endpoint}`, {
        ...options,
        headers: {
            ...(isFormData ? {} : { 'Content-Type': 'application/json' }),
            ...options.headers,
        },
        next: { revalidate: 60 }, // Revalidate every minute by default
    });

    if (!res.ok) {
        throw new Error(`API error: ${res.statusText}`);
    }

    return res.json();
}

export const api = {
    auth: {
        login: (data: any) => fetchApi<any>('/auth/login', { method: 'POST', body: JSON.stringify(data) }),
        register: (data: any) => fetchApi<any>('/auth/register', { method: 'POST', body: JSON.stringify(data) }),
        profile: (token: string) => fetchApi<any>('/auth/profile', { headers: { Authorization: `Bearer ${token}` } }),
    },
    posts: {
        list: (query?: string) => fetchApi<any[]>(`/posts${query ? `?${query}` : ''}`),
        trending: (limit: number = 5) => fetchApi<any[]>(`/posts/trending?limit=${limit}`),
        get: (id: number | string) => fetchApi<any>(`/posts/${id}`),
        create: (data: any, token: string) => fetchApi<any>('/posts', { method: 'POST', body: JSON.stringify(data), headers: { Authorization: `Bearer ${token}` } }),
        update: (id: number, data: any, token: string) => fetchApi<any>(`/posts/${id}`, { method: 'PATCH', body: JSON.stringify(data), headers: { Authorization: `Bearer ${token}` } }),
        delete: (id: number, token: string) => fetchApi<any>(`/posts/${id}`, { method: 'DELETE', headers: { Authorization: `Bearer ${token}` } }),
    },
    categories: {
        list: () => fetchApi<any[]>('/categories'),
        create: (data: any, token: string) => fetchApi<any>('/categories', { method: 'POST', body: JSON.stringify(data), headers: { Authorization: `Bearer ${token}` } }),
        delete: (id: number, token: string) => fetchApi<any>(`/categories/${id}`, { method: 'DELETE', headers: { Authorization: `Bearer ${token}` } }),
    },
    tags: {
        list: () => fetchApi<any[]>('/tags'),
    },
    stats: {
        dashboard: (token: string) => fetchApi<any>('/stats/dashboard', { headers: { Authorization: `Bearer ${token}` } }),
    },
    files: {
        upload: (formData: FormData, token: string) => fetchApi<any>('/files/upload', {
            method: 'POST',
            body: formData,
            headers: {
                Authorization: `Bearer ${token}`,
            },
        }),
        list: (token: string) => fetchApi<any[]>('/files', { headers: { Authorization: `Bearer ${token}` } }),
        delete: (id: number, token: string) => fetchApi<any>(`/files/${id}`, { method: 'DELETE', headers: { Authorization: `Bearer ${token}` } }),
    },
    users: {
        list: (token: string) => fetchApi<any[]>('/users', { headers: { Authorization: `Bearer ${token}` } }),
        update: (id: number, data: any, token: string) => fetchApi<any>(`/users/${id}`, { method: 'PATCH', body: JSON.stringify(data), headers: { Authorization: `Bearer ${token}` } }),
        delete: (id: number, token: string) => fetchApi<any>(`/users/${id}`, { method: 'DELETE', headers: { Authorization: `Bearer ${token}` } }),
    },
    comments: {
        list: (postId: number) => fetchApi<any[]>(`/comments/post/${postId}`),
        create: (data: { content: string; postId: number; parentId?: number }, token: string) =>
            fetchApi<any>('/comments', {
                method: 'POST',
                headers: {
                    Authorization: `Bearer ${token}`,
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify(data)
            }),
        delete: (id: number, token: string) =>
            fetchApi<void>(`/comments/${id}`, {
                method: 'DELETE',
                headers: { Authorization: `Bearer ${token}` }
            })
    }
};
