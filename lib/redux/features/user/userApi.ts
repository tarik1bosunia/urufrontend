import { apiSlice } from '../../api/apiSlice';

interface User {
  id: number;
  email: string;
  first_name: string | null;
  last_name: string | null;
  role: string;
  avatar?: string;
}

export const userApi = apiSlice.injectEndpoints({
  endpoints: (builder) => ({
    getProfile: builder.query<User, void>({
      query: () => '/account/auth/profile/',
      providesTags: ['Auth'],
    }),
  }),
});

export const { useGetProfileQuery } = userApi;