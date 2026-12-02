declare module "paynow" {
  export interface PaynowResponse {
    success: boolean;
    error?: string;
    pollUrl?: string;
    instructions?: string;
    status?: string;
  }

  export class Payment {
    add(title: string, amount: number, quantity?: number): Payment;
  }

  export class Paynow {
    constructor(integrationId: string, integrationKey: string);
    resultUrl: string;
    returnUrl: string;
    createPayment(reference: string, authEmail: string): Payment;
    sendMobile(payment: Payment, phone: string, method: "ecocash"): Promise<PaynowResponse>;
    pollTransaction(url: string): Promise<PaynowResponse>;
  }
}
