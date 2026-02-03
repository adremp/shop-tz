export type SessionUser = {
  id: number;
  firstName: string;
  lastName: string;
  email: string;
  username?: string;
};

export type LoginResponse = SessionUser & {
  token?: string;
  accessToken?: string;
  refreshToken?: string;
};

export type Product = {
  id: number;
  title: string;
  category: string;
  price: number;
  description: string;
  thumbnail: string;
  images: string[];
};

export type ProductsResponse = {
  products: Product[];
  total: number;
  skip: number;
  limit: number;
};
