import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";
// import type {
//     BaseQueryFn,
//     FetchArgs,
//     FetchBaseQueryError
// } from '@reduxjs/toolkit/query'


export const authApi = createApi({
    reducerPath: 'authApi',
    baseQuery: fetchBaseQuery({
        baseUrl: "https://cafe-admin-api-production.up.railway.app/auth",
        credentials: 'include'
    }),
    endpoints: (builder) => ({
        loginUser: builder.mutation({
            query: (body: {
                companyName: string;
                userName: string;
                email: string;
                password: string;
            }) => {
                return {
                    url: '/sign-in',
                    method: 'post',
                    body,
                };
            },
        }),
        registerUser: builder.mutation({
            query: (body: {
                companyName: string;
                userName: string;
                email: string;
                password: string;
            }) => {
                return {
                    url: '/sign-up',
                    method: 'post',
                    body,
                };
            },
        }),
        refreshToken: builder.mutation <any, void> ({
            query: () => ({
                url: `/refresh`,
                method: 'get',
            })
        })
    }),
});

export const { useLoginUserMutation, useRegisterUserMutation, useRefreshTokenMutation } = authApi;