import axios from 'axios';

import type { LoginResponse, ProductsResponse } from '@/lib/types';

const api = axios.create({
  baseURL: 'https://dummyjson.com',
  headers: {
    'Content-Type': 'application/json'
  }
});

export async function loginRequest(username: string, password: string): Promise<LoginResponse> {
  const { data } = await api.post<LoginResponse>('/auth/login', {
    username,
    password
  });
  return data;
}

export async function fetchProducts(limit = 12): Promise<ProductsResponse> {
  const { data } = await api.get<ProductsResponse>(`/products?limit=${limit}`);
  return data;
}
