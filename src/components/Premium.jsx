import axios from "axios";
import { useState } from "react";
import { BASE_URL } from "../utils/constants";

const membershipPlans = [
  {
    id: "basic",
    name: "Gold Basic",
    price: 999,
    period: "year",
    description: "Essential membership",
    icon: "🥇",
    features: ["Basic member benefits", "Standard support", "Member discounts"],
  },
  {
    id: "premium",
    name: "Gold Premium",
    price: 1999,
    period: "year",
    description: "Most popular choice",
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
    period: "year",
    description: "Ultimate premium experience",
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

  const selected = membershipPlans.find((plan) => plan.id === selectedPlan);

  // const handleContinue = () => {
  //   console.log("Selected Membership:", selected);

  //   // Navigate to checkout or payment page
  //   // Example: navigate("/checkout", {
  //   //   state: { membership: selected }
  //   // });
  // };

  const handleBuyClick = async (type, price) => {
    console.log("Selected Membership:", selected.name);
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
      description: "Connect to other developers",
      order_id: orderId,
      prefill: {
        name: notes.firstName + " " + notes.lastName,
        email: notes.emailId,
        contact: "9999999999",
      },
      theme: {
        color: "#F37254",
      },
    };

    const rzp = new window.Razorpay(options);
    rzp.open();
  };

  return (
    <div className="min-h-screen bg-base-200 flex items-center justify-center p-4">
      <div className="w-full max-w-5xl">
        {/* Header */}
        <div className="text-center mb-8">
          <div className="text-5xl mb-3">👑</div>

          <h1 className="text-3xl md:text-4xl font-bold">
            Choose Your <span className="text-amber-500">Gold Membership</span>
          </h1>

          <p className="text-base-content/60 mt-3">
            Select a membership plan that suits your needs.
          </p>
        </div>

        {/* Membership Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {membershipPlans.map((plan) => {
            const isSelected = selectedPlan === plan.id;

            return (
              <div
                key={plan.id}
                onClick={() => setSelectedPlan(plan.id)}
                className={`
                  relative card bg-base-100
                  border-2 rounded-2xl cursor-pointer
                  transition-all duration-300
                  hover:-translate-y-1 hover:shadow-xl
                  ${
                    isSelected
                      ? "border-amber-500 shadow-xl"
                      : "border-base-300"
                  }
                `}
              >
                {/* Badge */}
                {plan.popular && (
                  <div className="absolute -top-3 left-1/2 -translate-x-1/2">
                    <span className="badge badge-success px-4 py-3">
                      MOST POPULAR
                    </span>
                  </div>
                )}

                {plan.vip && (
                  <div className="absolute -top-3 left-1/2 -translate-x-1/2">
                    <span className="badge badge-warning px-4 py-3">
                      VIP MEMBERSHIP
                    </span>
                  </div>
                )}

                <div className="card-body p-6">
                  {/* Icon and Name */}
                  <div className="flex items-center justify-between">
                    <div>
                      <h2 className="text-xl font-bold">{plan.name}</h2>

                      <p className="text-sm text-base-content/60 mt-1">
                        {plan.description}
                      </p>
                    </div>

                    <span className="text-4xl">{plan.icon}</span>
                  </div>

                  <div className="divider my-1"></div>

                  {/* Price */}
                  <div>
                    <div className="flex items-baseline gap-1">
                      <span className="text-3xl font-bold text-amber-600">
                        ₹{plan.price.toLocaleString("en-IN")}
                      </span>

                      <span className="text-sm text-base-content/60">
                        / {plan.period}
                      </span>
                    </div>

                    <p className="text-xs text-base-content/50 mt-1">
                      Billed annually
                    </p>
                  </div>

                  <div className="divider my-1"></div>

                  {/* Features */}
                  <div className="space-y-3 flex-1">
                    <p className="font-semibold text-sm">Membership Benefits</p>

                    {plan.features.map((feature, index) => (
                      <div key={index} className="flex items-start gap-2">
                        <span className="text-amber-500 font-bold">✓</span>

                        <span className="text-sm">{feature}</span>
                      </div>
                    ))}
                  </div>

                  {/* Selection */}
                  <div className="mt-5">
                    <div
                      className={`
                        flex items-center justify-center gap-2
                        rounded-lg py-3 font-semibold
                        transition-all
                        ${
                          isSelected
                            ? "bg-amber-500 text-black"
                            : "bg-base-200 text-base-content"
                        }
                      `}
                    >
                      {isSelected ? (
                        <>
                          <span>✓</span>
                          Selected
                        </>
                      ) : (
                        "Select Plan"
                      )}
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Selected Membership Summary */}
        <div className="mt-8 bg-neutral text-neutral-content rounded-2xl p-6">
          <div className="flex flex-col sm:flex-row justify-between items-center gap-4">
            <div>
              <p className="text-sm opacity-60">Selected Membership</p>

              <h3 className="text-xl font-bold text-amber-400 mt-1">
                {selected.name}
              </h3>

              <p className="text-sm opacity-60 mt-1">{selected.description}</p>
            </div>

            <div className="text-center sm:text-right">
              <p className="text-3xl font-bold text-amber-400">
                ₹{selected.price.toLocaleString("en-IN")}
              </p>

              <p className="text-xs opacity-60">Per year</p>
            </div>
          </div>

          <button
            onClick={() => handleBuyClick(selected.name, selected.price)}
            className="btn btn-warning w-full mt-6 text-base font-bold"
          >
            Continue to Payment →
          </button>

          {/* <p className="text-center text-xs opacity-50 mt-3">
            Secure payment · Terms and conditions apply
          </p> */}
        </div>
      </div>
    </div>
  );
};

export default Premium;
