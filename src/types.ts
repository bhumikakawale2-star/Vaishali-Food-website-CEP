import { MenuItem } from './data/restaurantData';

export interface CartItem {
  item: MenuItem;
  quantity: number;
}

export interface OrderDetails {
  orderType: 'delivery' | 'takeaway' | 'dinein';
  customerName: string;
  phone: string;
  address: string;
  notes: string;
}
