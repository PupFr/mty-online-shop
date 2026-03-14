export type CreateOrderInput = {
  cartId: string;
  customerId?: string;
};

export type CreateOrderResult = {
  orderId: string;
  confirmationCode: string;
  status: 'awaiting_payment';
};

export class CreateOrderUseCase {
  async execute(input: CreateOrderInput): Promise<CreateOrderResult> {
    void input;
    return {
      orderId: 'todo-order-id',
      confirmationCode: 'TODO1234',
      status: 'awaiting_payment'
    };
  }
}
