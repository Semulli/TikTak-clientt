export interface RegisterPayload {
  full_name: string;
  phone: string;
  password: string;
}

export interface LoginPayload {
  phone: string;
  password: string;
}

export interface Tokens {
  access_token: string;
  refresh_token: string;
}

export interface UserProfile {
  id: number;
  full_name: string;
  phone: string;
}

export interface LoginResponse {
  tokens: Tokens;
  user: UserProfile;
}

export interface RegisterResponse {
  message: string;
  user: UserProfile;
}

export interface ICategories {
  id?: number;
  name: string;
  img_url: string;
}

export interface IProducts {
  id: number;
  title: string;
  img_url: string;
  price: number;
}

export interface ICategories {
  id?: number;
  name: string;
  img_url: string;
}

export interface IProducts {
  id: number;
  title: string;
  img_url: string;
  description: string;
  price: number;
  type: string;
  created_at: string;
  category: {
    id: number;
    name: string;
  };
  is_favorite?: boolean;
}

export interface IBasketProduct {
  id: number;
  title: string;
  img_url: string;
  description: string;
  price: string;
  type: string;
  created_at: string;
  category: {
    id: number;
    name: string;
    img_url: string;
    description: string;
    created_at: string;
  };
}

export interface IBasketItem {
  id: number;
  quantity: number;
  total_price: string;
  product: IBasketProduct;
}

export interface IBasketData {
  items: IBasketItem[];
  total: string;
  count: number;
}

export interface BasketState {
  items: IBasketItem[];
  total: string;
  count: number;
  loading: boolean;
  fetchBasket: () => Promise<void>;
  addToBasket: (productId: number) => Promise<void>;
  removeFromBasket: (productId: number) => Promise<void>;
}


export interface ICampaign {
  id: number;
  title: string;
  description: string;
  img_url: string;
  created_at: string;
}

export interface Props {
  campaigns: ICampaign[];
}

// Profile
export interface UserFormData {
  full_name: string;
  phone: string;
  email: string;
  address: string;
  password: string;
  confirmPassword?: string;
}

