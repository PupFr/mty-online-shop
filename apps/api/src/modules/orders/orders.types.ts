export type OrderStatus =
  | 'draft'
  | 'awaiting_payment'
  | 'paid'
  | 'manual_review'
  | 'fulfilling'
  | 'out_for_delivery'
  | 'delivered'
  | 'cancelled';
