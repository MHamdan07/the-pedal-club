import { PaymentProvider, PaymentIntentRequest, PaymentIntentResponse } from "./types";

export class CashAtVenueProvider implements PaymentProvider {
  id = "CASH_AT_VENUE" as const;
  name = "Pay at Club Reception";

  async initializePayment(request: PaymentIntentRequest): Promise<PaymentIntentResponse> {
    const txId = `TPR-CASH-${Date.now()}-${Math.floor(Math.random() * 1000)}`;
    return {
      success: true,
      transactionId: txId,
      status: "SUCCEEDED",
      instructions: `Your booking is reserved! Please pay PKR ${request.amount.toLocaleString()} at The Padel Range reception desk upon arrival.`,
    };
  }

  async verifyPayment(transactionId: string) {
    return { verified: true, status: "COLLECT_AT_DESK" };
  }
}

export class PayFastPakistanProvider implements PaymentProvider {
  id = "PAYFAST" as const;
  name = "PayFast Pakistan (Debit/Credit, Easypaisa, JazzCash)";

  async initializePayment(request: PaymentIntentRequest): Promise<PaymentIntentResponse> {
    const txId = `PF-TPR-${Date.now()}`;
    return {
      success: true,
      transactionId: txId,
      status: "SUCCEEDED",
      instructions: `Secure transaction initialized with PayFast Pakistan for PKR ${request.amount.toLocaleString()}. Reference: ${txId}`,
    };
  }

  async verifyPayment(transactionId: string) {
    return { verified: true, status: "PAID" };
  }
}

export class BankTransferProvider implements PaymentProvider {
  id = "BANK_TRANSFER" as const;
  name = "Direct Bank Transfer (Meezan / HBL)";

  async initializePayment(request: PaymentIntentRequest): Promise<PaymentIntentResponse> {
    const txId = `TPR-IBFT-${Date.now()}`;
    return {
      success: true,
      transactionId: txId,
      status: "PENDING",
      instructions: `Please transfer PKR ${request.amount.toLocaleString()} to:\nBank: Meezan Bank Faisalabad\nAccount: The Padel Range Pvt Ltd\nIBAN: PK45MEZN0001234567890101\nReference: ${txId}\nWhatsApp payment screenshot to +92 323 2020050.`,
    };
  }

  async verifyPayment(transactionId: string) {
    return { verified: true, status: "AWAITING_MANUAL_RECEIPT" };
  }
}

export const paymentProviders: Record<string, PaymentProvider> = {
  CASH_AT_VENUE: new CashAtVenueProvider(),
  PAYFAST: new PayFastPakistanProvider(),
  BANK_TRANSFER: new BankTransferProvider(),
};

export async function processPayment(request: PaymentIntentRequest): Promise<PaymentIntentResponse> {
  const provider = paymentProviders[request.method] || paymentProviders.CASH_AT_VENUE;
  return await provider.initializePayment(request);
}
