
import { useState } from "react";
import {
  Check,
  X,
  MessageCircle,
  Wallet,
  ArrowLeft,
  ShieldCheck,
  Zap,
} from "lucide-react";
import { Reveal } from "./Reveal";
import { SectionHeading } from "./SectionHeading";
import gcashQR from "@/assets/IMG_20261224_214148.png";

const pricingPlans = [
  {
    name: "BASIC",
    price: "₱199",
    amount: "199",
    description: "Affordable gaming access for everyone.",
    perks: ["UNLI ADD GAMES"],
    featured: false,
  },
  {
    name: "PREMIUM",
    price: "₱499",
    amount: "499",
    description: "Get more features with our premium plan.",
    perks: ["UNLI ADD GAMES", "DENUVO ACTIVATION"],
    featured: true,
  },
];

const tiktokLink = "https://www.tiktok.com/@tsushima.0";

export function Pricing() {
  const [selectedPlan, setSelectedPlan] = useState<
    (typeof pricingPlans)[number] | null
  >(null);
  const [paymentView, setPaymentView] = useState(false);

  function closeCheckout() {
    setSelectedPlan(null);
    setPaymentView(false);
  }

  const electricButtonStyle = {
    background: "linear-gradient(135deg, #06b6d4 0%, #2563eb 100%)",
    border: "2px solid #22d3ee",
    color: "#ffffff",
    minHeight: "56px",
    opacity: 1,
    position: "relative" as const,
    zIndex: 5,
    boxShadow:
      "0 0 12px rgba(34,211,238,0.45), 0 0 28px rgba(37,99,235,0.3)",
    cursor: "pointer",
  };

  return (
    <section id="pricing" className="scroll-mt-16 py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="BUDGET PLAY PLANS"
          title="Choose Your Gaming Plan"
        />

        <p className="mx-auto mt-4 max-w-xl text-center text-sm text-muted-foreground sm:text-base">
          Choose the plan that fits your gaming needs. Simple pricing, no
          complicated checkout.
        </p>

        <Reveal className="mx-auto mt-14 grid max-w-4xl gap-7 lg:grid-cols-2 lg:items-stretch">
          {pricingPlans.map((plan) => (
            <div
              key={plan.name}
              className={`pricing-electric-card relative rounded-2xl p-px ${
                plan.featured
                  ? "pricing-featured lg:-my-4"
                  : "pricing-basic"
              }`}
            >
              <article className="relative flex h-full flex-col overflow-hidden rounded-[15px] border border-white/5 bg-[#090d18] p-6 sm:p-8">
                <div className="pointer-events-none absolute -right-16 -top-16 size-48 rounded-full bg-cyan-400/10 blur-3xl" />

                {plan.featured && (
                  <div className="absolute right-0 top-0 rounded-bl-xl bg-cyan-400 px-4 py-2 text-[10px] font-black tracking-[0.18em] text-[#06101c]">
                    MOST POPULAR
                  </div>
                )}

                <div className="relative flex items-center gap-3">
                  <div className="flex size-11 items-center justify-center rounded-xl border border-cyan-400/20 bg-cyan-400/10">
                    <Zap className="size-5 text-cyan-300" />
                  </div>
                  <div>
                    <h3 className="pricing-neon-text font-display text-2xl font-black tracking-wider">
                      {plan.name}
                    </h3>
                    <p className="text-xs text-slate-500">
                      BUDGET PLAY MEMBERSHIP
                    </p>
                  </div>
                </div>

                <p className="relative mt-6 text-sm text-slate-400">
                  {plan.description}
                </p>

                <div className="relative mt-8">
                  <p className="pricing-price-glow font-display text-5xl font-black leading-tight sm:text-6xl">
                    {plan.price}
                  </p>
                  <p className="mt-2 text-xs font-bold tracking-[0.25em] text-cyan-300/80">
                    ONE-TIME PAYMENT
                  </p>
                </div>

                <div className="my-8 h-px bg-gradient-to-r from-transparent via-cyan-400/30 to-transparent" />

                <ul className="relative flex-1 space-y-5">
                  {plan.perks.map((perk) => (
                    <li key={perk} className="flex items-center gap-3">
                      <span className="flex size-7 shrink-0 items-center justify-center rounded-full border border-cyan-400/30 bg-cyan-400/10">
                        <Check className="size-4 text-cyan-300" />
                      </span>
                      <span className="text-sm font-bold tracking-wide text-slate-200">
                        {perk}
                      </span>
                    </li>
                  ))}
                </ul>

                <button
                  type="button"
                  onClick={() => {
                    setPaymentView(false);
                    setSelectedPlan(plan);
                  }}
                  className="electric-buy-button mt-10 flex w-full items-center justify-center gap-2 rounded-xl px-5 py-4 font-display text-sm font-black tracking-widest"
                  style={electricButtonStyle}
                >
                  BUY NOW
                  <Zap className="size-4" />
                </button>
              </article>
            </div>
          ))}
        </Reveal>
      </div>

      {selectedPlan && (
        <div
          className="checkout-overlay fixed inset-0 z-[100] flex items-center justify-center overflow-y-auto bg-black/85 p-4 backdrop-blur-md"
          onMouseDown={(event) => {
            if (event.target === event.currentTarget) closeCheckout();
          }}
        >
          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby="checkout-title"
            className="checkout-panel relative my-auto w-full max-w-md overflow-hidden rounded-2xl border border-cyan-400/30 bg-[#090e1b] p-6 shadow-[0_0_50px_rgba(34,211,238,0.13)] sm:p-8"
            onMouseDown={(event) => event.stopPropagation()}
          >
            <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-cyan-300 to-transparent" />

            <button
              type="button"
              onClick={closeCheckout}
              aria-label="Close checkout"
              className="absolute right-4 top-4 z-10 rounded-lg border border-white/10 bg-white/5 p-2 text-slate-400 transition hover:border-cyan-400/40 hover:text-cyan-300"
            >
              <X className="size-5" />
            </button>

            {!paymentView ? (
              <>
                <div className="flex items-center gap-3">
                  <div className="flex size-11 items-center justify-center rounded-xl border border-cyan-400/30 bg-cyan-400/10">
                    <Wallet className="size-5 text-cyan-300" />
                  </div>
                  <div>
                    <p className="text-[10px] font-bold tracking-[0.25em] text-cyan-300">
                      BUDGET PLAY CHECKOUT
                    </p>
                    <h2
                      id="checkout-title"
                      className="pr-8 text-xl font-black text-white sm:text-2xl"
                    >
                      Complete Your Order
                    </h2>
                  </div>
                </div>

                <div className="mt-7 rounded-xl border border-cyan-400/20 bg-gradient-to-br from-cyan-400/10 to-transparent p-5">
                  <p className="text-xs font-bold tracking-widest text-slate-400">
                    SELECTED PLAN
                  </p>
                  <p className="mt-2 font-display text-xl font-black tracking-wider text-white">
                    {selectedPlan.name}
                  </p>
                  <p className="pricing-price-glow mt-1 text-4xl font-black">
                    {selectedPlan.price}
                  </p>
                  <div className="mt-4 flex items-center gap-2 text-xs text-cyan-300">
                    <ShieldCheck className="size-4" />
                    <span>Selected plan confirmed</span>
                  </div>
                </div>

                <p className="mt-6 text-sm leading-relaxed text-slate-400">
                  Choose how you want to complete your order.
                </p>

                <a
                  href={tiktokLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="checkout-option mt-4 flex w-full items-center justify-center gap-3 rounded-xl border border-white/10 bg-white/5 p-4 font-bold text-white transition"
                >
                  <MessageCircle className="size-5 text-cyan-300" />
                  Message Us on TikTok
                </a>

                <button
                  type="button"
                  onClick={() => setPaymentView(true)}
                  className="electric-buy-button mt-3 flex w-full items-center justify-center gap-3 rounded-xl p-4 font-bold"
                  style={electricButtonStyle}
                >
                  <Wallet className="size-5" />
                  Direct Payment
                  <Zap className="size-4" />
                </button>

                <p className="mt-5 text-center text-[11px] leading-relaxed text-slate-500">
                  Please make sure to select the correct plan before
                  proceeding with payment.
                </p>
              </>
            ) : (
              <>
                <button
                  type="button"
                  onClick={() => setPaymentView(false)}
                  className="mb-5 flex items-center gap-2 text-sm font-semibold text-slate-400 transition hover:text-cyan-300"
                >
                  <ArrowLeft className="size-4" />
                  Back to Checkout
                </button>

                <div className="flex items-center gap-3">
                  <div className="flex size-11 items-center justify-center rounded-xl border border-cyan-400/30 bg-cyan-400/10">
                    <Wallet className="size-5 text-cyan-300" />
                  </div>
                  <div>
                    <p className="text-[10px] font-bold tracking-[0.25em] text-cyan-300">
                      SECURE PAYMENT
                    </p>
                    <h2
                      id="checkout-title"
                      className="text-2xl font-black text-white"
                    >
                      GCash Payment
                    </h2>
                  </div>
                </div>

                <div className="mt-6 rounded-xl border border-cyan-400/20 bg-cyan-400/5 p-5 text-center">
                  <p className="text-xs font-bold tracking-[0.2em] text-slate-400">
                    EXACT AMOUNT TO PAY
                  </p>
                  <p className="pricing-price-glow mt-2 text-4xl font-black">
                    ₱{selectedPlan.amount}
                  </p>
                  <p className="mt-2 text-xs font-bold tracking-widest text-cyan-300">
                    {selectedPlan.name} PLAN
                  </p>
                </div>

                <div className="mt-5 overflow-hidden rounded-xl bg-white p-3">
                  <img
                    src={gcashQR}
                    alt="BUDGET PLAY GCash payment QR code"
                    className="mx-auto w-full max-w-[280px] object-contain"
                  />
                </div>

                <p className="mt-4 text-center text-xs leading-relaxed text-slate-400">
                  Scan the QR code using GCash and pay the exact amount shown
                  above.
                </p>

                <div className="mt-5 rounded-xl border border-cyan-400/20 bg-cyan-400/5 p-4">
                  <div className="flex items-center gap-2 text-sm font-bold text-white">
                    <ShieldCheck className="size-4 text-cyan-300" />
                    AFTER PAYMENT
                  </div>
                  <p className="mt-2 text-xs leading-relaxed text-slate-400">
                    Send your payment screenshot through our TikTok profile.
                    Your payment will be manually verified before your Discord
                    invitation is provided.
                  </p>
                </div>

                <a
                  href={tiktokLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="electric-buy-button mt-5 flex w-full items-center justify-center gap-2 rounded-xl p-4 font-bold"
                  style={electricButtonStyle}
                >
                  <MessageCircle className="size-5" />
                  Submit Payment Proof
                </a>
              </>
            )}
          </div>
        </div>
      )}
    </section>
  );
}
