// Need to use the React-specific entry point to import createApi
import { createApi, fetchBaseQuery } from '@reduxjs/toolkit/query/react'
import {  type IResponceDelete, type IResponce, type IResponceImage, type IPostImage, type IResponcePost, type IPost, type IPut } from './apiTypes'

// Define a service using a base URL and expected endpoints
export const toDosApi = createApi({
  reducerPath: 'toDosApi',
  baseQuery: fetchBaseQuery({ baseUrl: 'https://to-dos-api.softclub.tj/api/' }),
  tagTypes: ['Todo'],
  endpoints: (builder) => ({
    getTodos: builder.query<IResponce, null>({
      query: () => `to-dos`,
      providesTags: ['Todo']
    }),
    deleteTodo: builder.mutation<IResponceDelete, number>({
      query: (todoId) => ({
        url: `/to-dos?id=${todoId}`,
        method: 'DELETE'
      }),
      invalidatesTags: ['Todo']
    }),
    deleteImage : builder.mutation<IResponceDelete, number>({
      query: (imageId) => ({
        url: `to-dos/images/${imageId}`,
        method: 'DELETE',
      }),
      invalidatesTags: ['Todo']
    }),
    checkTodo: builder.mutation<IResponceDelete, number>({
      query: (todoId) => ({
        url: `https://to-dos-api.softclub.tj/completed?id=${todoId}`,
        method: 'PUT'
      }),
      invalidatesTags: ['Todo']
    }),
    addImg: builder.mutation<IResponceImage ,IPostImage>({
      query: ({todoId, newImg}) => ({
        url: `to-dos/${todoId}/images`,
        method: 'POST',
        body: newImg
      }),
      invalidatesTags: ['Todo']
    }),
    addTodo: builder.mutation<IResponcePost, IPost>({
      query: (newTodo) => ({
        url: `to-dos`,
        method: 'POST',
        body: newTodo
      }),
      invalidatesTags: ['Todo']
    }),
    editTodo: builder.mutation<IResponcePost, IPut>({
      query: (todo) => ({
        url: 'to-dos',
        method: 'PUT',
        body: todo
      }),
      invalidatesTags: ['Todo']
    }),
    getTodoById: builder.query<IResponce, number|null>({
      query: (id) => `to-dos/${id}`,
      providesTags: ['Todo']
    })
  }),
  
})

// Export hooks for usage in functional components, which are
// auto-generated based on the defined endpoints
export const { useGetTodosQuery, useDeleteTodoMutation, useDeleteImageMutation, useCheckTodoMutation, useAddImgMutation, useAddTodoMutation, useEditTodoMutation, useGetTodoByIdQuery } = toDosApi