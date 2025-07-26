import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";
// import type {
//     BaseQueryFn,
//     FetchArgs,
//     FetchBaseQueryError
// } from '@reduxjs/toolkit/query'


export const authApi = createApi({
    reducerPath: 'authApi',
    baseQuery: fetchBaseQuery({
        baseUrl: "https://cafe-admin-api-production.up.railway.app/auth"
    }),
    endpoints: (builder) => ({
        login: builder.mutation({
            query: (body: {login: string; password: string}) => {
                return {
                    url: '/sign-in',
                    method: 'post',
                    body,
                };
            },
        }),
        // register: builder.mutation({
        //     query
        // })
    }),
});


export const { useLoginMutation } = authApi;