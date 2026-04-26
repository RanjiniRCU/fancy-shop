/** Indian storefront — amounts match `product.price` in JSON (INR). */
export const SHOP_REGION = "India";

/** Free standard shipping when cart subtotal (INR) is at or above this. */
export const FREE_SHIPPING_THRESHOLD_INR = 8499;

/** Flat shipping (INR) when subtotal is below the free threshold. */
export const SHIPPING_FLAT_INR = 99;

/** GST shown at checkout / cart (composite estimate for demo). */
export const GST_RATE = 0.18;

/** Shown on hero, PDP, cart summary — all sales final. */
export const POLICY_NO_RETURNS_SHORT = "No returns — all sales are final.";

/** Shown on hero, PDP, checkout, footer — COD not offered. */
export const POLICY_COD_SHORT = "Cash on delivery (COD) is not available.";

/** Trust card / footer — expanded no-returns copy. */
export const POLICY_NO_RETURNS_LONG =
  "We do not accept returns, exchanges, or refunds once an order is confirmed or delivered.";

/** Trust card — online payments only. */
export const POLICY_COD_LONG =
  "Pay safely online with UPI, cards, or wallets. We do not offer cash on delivery (COD).";
