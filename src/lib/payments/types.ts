export type PaymentMethodType = 'CARD' | 'PAYFAST' | 'EASYPAISA_JAZZCASH' | 'CASH_AT_VENUE' | 'BANK_TRANSFER';

export interface PaymentIntentRequest {
  amount: number; // In PKR
  currency: 'PKR' | 'USD';
  description: string;
  customerName: string;
  customerEmail: string;
  customerPhone: string;
  metadata?: Record<string, any>;
  method: PaymentMethodType;
}

export interface PaymentIntentResponse {
  success: boolean;
  transactionId: string;
  redirectUrl?: string;
  status: 'PENDING' | 'SUCCEEDED' | 'REQUIRES_ACTION' | 'FAILED';
  instructions?: string;
  error?: string;
}

export interface PaymentProvider {
  name: string;
  id: PaymentMethodType;
  initializePayment(request: PaymentIntentRequest): Promise<PaymentIntentResponse>;
  verifyPayment(transactionId: string): Promise<{ verified: boolean; status: string }>;
}
