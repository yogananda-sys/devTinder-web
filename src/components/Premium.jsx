import axios from "axios";
import { useEffect, useState } from "react";
import { BASE_URL } from "../utils/constants";

const membershipPlans = [
  {
    id: "basic",
    name: "Gold Basic",
    price: 999,
    description: "A great start to your developer journey.",
    icon: "🥇",
    features: ["Basic member benefits", "Standard support", "Member discounts"],
  },
  {
    id: "premium",
    name: "Gold Premium",
    price: 1999,
    description: "More opportunities. More connections.",
    icon: "👑",
    popular: true,
    features: [
      "All Basic benefits",
      "Priority support",
      "Exclusive offers",
      "Extra rewards",
    ],
  },
  {
    id: "elite",
    name: "Gold Elite",
    price: 3999,
    description: "The ultimate premium experience.",
    icon: "💎",
    vip: true,
    features: [
      "All Premium benefits",
      "VIP privileges",
      "Dedicated support",
      "Maximum rewards",
    ],
  },
];

const Premium = () => {
  const [selectedPlan, setSelectedPlan] = useState("premium");
  const [loading, setLoading] = useState(false);
  const [isUserPremium, setIsUserPremium] = useState(false);

  useEffect(() => {
    verifyPremiumUser();
  }, []);

  const verifyPremiumUser = async () => {
    const res = await axios.get(BASE_URL + "/premium/verify", {
      withCredentials: true,
    });

    if (res.data.isPremium) {
      setIsUserPremium(true);
    }
  };

  const selected = membershipPlans.find((plan) => plan.id === selectedPlan);

  const handleBuyClick = async (type, price) => {
    try {
      setLoading(true);

      const order = await axios.post(
        BASE_URL + "/payment/create",
        {
          membershipType: type,
          amount: price,
        },
        { withCredentials: true },
      );

      const { amount, keyId, currency, notes, orderId } = order.data;

      const options = {
        key: keyId,
        amount,
        currency,
        name: "Dev Tinder",
        description: `${selected.name} Membership`,
        order_id: orderId,
        prefill: {
          name: `${notes.firstName} ${notes.lastName}`,
          email: notes.emailId,
          contact: "9999999999",
        },
        theme: {
          color: "#D9A441",
        },
        handler: verifyPremiumUser,
        modal: {
          ondismiss: () => setLoading(false),
        },
      };

      const rzp = new window.Razorpay(options);

      rzp.on("payment.failed", () => {
        setLoading(false);
      });

      rzp.open();
    } catch (error) {
      console.error("Payment Error:", error);
      alert("Unable to initiate payment. Please try again.");
      setLoading(false);
    }
  };

  return isUserPremium ? (
    <div className="flex justify-center my-10">
      You're already a premium user
    </div>
  ) : (
    <div className="min-h-screen relative overflow-hidden bg-base-200 px-4 py-12 sm:px-6 lg:px-8">
      {/* Background Decorations */}
      <div className="absolute top-0 left-0 w-72 h-72 bg-amber-500/10 rounded-full blur-[100px] pointer-events-none" />
      <div className="absolute bottom-0 right-0 w-80 h-80 bg-yellow-500/10 rounded-full blur-[120px] pointer-events-none" />

      <div className="relative max-w-6xl mx-auto">
        {/* Header */}
        <div className="text-center mb-12">
          <div className="inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-gradient-to-br from-yellow-300 via-amber-500 to-yellow-700 shadow-lg shadow-amber-500/20 mb-5">
            <span className="text-4xl">👑</span>
          </div>

          <div className="flex justify-center mb-3">
            <span className="badge badge-outline border-amber-500 text-amber-600 font-semibold px-4 py-3">
              PREMIUM MEMBERSHIP
            </span>
          </div>

          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight">
            Unlock Your{" "}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-yellow-500 via-amber-500 to-yellow-700">
              Gold Experience
            </span>
          </h1>

          <p className="text-base-content/60 mt-4 max-w-xl mx-auto text-sm sm:text-base leading-relaxed">
            Upgrade your developer journey with exclusive benefits, premium
            features and extraordinary opportunities.
          </p>
        </div>

        {/* Membership Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6 items-stretch">
          {membershipPlans.map((plan) => {
            const isSelected = selectedPlan === plan.id;

            return (
              <div
                key={plan.id}
                onClick={() => setSelectedPlan(plan.id)}
                className={`
                  relative flex flex-col rounded-3xl
                  border-2 cursor-pointer
                  transition-all duration-300
                  hover:-translate-y-2
                  hover:shadow-2xl
                  ${
                    isSelected
                      ? "border-amber-500 bg-base-100 shadow-xl shadow-amber-500/10"
                      : "border-base-300 bg-base-100/80 hover:border-amber-400/60"
                  }
                `}
              >
                {/* Popular / VIP Badge */}
                {plan.popular && (
                  <div className="absolute -top-3 left-1/2 -translate-x-1/2 z-10">
                    <span className="bg-gradient-to-r from-amber-500 to-yellow-400 text-black text-xs font-extrabold tracking-wider px-5 py-2 rounded-full shadow-lg whitespace-nowrap">
                      ⭐ MOST POPULAR
                    </span>
                  </div>
                )}

                {plan.vip && (
                  <div className="absolute -top-3 left-1/2 -translate-x-1/2 z-10">
                    <span className="bg-gradient-to-r from-yellow-300 to-amber-500 text-black text-xs font-extrabold tracking-wider px-5 py-2 rounded-full shadow-lg whitespace-nowrap">
                      ✨ VIP MEMBERSHIP
                    </span>
                  </div>
                )}

                <div className="p-6 sm:p-7 flex flex-col flex-1">
                  {/* Plan Header */}
                  <div className="flex justify-between items-start gap-3">
                    <div>
                      <h2 className="text-xl sm:text-2xl font-bold">
                        {plan.name}
                      </h2>

                      <p className="text-sm text-base-content/60 mt-2 leading-relaxed">
                        {plan.description}
                      </p>
                    </div>

                    <div className="text-4xl sm:text-5xl bg-amber-500/10 rounded-2xl p-3 shrink-0">
                      {plan.icon}
                    </div>
                  </div>

                  <div className="divider my-5 opacity-50" />

                  {/* Pricing */}
                  <div className="mb-5">
                    <div className="flex items-baseline gap-2 flex-wrap">
                      <span className="text-4xl sm:text-5xl font-extrabold text-amber-500 tracking-tight">
                        ₹{plan.price.toLocaleString("en-IN")}
                      </span>

                      <span className="text-sm text-base-content/50">
                        / year
                      </span>
                    </div>

                    <p className="text-xs text-base-content/50 mt-2">
                      Billed annually · Cancel anytime
                    </p>
                  </div>

                  <div className="divider my-3 opacity-50" />

                  {/* Features */}
                  <div className="flex-1">
                    <h3 className="font-bold text-sm mb-5">What's included</h3>

                    <div className="space-y-4">
                      {plan.features.map((feature, index) => (
                        <div key={index} className="flex items-start gap-3">
                          <div className="w-5 h-5 rounded-full bg-amber-500/15 text-amber-600 flex items-center justify-center shrink-0 mt-0.5">
                            <span className="text-xs font-bold">✓</span>
                          </div>

                          <span className="text-sm text-base-content/80">
                            {feature}
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Select Button */}
                  <div className="mt-8">
                    <div
                      className={`
                        w-full rounded-xl py-3.5 px-4
                        text-center font-bold text-sm
                        transition-all duration-300
                        ${
                          isSelected
                            ? "bg-gradient-to-r from-amber-500 to-yellow-400 text-black shadow-lg shadow-amber-500/20"
                            : "bg-base-200 text-base-content hover:bg-amber-500/10"
                        }
                      `}
                    >
                      {isSelected ? (
                        <span className="flex items-center justify-center gap-2">
                          <span>✓</span>
                          Selected Plan
                        </span>
                      ) : (
                        "Choose This Plan →"
                      )}
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Payment Summary */}
        <div className="mt-10">
          <div className="relative overflow-hidden rounded-3xl border border-amber-500/30 bg-neutral text-neutral-content shadow-2xl">
            {/* Decorative Background */}
            <div className="absolute -right-16 -top-20 w-64 h-64 rounded-full bg-amber-500/10 blur-3xl" />

            <div className="relative p-6 sm:p-8 lg:p-10">
              <div className="grid grid-cols-1 lg:grid-cols-[1fr_auto] gap-8 items-center">
                {/* Selected Plan Details */}
                <div>
                  <div className="flex items-center gap-2 mb-4">
                    <span className="text-amber-400">✦</span>

                    <span className="text-xs font-bold tracking-[0.2em] text-amber-400 uppercase">
                      Your Selection
                    </span>
                  </div>

                  <div className="flex items-center gap-4">
                    <div className="w-14 h-14 rounded-2xl bg-amber-500/15 flex items-center justify-center text-3xl shrink-0">
                      {selected.icon}
                    </div>

                    <div>
                      <h3 className="text-2xl sm:text-3xl font-extrabold text-amber-400">
                        {selected.name}
                      </h3>

                      <p className="text-sm text-neutral-content/60 mt-1">
                        {selected.description}
                      </p>
                    </div>
                  </div>

                  <div className="flex flex-wrap gap-2 mt-5">
                    <span className="badge badge-outline border-amber-500/40 text-amber-300 py-3">
                      ✓ Premium Benefits
                    </span>

                    <span className="badge badge-outline border-amber-500/40 text-amber-300 py-3">
                      ✓ Annual Membership
                    </span>
                  </div>
                </div>

                {/* Price */}
                <div className="lg:text-right">
                  <p className="text-xs text-neutral-content/50 uppercase tracking-widest font-semibold">
                    Total Amount
                  </p>

                  <p className="text-4xl sm:text-5xl font-extrabold text-amber-400 mt-2">
                    ₹{selected.price.toLocaleString("en-IN")}
                  </p>

                  <p className="text-xs text-neutral-content/50 mt-2">
                    Per year
                  </p>
                </div>
              </div>

              <div className="border-t border-white/10 my-7" />

              {/* Payment Button */}
              <div className="flex flex-col sm:flex-row gap-4 items-center justify-between">
                <div className="text-center sm:text-left">
                  <p className="text-sm font-semibold">Ready to upgrade?</p>

                  <p className="text-xs text-neutral-content/50 mt-1">
                    Complete your payment to unlock your membership.
                  </p>
                </div>

                <button
                  onClick={() => handleBuyClick(selected.name, selected.price)}
                  disabled={loading}
                  className="
                    btn border-none
                    w-full sm:w-auto
                    min-w-52
                    h-14
                    px-8
                    text-base
                    font-extrabold
                    text-black
                    bg-gradient-to-r from-amber-500 to-yellow-400
                    hover:from-yellow-400 hover:to-amber-500
                    shadow-lg shadow-amber-500/20
                    hover:shadow-amber-500/40
                    transition-all
                  "
                >
                  {loading ? (
                    <>
                      <span className="loading loading-spinner loading-sm" />
                      Processing...
                    </>
                  ) : (
                    <>
                      Continue to Payment
                      <span className="text-lg">→</span>
                    </>
                  )}
                </button>
              </div>
            </div>
          </div>

          {/* Footer */}
          <div className="flex flex-wrap justify-center gap-x-6 gap-y-3 mt-6 text-xs text-base-content/50">
            <span>🔒 Secure Payment</span>
            <span>✦ Exclusive Membership</span>
            <span>✓ Premium Experience</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Premium;
