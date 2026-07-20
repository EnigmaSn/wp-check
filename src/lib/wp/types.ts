// === WordPress REST API Types ===

export interface WpMediaSize {
  name: string;
  widths: number;
  heights: number;
  file_size?: number;
  mime_type: string;
  source_url: string;
}

export interface WpMediaDetail {
  width: number;
  height: number;
  file: string;
  sizes: Record<string, WpMediaSize>;
}

export interface WpMediaType {
  slug: string;
  details?: WpMediaDetail;
  source_url: string;
}

export interface WpFeaturedMedia {
  id: number;
  alt_text: string;
  caption?: string;
  description: { rendered: string };
  media_type: string;
  mime_type: string;
  source_url: string;
  title: { rendered: string };
}

export interface WpTerm {
  id: number;
  count: number;
  description: string;
  link: string;
  name: string;
  slug: string;
  taxonomy: string;
}

export interface WpTaxonomy {
  id: number;
  slug: string;
  name: string;
  count: number;
}

// === Post Types ===

export interface WpPost {
  id: number;
  date: string;
  date_gmt: string;
  modified: string;
  modified_gmt: string;
  slug: string;
  status: 'publish' | 'future' | 'draft' | 'pending' | 'private';
  type: string;
  link: string;
  title: { rendered: string };
  content: { rendered: string; protected: boolean };
  excerpt: { rendered: string; protected: boolean };
  author: number;
  featured_media: number;
  comment_status: 'open' | 'closed';
  ping_status: 'open' | 'closed';
  sticky: boolean;
  template: string;
  format: 'standard' | 'aside' | 'chat' | 'gallery' | 'link' | 'image' | 'quote' | 'status' | 'video' | 'audio';
  meta: Record<string, unknown>;
  categories?: number[];
  tags?: number[];
  _embedded?: {
    author?: WpAuthor[];
    'wp:featuredmedia'?: WpFeaturedMedia[];
    'wp:term'?: WpTerm[][];
  };
}

export interface WpPostDetail extends WpPost {
  categories: number[];
  tags: number[];
  Yoast_head?: string;
  Yoast_seo?: {
    grade: 'good' | 'ok' | 'poor';
  };
}

// === Page Types ===

export interface WpPage {
  id: number;
  date: string;
  date_gmt: string;
  modified: string;
  modified_gmt: string;
  slug: string;
  status: 'publish' | 'future' | 'draft' | 'pending' | 'private';
  type: string;
  link: string;
  title: { rendered: string };
  content: { rendered: string; protected: boolean };
  excerpt: { rendered: string; protected: boolean };
  menu_order: number;
  parent: number;
  author: number;
  featured_media: number;
  comment_status: 'open' | 'closed';
  ping_status: 'open' | 'closed';
  template: string;
  meta: Record<string, unknown>;
  _embedded?: {
    author?: WpAuthor[];
    'wp:featuredmedia'?: WpFeaturedMedia[];
  };
}

// === Author Types ===

export interface WpAuthor {
  id: number;
  name: string;
  slug: string;
  description: string;
  link: string;
  avatar_url: string;
}

// === Taxonomy Types ===

export interface WpCategory extends WpTerm {}

export interface WpTag extends WpTerm {}

// === Comment Types ===

export interface WpComment {
  id: number;
  author: number;
  author_email: string;
  author_ip: string;
  author_url: string;
  author_agent: string;
  date: string;
  date_gmt: string;
  content: { rendered: string };
  link: string;
  post: number;
  parent: number;
  status: 'approved' | 'spam' | 'trash' | 'pending';
  type: string;
  author_user_agent: string;
}

// === WPConfig (for wp-api-fetch) ===

export interface WpConfig {
  rest_url: string;
  nonce?: string;
}

// === API Response Types ===

export interface WpApiResponse<T> {
  data: T;
  headers?: Record<string, string>;
}

export interface WpPaginatedResponse<T> {
  data: T[];
  total: number;
  totalPages: number;
  currentPage: number;
  perPage: number;
}

// === Custom Post Type Examples ===

export interface WpPortfolioItem extends WpPost {
  meta: {
    client_name?: string;
    project_url?: string;
    technologies?: string[];
    featured_image?: string;
  };
}

export interface WpTestimonial extends WpPost {
  meta: {
    client_name?: string;
    client_title?: string;
    company?: string;
    rating?: number;
    avatar_url?: string;
  };
}

// === SEO Types ===

export interface WpSeoData {
  title: string;
  description: string;
  metakey: string;
  metadesc: string;
  canonical: string;
  robots: {
    index: number;
    nofollow: number;
    noindex: number;
    noroledata: number;
    'max-snippet': number;
    'max-image-preview': string;
    'max-video-preview': number;
  };
  schema: {
    webPage: {
      about: unknown;
      article: unknown;
      breadcrumbs: {
        itemListElement: Array<{
          position: number;
          item: { url: string; name: string };
        }>;
      };
    };
  };
}

// === Query Params for WordPress REST API ===

export interface WpPostQueryParams {
  page?: number;
  per_page?: number;
  search?: string;
  categories?: number[];
  tags?: number[];
  author?: number;
  status?: 'publish' | 'draft' | 'future';
  orderby?: 'date' | 'id' | 'include' | 'name' | 'parent' | 'relevance' | 'slug' | 'title';
  order?: 'desc' | 'asc';
  slug?: string;
  exclude?: number[];
  include?: number[];
  offset?: number;
}

export interface WpPageQueryParams {
  page?: number;
  per_page?: number;
  status?: 'publish' | 'draft' | 'future';
  orderby?: 'date' | 'id' | 'include' | 'name' | 'parent' | 'relevance' | 'slug' | 'title';
  order?: 'desc' | 'asc';
  slug?: string;
  parent?: number;
  exclude?: number[];
  include?: number[];
}

// === Block Pattern Types ===

export interface WpBlockPattern {
  category: {
    name: string;
    label: string;
  };
  content: string;
  description: string;
  keyword: string;
  title: string;
  viewportWidth: string;
}

// === Widget Types ===

export interface WpWidget {
  id: string;
  name: string;
  sidebar: string;
  description: string;
  id_base: string;
  widget_type: string;
}

// === Settings Types ===

export interface WpSettings {
  title: string;
  description: string;
  url: string;
  siteurl: string;
  admin_url: string;
  login_url: string;
  timezone: string;
  date_format: string;
  time_format: string;
  start_of_week: number;
  language: string;
  rtl: boolean;
}

// === Menu Types ===

export interface WpMenuItem {
  ID: number;
  id: string;
  menu_item_parent: string;
  object: string;
  object_id: number;
  title: string;
  url: string;
  target: string;
  classes: string[];
  xfnd: string;
  description: string;
  meta: Record<string, string>;
  child_items?: WpMenuItem[];
}

export interface WpMenu {
  id: number;
  name: string;
  slug: string;
  menu_items: WpMenuItem[];
}