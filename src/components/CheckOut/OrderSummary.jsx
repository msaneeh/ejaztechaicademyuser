import { useState } from "react";
import { ShieldCheck, Lock, Tag, X, CheckCircle2, Loader2 } from "lucide-react";

const OrderSummary = ({ selectedIds, cartItems, selectedTotal }) => {
  const [promoInput, setPromoInput] = useState("");
  const [appliedPromo, setAppliedPromo] = useState(null); // { code, percentOff }
  const [promoError, setPromoError] = useState("");
  const [isApplying, setIsApplying] = useState(false);

  // Replace with your real validation (API call or local list)
  const validatePromoCode = async (code) => {
    await new Promise((r) => setTimeout(r, 600));

    const PROMOS = {
      "123QWER": 10,
      SAVE10: 10,
      LEARN20: 20,
    };

    const normalized = code.trim().toUpperCase();
    if (PROMOS[normalized]) {
      return { code: normalized, percentOff: PROMOS[normalized] };
    }
    return null;
  };

  const handleApplyPromo = async () => {
    const code = promoInput.trim();
    if (!code) return;

    setPromoError("");
    setIsApplying(true);

    try {
      const promo = await validatePromoCode(code);
      if (promo) {
        setAppliedPromo(promo);
        setPromoInput("");
      } else {
        setPromoError("Invalid or expired promo code.");
      }
    } catch {
      setPromoError("Couldn't validate code. Please try again.");
    } finally {
      setIsApplying(false);
    }
  };

  const handleRemovePromo = () => {
    setAppliedPromo(null);
    setPromoError("");
    setPromoInput("");
  };

  const discountAmount = appliedPromo
    ? Math.round((selectedTotal * appliedPromo.percentOff) / 100)
    : 0;
  const finalTotal = Math.max(selectedTotal - discountAmount, 0);

  return (
    <div className="sticky top-24 rounded-2xl border border-ink-line bg-surface p-6 shadow-sm">
      <h2 className="text-lg font-semibold text-ink">Order Summary</h2>

      <div className="mt-6 space-y-4 border-b border-ink-line pb-6 text-sm">
        {selectedIds.length === 0 ? (
          <p className="text-ink-faint italic">No courses selected</p>
        ) : (
          cartItems
            .filter((item) => selectedIds.includes(item.id))
            .map((item) => (
              <div
                key={item.id}
                className="flex justify-between gap-4 text-ink-soft"
              >
                <span className="line-clamp-1">{item.title}</span>
                <span className="shrink-0 font-medium text-ink">
                  ₦{item.price.toLocaleString()}
                </span>
              </div>
            ))
        )}
      </div>

      {/* Promo Code */}
      <div className="border-b border-ink-line py-6">
        {appliedPromo ? (
          <div className="flex items-center justify-between rounded-xl border border-green-200 bg-green-50 px-3 py-2.5">
            <div className="flex items-center gap-2 text-sm">
              <CheckCircle2 className="h-4 w-4 text-green-600" />
              <span className="font-medium text-green-700">
                {appliedPromo.code}
              </span>
              <span className="text-green-600">
                ({appliedPromo.percentOff}% off)
              </span>
            </div>
            <button
              type="button"
              onClick={handleRemovePromo}
              aria-label="Remove promo code"
              className="rounded-full p-1 text-green-700 transition hover:bg-green-100"
            >
              <X className="h-4 w-4" />
            </button>
          </div>
        ) : (
          <>
            <label
              htmlFor="promo-code"
              className="mb-2 block text-xs font-medium text-ink-soft"
            >
              Promo Code
            </label>
            <div className="flex gap-2">
              <div className="relative flex-1">
                <Tag className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-ink-faint" />
                <input
                  id="promo-code"
                  type="text"
                  value={promoInput}
                  onChange={(e) => {
                    setPromoInput(e.target.value);
                    if (promoError) setPromoError("");
                  }}
                  onKeyDown={(e) => {
                    if (e.key === "Enter") {
                      e.preventDefault();
                      handleApplyPromo();
                    }
                  }}
                  placeholder="Enter code"
                  disabled={isApplying}
                  className="w-full rounded-xl border border-ink-line bg-canvas py-2.5 pl-9 pr-3 text-sm text-ink placeholder:text-ink-faint focus:outline-none focus:ring-2 focus:ring-ink/20 disabled:opacity-60"
                />
              </div>
              <button
                type="button"
                onClick={handleApplyPromo}
                disabled={!promoInput.trim() || isApplying}
                className="flex shrink-0 items-center justify-center rounded-xl border border-ink-line px-4 text-sm font-semibold text-ink transition hover:bg-ink hover:text-canvas disabled:cursor-not-allowed disabled:opacity-50"
              >
                {isApplying ? (
                  <Loader2 className="h-4 w-4 animate-spin" />
                ) : (
                  "Apply"
                )}
              </button>
            </div>
            {promoError && (
              <p className="mt-2 text-xs text-red-600">{promoError}</p>
            )}
          </>
        )}
      </div>

      {/* Totals */}
      <div className="space-y-2 py-6 text-sm">
        <div className="flex items-center justify-between text-ink-soft">
          <span>Subtotal</span>
          <span className="font-medium text-ink">
            ₦{selectedTotal.toLocaleString()}
          </span>
        </div>

        {appliedPromo && (
          <div className="flex items-center justify-between text-green-600">
            <span>Discount ({appliedPromo.percentOff}%)</span>
            <span className="font-medium">
              −₦{discountAmount.toLocaleString()}
            </span>
          </div>
        )}

        <div className="flex items-center justify-between pt-2">
          <span className="text-base font-semibold text-ink">Total due</span>
          <span className="text-2xl font-bold text-ink">
            ₦{finalTotal.toLocaleString()}
          </span>
        </div>
      </div>

      <button
        type="submit"
        disabled={selectedIds.length === 0}
        className="flex w-full items-center justify-center gap-2 rounded-xl bg-ink px-6 py-3.5 text-sm font-semibold text-canvas transition hover:opacity-90 disabled:cursor-not-allowed disabled:opacity-50"
      >
        <Lock className="h-4 w-4" />
        Pay ₦{finalTotal.toLocaleString()}
      </button>

      <div className="mt-4 flex items-center justify-center gap-2 text-xs text-ink-faint">
        <ShieldCheck className="h-4 w-4" />
        100% Secure Payment
      </div>
    </div>
  );
};

export default OrderSummary;