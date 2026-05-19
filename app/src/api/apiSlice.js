import { createApi, fetchBaseQuery } from '@reduxjs/toolkit/query/react';

export const apiSlice = createApi({
  reducerPath: 'api',
  baseQuery: fetchBaseQuery({ baseUrl: '/api' }),
  tagTypes: ['Item', 'Collection', 'User'],
  endpoints: (builder) => ({
    // ── Items ──────────────────────────────────────────────
    getItems: builder.query({
      query: () => '/items',
      providesTags: (result) =>
        result
          ? [
              ...result.items.map(({ id }) => ({ type: 'Item', id })),
              { type: 'Item', id: 'LIST' },
            ]
          : [{ type: 'Item', id: 'LIST' }],
    }),

    getItem: builder.query({
      query: (id) => `/items/${id}`,
      providesTags: (_r, _e, id) => [{ type: 'Item', id }],
    }),

    createItem: builder.mutation({
      query: (body) => ({ url: '/items', method: 'POST', body }),
      invalidatesTags: [{ type: 'Item', id: 'LIST' }, { type: 'Collection', id: 'LIST' }],
    }),

    updateItem: builder.mutation({
      query: ({ id, ...patch }) => ({
        url: `/items/${id}`, method: 'PATCH', body: patch,
      }),
      invalidatesTags: (_r, _e, { id }) => [
        { type: 'Item', id },
        { type: 'Item', id: 'LIST' },
      ],
    }),

    deleteItem: builder.mutation({
      query: (id) => ({ url: `/items/${id}`, method: 'DELETE' }),
      invalidatesTags: (_r, _e, id) => [
        { type: 'Item', id },
        { type: 'Item', id: 'LIST' },
        { type: 'Collection', id: 'LIST' },
      ],
    }),

    // ── Collections ────────────────────────────────────────
    getCollections: builder.query({
      query: () => '/collections',
      providesTags: (result) =>
        result
          ? [
              ...result.collections.map(({ id }) => ({ type: 'Collection', id })),
              { type: 'Collection', id: 'LIST' },
            ]
          : [{ type: 'Collection', id: 'LIST' }],
    }),

    getCollection: builder.query({
      query: (id) => `/collections/${id}`,
      providesTags: (_r, _e, id) => [
        { type: 'Collection', id },
        { type: 'Item', id: 'LIST' },
      ],
    }),

    createCollection: builder.mutation({
      query: (body) => ({ url: '/collections', method: 'POST', body }),
      invalidatesTags: [{ type: 'Collection', id: 'LIST' }],
    }),

    updateCollection: builder.mutation({
      query: ({ id, ...patch }) => ({
        url: `/collections/${id}`, method: 'PATCH', body: patch,
      }),
      invalidatesTags: (_r, _e, { id }) => [
        { type: 'Collection', id },
        { type: 'Collection', id: 'LIST' },
      ],
    }),

    // ── Search ─────────────────────────────────────────────
    searchItems: builder.query({
      query: (params) => ({
        url: '/search',
        params,
      }),
      providesTags: [{ type: 'Item', id: 'LIST' }],
    }),

    // ── User ───────────────────────────────────────────────
    getUser: builder.query({
      query: () => '/user',
      providesTags: ['User'],
    }),
  }),
});

export const {
  useGetItemsQuery,
  useGetItemQuery,
  useCreateItemMutation,
  useUpdateItemMutation,
  useDeleteItemMutation,
  useGetCollectionsQuery,
  useGetCollectionQuery,
  useCreateCollectionMutation,
  useUpdateCollectionMutation,
  useSearchItemsQuery,
  useGetUserQuery,
} = apiSlice;
