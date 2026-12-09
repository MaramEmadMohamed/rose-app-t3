
export interface OrdersMetadata {
  page: number;
  limit: number;
  total: number;
  totalPages: number;
}

export interface OrdersResponse<TOrder> {
  status: boolean;
  code: number;
  payload: {
    data: TOrder[];
    metadata: OrdersMetadata;
  };
}