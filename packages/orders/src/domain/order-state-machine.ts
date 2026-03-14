export type OrderState =
  | 'draft'
  | 'awaiting_payment'
  | 'paid'
  | 'manual_review'
  | 'fulfilling'
  | 'out_for_delivery'
  | 'delivered'
  | 'cancelled';

const transitions: Record<OrderState, OrderState[]> = {
  draft: ['awaiting_payment', 'cancelled'],
  awaiting_payment: ['paid', 'manual_review', 'cancelled'],
  paid: ['fulfilling', 'manual_review', 'cancelled'],
  manual_review: ['paid', 'cancelled'],
  fulfilling: ['out_for_delivery', 'cancelled'],
  out_for_delivery: ['delivered', 'cancelled'],
  delivered: [],
  cancelled: []
};

export function canTransitionOrderState(current: OrderState, next: OrderState): boolean {
  return transitions[current].includes(next);
}
