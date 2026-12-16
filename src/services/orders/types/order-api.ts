export interface OrderApiProduct {
  id: string;
  title: string;
  cover: string;
  rating?: number | null;
}

export interface OrderApiItem {
  id: string;
  orderId: string;
  productId: string;
  quantity: number;
  price: string;
  createdAt: string;
  rating?: number | null;
  product: OrderApiProduct;
}

export interface OrderApiAddress {
  id: string;
  title: string;
  city: string;
  street: string;
  phone: string;
  isPrimary: boolean;
}

export interface OrderApi {
  id: string;
  userId: string;
  addressId: string;
  status: string;
  paymentMethod: string;
  paymentStatus: string;
  deliveryStatus?: string | null;
  subtotal: string;
  discount: string;
  shipping: string;
  total: string;
  trackingNumber: string | null;
  notes: string | null;
  createdAt: string;
  updatedAt: string;
  address: OrderApiAddress;
  orderItems: OrderApiItem[];
}

export interface OrdersMetadata {
  page: number;
  limit: number;
  total: number;
  totalPages: number;
}

export interface OrdersResponse {
  status: boolean;
  code: number;
  payload: {
    data: OrderApi[];
    metadata: OrdersMetadata;
  };
}
