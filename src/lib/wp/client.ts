import axios, { AxiosInstance, AxiosRequestConfig } from 'axios';
import type {
  WpPost,
  WpPostDetail,
  WpPage,
  WpAuthor,
  WpCategory,
  WpTag,
  WpMediaSize,
  WpMenuItem,
  WpSettings,
  WpPaginatedResponse,
  WpPostQueryParams,
  WpPageQueryParams,
} from './types';

// === WordPress API Client ===

export class WpApiClient {
  private client: AxiosInstance;
  private restPrefix: string = 'wp/v2';
  private graphqlUrl: string = '';

  constructor(baseUrl: string, config?: { nonce?: string; restPrefix?: string; graphqlUrl?: string }) {
    this.client = axios.create({
      baseURL: baseUrl,
      headers: {
        'Content-Type': 'application/json',
      },
      ...(config?.nonce ? { headers: { 'X-WP-Nonce': config.nonce } } : {}),
    });

    if (config?.restPrefix) {
      this.restPrefix = config.restPrefix;
    }

    if (config?.graphqlUrl) {
      this.graphqlUrl = config.graphqlUrl;
    }
  }

  // === Posts ===

  async getPosts(params?: WpPostQueryParams): Promise<WpPaginatedResponse<WpPost>> {
    const response = await this.client.get<WpPost[]>(`${this.restPrefix}/posts`, { params });
    
    const total = parseInt(response.headers['x-wp-total'] || '0', 10);
    const totalPages = parseInt(response.headers['x-wp-totalpages'] || '0', 10);
    
    return {
      data: response.data,
      total,
      totalPages,
      currentPage: params?.page || 1,
      perPage: params?.per_page || 10,
    };
  }

  async getPost(id: number, _embed = true): Promise<WpPostDetail> {
    const response = await this.client.get<WpPostDetail>(`${this.restPrefix}/posts/${id}`, {
      params: { _embed },
    });
    return response.data;
  }

  async getPostsBySlug(slug: string): Promise<WpPost[]> {
    const response = await this.client.get<WpPost[]>(`${this.restPrefix}/posts`, {
      params: { slug },
    });
    return response.data;
  }

  // === Pages ===

  async getPages(params?: WpPageQueryParams): Promise<WpPaginatedResponse<WpPage>> {
    const response = await this.client.get<WpPage[]>(`${this.restPrefix}/pages`, { params });
    
    const total = parseInt(response.headers['x-wp-total'] || '0', 10);
    const totalPages = parseInt(response.headers['x-wp-totalpages'] || '0', 10);
    
    return {
      data: response.data,
      total,
      totalPages,
      currentPage: params?.page || 1,
      perPage: params?.per_page || 10,
    };
  }

  async getPage(id: number, _embed = true): Promise<WpPage> {
    const response = await this.client.get<WpPage>(`${this.restPrefix}/pages/${id}`, {
      params: { _embed },
    });
    return response.data;
  }

  async getPageBySlug(slug: string): Promise<WpPage> {
    const response = await this.client.get<WpPage[]>(`${this.restPrefix}/pages`, {
      params: { slug },
    });
    return response.data[0];
  }

  // === Categories ===

  async getCategories(params?: { page?: number; per_page?: number; search?: string }): Promise<WpCategory[]> {
    const response = await this.client.get<WpCategory[]>(`${this.restPrefix}/categories`, { params });
    return response.data;
  }

  async getCategoriesByPost(postId: number): Promise<WpCategory[]> {
    const response = await this.client.get<WpCategory[]>(`${this.restPrefix}/categories`, {
      params: { post: postId },
    });
    return response.data;
  }

  // === Tags ===

  async getTags(params?: { page?: number; per_page?: number; search?: string }): Promise<WpTag[]> {
    const response = await this.client.get<WpTag[]>(`${this.restPrefix}/tags`, { params });
    return response.data;
  }

  async getTagsByPost(postId: number): Promise<WpTag[]> {
    const response = await this.client.get<WpTag[]>(`${this.restPrefix}/tags`, {
      params: { post: postId },
    });
    return response.data;
  }

