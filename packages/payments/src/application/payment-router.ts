import type { PaymentGateway } from '../domain/payment-gateway';

export class PaymentRouter {
  constructor(private readonly gateways: PaymentGateway[]) {}

  selectPrimaryGateway(): PaymentGateway {
    const mercado = this.gateways.find((gateway) => gateway.provider === 'mercado-pago');
    if (!mercado) {
      throw new Error('Mercado Pago gateway is required as primary for this project');
    }
    return mercado;
  }
}
