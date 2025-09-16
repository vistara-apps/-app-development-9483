import React, { useState } from 'react'
import { Check, Star } from 'lucide-react'

const plans = [
  {
    id: 'discovery',
    name: 'Discovery Box',
    price: 29,
    originalPrice: 35,
    description: 'Perfect for exploring local artisan goods',
    features: [
      '3-4 curated artisan items',
      'Monthly delivery',
      'Basic personalization',
      'Artisan story cards',
      'Community access'
    ],
    popular: false
  },
  {
    id: 'premium',
    name: 'Premium Experience',
    price: 59,
    originalPrice: 75,
    description: 'The ultimate artisan discovery experience',
    features: [
      '6-8 premium artisan items',
      'Monthly delivery',
      'Advanced AI personalization',
      'Exclusive artisan access',
      'Priority customer support',
      'Bonus seasonal items',
      'Free shipping & returns'
    ],
    popular: true
  },
  {
    id: 'collector',
    name: 'Collector Edition',
    price: 99,
    originalPrice: 120,
    description: 'For serious artisan enthusiasts',
    features: [
      '10+ premium & limited items',
      'Monthly delivery',
      'White-glove personalization',
      'Early access to new artisans',
      'Virtual artisan workshops',
      'Collector-only items',
      'Concierge support'
    ],
    popular: false
  }
]

const PlanCard = ({ plan, isSelected, onSelect, onGetStarted }) => (
  <div className={`relative card transition-all duration-250 cursor-pointer ${
    isSelected ? 'ring-2 ring-primary' : ''
  } ${plan.popular ? 'scale-105 lg:scale-110' : ''}`}
    onClick={() => onSelect(plan.id)}
  >
    {plan.popular && (
      <div className="absolute -top-3 left-1/2 transform -translate-x-1/2">
        <div className="bg-accent text-white px-4 py-1 rounded-full text-sm font-medium flex items-center space-x-1">
          <Star className="w-4 h-4 fill-current" />
          <span>Most Popular</span>
        </div>
      </div>
    )}
    
    <div className="text-center space-y-6">
      <div>
        <h3 className="text-xl font-semibold text-text-primary">{plan.name}</h3>
        <p className="text-text-secondary text-sm mt-1">{plan.description}</p>
      </div>
      
      <div className="space-y-2">
        <div className="flex items-center justify-center space-x-2">
          <span className="text-3xl font-bold text-text-primary">${plan.price}</span>
          <span className="text-text-secondary">/month</span>
        </div>
        <div className="flex items-center justify-center space-x-2">
          <span className="text-sm text-text-secondary line-through">${plan.originalPrice}</span>
          <span className="text-sm text-accent font-medium">
            Save ${plan.originalPrice - plan.price}
          </span>
        </div>
      </div>
      
      <div className="space-y-3 text-left">
        {plan.features.map((feature, index) => (
          <div key={index} className="flex items-start space-x-3">
            <Check className="w-5 h-5 text-primary flex-shrink-0 mt-0.5" />
            <span className="text-sm text-text-secondary">{feature}</span>
          </div>
        ))}
      </div>
      
      <button 
        onClick={(e) => {
          e.stopPropagation()
          onGetStarted()
        }}
        className={`w-full py-3 px-4 rounded-lg font-medium transition-all ${
          plan.popular 
            ? 'btn-primary' 
            : 'btn-secondary'
        }`}
      >
        Choose {plan.name}
      </button>
    </div>
  </div>
)

const SubscriptionPlans = ({ onGetStarted }) => {
  const [selectedPlan, setSelectedPlan] = useState('premium')

  return (
    <section className="py-12 sm:py-16">
      <div className="container">
        <div className="text-center mb-12">
          <h2 className="text-3xl sm:text-4xl font-bold text-text-primary mb-4">
            Choose Your Artisan Experience
          </h2>
          <p className="text-lg text-text-secondary max-w-2xl mx-auto">
            Select the subscription plan that best fits your lifestyle and passion for local crafts.
          </p>
        </div>
        
        <div className="grid md:grid-cols-3 gap-6 lg:gap-8 max-w-6xl mx-auto">
          {plans.map(plan => (
            <PlanCard 
              key={plan.id}
              plan={plan}
              isSelected={selectedPlan === plan.id}
              onSelect={setSelectedPlan}
              onGetStarted={onGetStarted}
            />
          ))}
        </div>
        
        <div className="text-center mt-12 space-y-4">
          <div className="bg-surface rounded-xl p-6 max-w-2xl mx-auto">
            <h3 className="font-semibold text-text-primary mb-2">
              30-Day Money-Back Guarantee
            </h3>
            <p className="text-sm text-text-secondary">
              Not satisfied with your artisan box? Get a full refund, no questions asked.
            </p>
          </div>
          
          <div className="flex flex-wrap justify-center gap-4 text-sm text-text-secondary">
            <span>✓ Cancel anytime</span>
            <span>✓ Skip months as needed</span>
            <span>✓ Change plans easily</span>
            <span>✓ Free shipping included</span>
          </div>
        </div>
      </div>
    </section>
  )
}

export default SubscriptionPlans