  // === Authors ===

  async getAuthors(params?: { page?: number; per_page?: number; search?: string }): Promise<WpAuthor[]> {
    const response = await this.client.get<WpAuthor[]>(`${this.restPrefix}/users`, { params });
    return response.data;
  }

  async getAuthor(id: number): Promise<WpAuthor> {
    const response = await this.client.get<WpAuthor>(`${this.restPrefix}/users/${id}`);
    return response.data;
  }

  // === Media ===

  async getMedia(params?: { page?: number; per_page?: number; search?: string; mime?: string }): Promise<WpMediaSize[]> {
    const response = await this.client.get<WpMediaSize[]>(`${this.restPrefix}/media`, { params });
    return response.data;
  }

  async getMediaItem(id: number): Promise<any> {
    const response = await this.client.get(`${this.restPrefix}/media/${id}`);
    return response.data;
  }

  // === Menus ===

  async getMenus(params?: { page?: number; per_page?: number; search?: string }): Promise<WpMenuItem[]> {
    const response = await this.client.get(`${this.restPrefix}/menus`, { params });
    return response.data;
  }

  async getMenuLocations(): Promise<any> {
    const response = await this.client.get(`${this.restPrefix}/menus/locations`);
    return response.data;
  }

  // === Settings ===

  async getSettings(): Promise<WpSettings> {
    const response = await this.client.get(`${this.restPrefix}/settings`);
    return response.data;
  }

  // === Routes ===

  async getRoutes(): Promise<any[]> {
    const response = await this.client.get<any[]>(this.restPrefix);
    return response.data;
  }

  // === Custom GraphQL (if enabled) ===

  async graphqlQuery<T = any>(query: string, variables?: Record<string, unknown>): Promise<T> {
    if (!this.graphqlUrl) {
      throw new Error('GraphQL URL not configured');
    }

    const response = await this.client.post<{ data?: T; errors?: any[] }>('/graphql', {
      query,
      variables,
    });

    if (response.data.errors) {
      throw new Error(response.data.errors[0].message);
    }

    return response.data.data as T;
  }

  // === Utility Methods ===

  async healthCheck(): Promise<boolean> {
    try {
      const response = await this.client.get('/');
      return response.status === 200;
    } catch {
      return false;
    }
  }

  setAuthToken(token: string): void {
    this.client.defaults.headers.common['Authorization'] = `Bearer ${token}`;
  }

  setNonce(nonce: string): void {
    this.client.defaults.headers.common['X-WP-Nonce'] = nonce;
  }

  getRestPrefix(): string {
    return this.restPrefix;
  }
}

// === Singleton Instance (will be initialized with config) ===

let wpClient: WpApiClient | null = null;

export function initWpClient(baseUrl: string, config?: { nonce?: string; restPrefix?: string; graphqlUrl?: string }): WpApiClient {
  if (!wpClient) {
    wpClient = new WpApiClient(baseUrl, config);
  }
  return wpClient;
}

export function getWpClient(): WpApiClient | null {
  return wpClient;
}

// === Convenience Functions (for server-side use) ===

export async function fetchPosts(params?: WpPostQueryParams, baseUrl?: string): Promise<WpPaginatedResponse<WpPost>> {
  const client = baseUrl ? new WpApiClient(baseUrl) : getWpClient();
  if (!client) {
    throw new Error('WordPress client not initialized. Call initWpClient() first or pass baseUrl.');
  }
  return client.getPosts(params);
}

export async function fetchPost(id: number, _embed = true, baseUrl?: string): Promise<WpPostDetail> {
  const client = baseUrl ? new WpApiClient(baseUrl) : getWpClient();
  if (!client) {
    throw new Error('WordPress client not initialized.');
  }
  return client.getPost(id, _embed);
}

export async function fetchPageBySlug(slug: string, baseUrl?: string): Promise<WpPage> {
  const client = baseUrl ? new WpApiClient(baseUrl) : getWpClient();
  if (!client) {
    throw new Error('WordPress client not initialized.');
  }
  return client.getPageBySlug(slug);
}

export default WpApiClient;