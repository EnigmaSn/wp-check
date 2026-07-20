import { create } from 'zustand';
import type { WpPost, WpPostDetail, WpPaginatedResponse } from '@/lib/wp/types';
import { getWpClient } from '@/lib/wp/client';

// === Actions Types for Reducer Pattern ===

type PostsAction =
  | { type: 'LOADING' }
  | { type: 'SET_POSTS'; payload: WpPaginatedResponse<WpPost> }
  | { type: 'ADD_POST'; payload: WpPost }
  | { type: 'UPDATE_POST'; payload: WpPostDetail }
  | { type: 'DELETE_POST'; payload: number }
  | { type: 'SET_SINGLE_POST'; payload: WpPostDetail }
  | { type: 'CLEAR_ERROR' }
  | { type: 'SET_ERROR'; payload: string };

// === Post Store State ===

interface PostsState {
  posts: WpPaginatedResponse<WpPost>;
  currentPost: WpPostDetail | null;
  loading: boolean;
  error: string | null;
}

// === Post Store Actions ===

interface PostsActions {
  fetchPosts: (page?: number) => Promise<void>;
  fetchSinglePost: (id: number) => Promise<void>;
  refreshPosts: () => Promise<void>;
  clearCurrentPost: () => void;
  setError: (error: string) => void;
}

// === Initial State ===

const initialState: PostsState = {
  posts: {
    data: [],
    total: 0,
    totalPages: 0,
    currentPage: 1,
    perPage: 10,
  },
  currentPost: null,
  loading: false,
  error: null,
};

// === Reducer ===

function postsReducer(state: PostsState, action: PostsAction): PostsState {
  switch (action.type) {
    case 'LOADING':
      return { ...state, loading: true, error: null };
    case 'SET_POSTS':
      return { ...state, posts: action.payload, loading: false, error: null };
    case 'ADD_POST':
      return {
        ...state,
        posts: {
          ...state.posts,
          data: [...state.posts.data, action.payload],
        },
      };
    case 'UPDATE_POST':
      return {
        ...state,
        posts: {
          ...state.posts,
          data: state.posts.data.map((p) =>
            p.id === action.payload.id ? { ...p, ...action.payload } : p
          ),
        },
        currentPost:
          state.currentPost?.id === action.payload.id
            ? action.payload
            : state.currentPost,
      };
    case 'DELETE_POST':
      return {
        ...state,
        posts: {
          ...state.posts,
          data: state.posts.data.filter((p) => p.id !== action.payload),
        },
      };
    case 'SET_SINGLE_POST':
      return { ...state, currentPost: action.payload, loading: false };
    case 'CLEAR_ERROR':
      return { ...state, error: null };
    case 'SET_ERROR':
      return { ...state, error: action.payload, loading: false };
    default:
      return state;
  }
}

// === Store ===

export const usePostsStore = create<PostsState & PostsActions>((set, get) => ({
  ...initialState,

  fetchPosts: async (page = 1) => {
    set({ loading: true, error: null });
    try {
      const client = getWpClient();
      if (!client) {
        throw new Error('WordPress client not initialized');
      }
      const response = await client.getPosts({ page, per_page: get().posts.perPage || 10 });
      set({ type: 'SET_POSTS', payload: response });
    } catch (error: unknown) {
      const message = error instanceof Error ? error.message : 'Unknown error';
      set({ type: 'SET_ERROR', payload: message });
    }
  },

  fetchSinglePost: async (id: number) => {
    set({ loading: true, error: null });
    try {
      const client = getWpClient();
      if (!client) {
        throw new Error('WordPress client not initialized');
      }
      const post = await client.getPost(id);
      set({ type: 'SET_SINGLE_POST', payload: post });
    } catch (error: unknown) {
      const message = error instanceof Error ? error.message : 'Unknown error';
      set({ type: 'SET_ERROR', payload: message });
    }
  },

  refreshPosts: async () => {
    const currentPage = get().posts.currentPage;
    await get().fetchPosts(currentPage);
  },

  clearCurrentPost: () => {
    set({ currentPost: null });
  },

  setError: (error: string) => {
    set({ type: 'SET_ERROR', payload: error });
  },
}));