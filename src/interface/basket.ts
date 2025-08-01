// Basket related interfaces
export interface BasketItemProps {
  id: number;
  img: string;
  title: string;
  price: string;
  quantity: number;
}

export interface BasketSummaryProps {
  total: string;
  delivery: string;
  final: string;
} 