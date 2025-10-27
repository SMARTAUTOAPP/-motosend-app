export default function Pricing() {
  const plans = [
    {
      name: "Basic Access",
      price: "297",
      period: "one-time",
      description: "Perfect for getting started with ECU repair fundamentals",
      features: [
        "Access to first 6 modules",
        "35+ video lessons",
        "Basic diagnostic tools guide",
        "Community forum access",
        "Email support",
        "6 months access"
      ],
      popular: false
    },
    {
      name: "Professional",
      price: "497",
      period: "one-time",
      description: "Complete course with lifetime access and certification",
      features: [
        "All 12 modules included",
        "71+ video lessons",
        "Lifetime access to all content",
        "Certificate of completion",
        "Priority email support",
        "Downloadable resources",
        "Real-world case studies",
        "Future updates included"
      ],
      popular: true
    },
    {
      name: "Master Package",
      price: "797",
      period: "one-time",
      description: "Everything in Professional plus exclusive bonuses",
      features: [
        "Everything in Professional",
        "1-on-1 mentorship session",
        "Advanced troubleshooting guide",
        "ECU repair business toolkit",
        "Exclusive webinars",
        "Direct instructor access",
        "Lifetime updates",
        "Priority support (24h response)"
      ],
      popular: false
    }
  ];

  return (
    <section id="pricing" className="py-20 bg-gradient-to-br from-gray-50 to-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            Choose Your Learning Path
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            One-time payment, no subscriptions. Start learning today.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {plans.map((plan, index) => (
            <div 
              key={index}
              className={`relative bg-white rounded-2xl border-2 p-8 transition-all hover:shadow-2xl ${
                plan.popular 
                  ? 'border-primary-600 shadow-xl scale-105' 
                  : 'border-gray-200 hover:border-primary-300'
              }`}
            >
              {plan.popular && (
                <div className="absolute -top-4 left-1/2 transform -translate-x-1/2">
                  <span className="bg-gradient-to-r from-accent-500 to-accent-600 text-white px-6 py-2 rounded-full text-sm font-bold shadow-lg">
                    MOST POPULAR
                  </span>
                </div>
              )}

              <div className="text-center mb-8">
                <h3 className="text-2xl font-bold text-gray-900 mb-2">{plan.name}</h3>
                <p className="text-gray-600 text-sm mb-6">{plan.description}</p>
                <div className="mb-2">
                  <span className="text-5xl font-bold text-gray-900">${plan.price}</span>
                </div>
                <div className="text-gray-600 text-sm">{plan.period} payment</div>
              </div>

              <ul className="space-y-4 mb-8">
                {plan.features.map((feature, featureIndex) => (
                  <li key={featureIndex} className="flex items-start">
                    <svg className="w-6 h-6 text-primary-600 mr-3 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                    <span className="text-gray-700">{feature}</span>
                  </li>
                ))}
              </ul>

              <button 
                className={`w-full py-4 rounded-lg font-semibold text-lg transition-all transform hover:scale-105 ${
                  plan.popular
                    ? 'bg-primary-600 text-white hover:bg-primary-700 shadow-lg'
                    : 'bg-gray-100 text-gray-900 hover:bg-gray-200'
                }`}
              >
                Enroll Now
              </button>
            </div>
          ))}
        </div>

        <div className="mt-16 max-w-4xl mx-auto">
          <div className="bg-white rounded-2xl border border-gray-200 p-8">
            <h3 className="text-2xl font-bold text-gray-900 mb-6 text-center">
              All Plans Include
            </h3>
            <div className="grid md:grid-cols-2 gap-6">
              <div className="flex items-start">
                <svg className="w-6 h-6 text-primary-600 mr-3 flex-shrink-0 mt-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
                <div>
                  <div className="font-semibold text-gray-900">30-Day Money-Back Guarantee</div>
                  <div className="text-sm text-gray-600">Not satisfied? Get a full refund, no questions asked</div>
                </div>
              </div>
              <div className="flex items-start">
                <svg className="w-6 h-6 text-primary-600 mr-3 flex-shrink-0 mt-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
                <div>
                  <div className="font-semibold text-gray-900">Instant Access</div>
                  <div className="text-sm text-gray-600">Start learning immediately after enrollment</div>
                </div>
              </div>
              <div className="flex items-start">
                <svg className="w-6 h-6 text-primary-600 mr-3 flex-shrink-0 mt-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
                <div>
                  <div className="font-semibold text-gray-900">Mobile & Desktop Access</div>
                  <div className="text-sm text-gray-600">Learn on any device, anywhere, anytime</div>
                </div>
              </div>
              <div className="flex items-start">
                <svg className="w-6 h-6 text-primary-600 mr-3 flex-shrink-0 mt-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
                <div>
                  <div className="font-semibold text-gray-900">Secure Payment</div>
                  <div className="text-sm text-gray-600">SSL encrypted checkout for your security</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
