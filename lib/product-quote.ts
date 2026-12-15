export const PRODUCT_QUOTE_EVENT = 'yuna:product-quote';

export interface ProductQuoteRequest {
  productName: string;
  model?: string;
}

export function requestProductQuote(detail: ProductQuoteRequest) {
  window.dispatchEvent(
    new CustomEvent<ProductQuoteRequest>(PRODUCT_QUOTE_EVENT, { detail }),
  );
}
