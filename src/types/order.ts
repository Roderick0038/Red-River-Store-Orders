export interface Order {
  id: string;
  name: string;
  store: string;
  order_date: string;
  product_number: string;
  description: string;
  quantity: number;
  schedule_arrival: string;
  notes: string;
  cross_dock: boolean;
  status: 'pending' | 'fulfilled';
  fulfilled_at?: string;
}