import { useState } from "react";
import Card from "./ui/Card.jsx";
import Button from "./ui/Button.jsx";
import { WalletIcon } from "./icons/WalletIcon.jsx";
import { TagIcon } from "./icons/TagIcon.jsx";
import { ChevronDownIcon } from "./icons/ChevronDownIcon.jsx";
import { formatINR } from "../utils/format.js";
import { pricing } from "../theme/tokens.js";

const COUPONS = [
  { id: "WELCOME20", code: "WELCOME20", description: "20% off on your first month" },
  { id: "ANNUAL50", code: "ANNUAL50", description: "50% off on annual plans" },
];

export default function PaymentDetails() {
  const [selectedCoupon, setSelectedCoupon] = useState("WELCOME20");
  const [couponOpen, setCouponOpen] = useState(true);

  return (
    <Card>
      <div className="flex items-center justify-between border-b border-border-light pb-5">
        <div className="flex items-center gap-3">
          <span className="flex h-10 w-10 items-center justify-center rounded-input bg-input text-ink-secondary">
            <WalletIcon />
          </span>
          <div>
            <p className="text-sm font-semibold text-ink">Wallet Balance</p>
            <p className="text-sm text-ink-muted">{formatINR(pricing.walletBalance)} available</p>
          </div>
        </div>
        <button
          type="button"
          className="text-sm font-semibold text-primary hover:text-primary-hover focus:outline-none focus-visible:underline"
        >
          Apply
        </button>
      </div>

      <div className="mt-5">
        <button
          type="button"
          onClick={() => setCouponOpen((open) => !open)}
          className="flex w-full items-center justify-between rounded-input py-1 text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-primary/25"
          aria-expanded={couponOpen}
        >
          <div className="flex items-center gap-3">
            <span className="flex h-10 w-10 items-center justify-center rounded-input bg-input text-ink-secondary">
              <TagIcon />
            </span>
            <span className="text-sm font-semibold text-ink">Apply Coupon</span>
          </div>
          <ChevronDownIcon
            className={`text-ink-muted transition-transform ${couponOpen ? "rotate-180" : ""}`}
          />
        </button>

        {couponOpen && (
          <div className="mt-4 space-y-4">
            <div className="flex gap-2">
              <input
                type="text"
                placeholder="Enter coupon code"
                className="min-w-0 flex-1 rounded-input border border-border bg-input px-3.5 py-2.5 text-sm text-ink placeholder:text-ink-placeholder focus:border-primary focus:bg-surface focus:outline-none focus:ring-2 focus:ring-primary/20"
              />
              <Button variant="primary" size="md" className="shrink-0">
                Apply
              </Button>
            </div>
            <ul className="space-y-2" role="radiogroup" aria-label="Suggested coupons">
              {COUPONS.map((coupon) => (
                <li key={coupon.id}>
                  <label
                    className={`flex cursor-pointer items-start gap-3 rounded-input border p-3 transition-colors ${
                      selectedCoupon === coupon.id
                        ? "border-primary/30 bg-primary-light/50"
                        : "border-border-light bg-input/60 hover:bg-input"
                    }`}
                  >
                    <input
                      type="radio"
                      name="coupon"
                      value={coupon.id}
                      checked={selectedCoupon === coupon.id}
                      onChange={() => setSelectedCoupon(coupon.id)}
                      className="mt-0.5 h-4 w-4 border-border text-primary focus:ring-primary"
                    />
                    <span>
                      <span className="block text-sm font-semibold text-ink">{coupon.code}</span>
                      <span className="block text-sm text-ink-muted">{coupon.description}</span>
                    </span>
                  </label>
                </li>
              ))}
            </ul>
          </div>
        )}
      </div>

      <dl className="mt-6 space-y-3 border-t border-border-light pt-6 text-sm">
        <div className="flex justify-between">
          <dt className="text-ink-muted">Subtotal</dt>
          <dd className="font-medium text-ink">{formatINR(pricing.subtotal)}</dd>
        </div>
        <div className="flex justify-between">
          <dt className="text-ink-muted">Tax (18% GST)</dt>
          <dd className="font-medium text-ink">{formatINR(pricing.tax)}</dd>
        </div>
        <div className="border-t border-border pt-4">
          <div className="flex items-end justify-between gap-4">
            <dt className="text-base font-bold text-ink">Total due today</dt>
            <dd className="text-total-price font-bold text-primary">{formatINR(pricing.total)}</dd>
          </div>
        </div>
      </dl>

      <Button variant="primary" size="full" className="mt-6">
        Proceed to Payment
      </Button>
    </Card>
  );
}
