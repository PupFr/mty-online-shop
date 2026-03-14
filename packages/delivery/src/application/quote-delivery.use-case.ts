export type QuoteDeliveryInput = {
  postalCode: string;
  city: string;
};

export type QuoteDeliveryResult = {
  eligible: boolean;
  feeMinor: number;
  windowOptions: string[];
};

export class QuoteDeliveryUseCase {
  async execute(input: QuoteDeliveryInput): Promise<QuoteDeliveryResult> {
    void input;
    return {
      eligible: false,
      feeMinor: 0,
      windowOptions: []
    };
  }
}
