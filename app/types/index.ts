export type Role = 'SUPER_ADMIN' | 'ADMIN' | 'EDITOR' | 'AUTHOR' | 'READER';
export type PostStatus = 'DRAFT' | 'PUBLISHED';

export interface User {
    id: number;
    email: string;
    name: string;
    bio?: string;
    avatarUrl?: string;
    role: Role;
    createdAt: string;
    updatedAt: string;
}

export interface Translation {
    id: number;
    language: string;
    title?: string;
    name?: string;
    content?: string;
}

export interface Category {
    id: number;
    slug: string;
    translations: Translation[];
}

export interface Tag {
    id: number;
    slug: string;
    translations: Translation[];
}

export interface Post {
    id: number;
    slug: string;
    status: PostStatus;
    authorId: number;
    categoryId: number;
    author: User;
    category: Category;
    tags: Tag[];
    translations: Translation[];
    viewCount: number;
    thumbnailUrl?: string;
    createdAt: string;
    updatedAt: string;
}

export interface Comment {
    id: number;
    content: string;
    userId: number;
    postId: number;
    parentId?: number;
    user: User;
    replies?: Comment[];
    createdAt: string;
}

export interface FileAsset {
    id: number;
    originalName: string;
    filename: string;
    path: string;
    url: string;
    mimetype: string;
    size: number;
    createdAt: string;
}

export interface DashboardStats {
    totalPosts: number;
    totalUsers: number;
    totalComments: number;
    totalCategories: number;
    totalViews: number;
    postsByStatus: { status: string; _count: number }[];
}
