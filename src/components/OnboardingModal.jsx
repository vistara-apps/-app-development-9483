import React, { useState } from 'react'
import { X, ChevronLeft, ChevronRight } from 'lucide-react'

const interests = [
  { id: 'ceramics', name: 'Ceramics & Pottery', emoji: '🏺' },
  { id: 'jewelry', name: 'Handmade Jewelry', emoji: '💍' },
  { id: 'textiles', name: 'Textiles & Fabrics', emoji: '🧵' },
  { id: 'woodwork', name: 'Woodworking', emoji: '🪵' },
  { id: 'glasswork', name: 'Glasswork', emoji: '🫙' },
  { id: 'metalwork', name: 'Metalwork', emoji: '🔨' },
  { id: 'candles', name: 'Candles & Soaps', emoji: '🕯️' },
  { id: 'food', name: 'Artisan Foods', emoji: '🍯' },
  { id: 'art', name: 'Visual Arts', emoji: '🎨' },
  { id: 'leather', name: 'Leather Goods', emoji: '👜' }
]

const styles = [
  { id: 'minimalist', name: 'Minimalist', description: 'Clean, simple, functional' },
  { id: 'rustic', name: 'Rustic', description: 'Natural, weathered, earthy' },
  { id: 'modern', name: 'Modern', description: 'Contemporary, sleek, innovative' },
  { id: 'vintage', name: 'Vintage', description: 'Classic, timeless, nostalgic' },
  { id: 'bohemian', name: 'Bohemian', description: 'Eclectic, colorful, free-spirited' },
  { id: 'industrial', name: 'Industrial', description: 'Raw, urban, edgy' }
]

const plans = [
  { id: 'discovery', name: 'Discovery Box', price: 29, description: '3-4 items monthly' },
  { id: 'premium', name: 'Premium Experience', price: 59, description: '6-8 items monthly', popular: true },
  { id: 'collector', name: 'Collector Edition', price: 99, description: '10+ items monthly' }
]

const OnboardingModal = ({ onClose, onComplete }) => {
  const [step, setStep] = useState(1)
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    interests: [],
    styles: [],
    plan: 'premium',
    budget: 50,
    frequency: 'monthly'
  })

  const totalSteps = 5

  const handleNext = () => {
    if (step < totalSteps) {
      setStep(step + 1)
    } else {
      onComplete(formData)
    }
  }

  const handlePrev = () => {
    if (step > 1) {
      setStep(step - 1)
    }
  }

  const toggleInterest = (interestId) => {
    setFormData(prev => ({
      ...prev,
      interests: prev.interests.includes(interestId)
        ? prev.interests.filter(id => id !== interestId)
        : [...prev.interests, interestId]
    }))
  }

  const toggleStyle = (styleId) => {
    setFormData(prev => ({
      ...prev,
      styles: prev.styles.includes(styleId)
        ? prev.styles.filter(id => id !== styleId)
        : [...prev.styles, styleId]
    }))
  }

  const isStepValid = () => {
    switch (step) {
      case 1: return formData.name && formData.email
      case 2: return formData.interests.length > 0
      case 3: return formData.styles.length > 0
      case 4: return formData.plan
      case 5: return true
      default: return false
    }
  }

  return (
    <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-50 p-4">
      <div className="bg-surface rounded-xl shadow-modal w-full max-w-2xl max-h-[90vh] overflow-y-auto animate-slide-up">
        <div className="p-6 border-b border-secondary/20">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="text-2xl font-bold text-text-primary">Welcome to ArtisanSphere</h2>
              <p className="text-text-secondary">Let's personalize your artisan experience</p>
            </div>
            <button onClick={onClose} className="p-2 text-text-secondary hover:text-text-primary transition-colors">
              <X className="w-6 h-6" />
            </button>
          </div>
          
          <div className="mt-4">
            <div className="flex space-x-2">
              {Array.from({ length: totalSteps }, (_, i) => (
                <div
                  key={i}
                  className={`h-2 rounded-full flex-1 transition-colors ${
                    i + 1 <= step ? 'bg-primary' : 'bg-secondary/30'
                  }`}
                />
              ))}
            </div>
            <div className="flex justify-between mt-2 text-sm text-text-secondary">
              <span>Step {step} of {totalSteps}</span>
              <span>{Math.round((step / totalSteps) * 100)}% Complete</span>
            </div>
          </div>
        </div>

        <div className="p-6 space-y-6">
          {step === 1 && (
            <div className="space-y-6">
              <div>
                <h3 className="text-xl font-semibold text-text-primary mb-2">
                  Let's get to know you
                </h3>
                <p className="text-text-secondary">
                  Tell us about yourself so we can create the perfect artisan experience.
                </p>
              </div>
              
              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-text-primary mb-2">
                    Full Name *
                  </label>
                  <input
                    type="text"
                    value={formData.name}
                    onChange={(e) => setFormData(prev => ({ ...prev, name: e.target.value }))}
                    className="w-full px-4 py-3 border border-secondary/30 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent"
                    placeholder="Enter your full name"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-text-primary mb-2">
                    Email Address *
                  </label>
                  <input
                    type="email"
                    value={formData.email}
                    onChange={(e) => setFormData(prev => ({ ...prev, email: e.target.value }))}
                    className="w-full px-4 py-3 border border-secondary/30 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent"
                    placeholder="Enter your email address"
                  />
                </div>
              </div>
            </div>
          )}

          {step === 2 && (
            <div className="space-y-6">
              <div>
                <h3 className="text-xl font-semibold text-text-primary mb-2">
                  What crafts interest you?
                </h3>
                <p className="text-text-secondary">
                  Select all the types of artisan goods you'd love to discover. (Select at least one)
                </p>
              </div>
              
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                {interests.map(interest => (
                  <button
                    key={interest.id}
                    onClick={() => toggleInterest(interest.id)}
                    className={`p-4 rounded-lg border-2 transition-all text-left ${
                      formData.interests.includes(interest.id)
                        ? 'border-primary bg-primary/5'
                        : 'border-secondary/30 hover:border-secondary'
                    }`}
                  >
                    <div className="text-2xl mb-2">{interest.emoji}</div>
                    <div className="text-sm font-medium text-text-primary">{interest.name}</div>
                  </button>
                ))}
              </div>
            </div>
          )}

          {step === 3 && (
            <div className="space-y-6">
              <div>
                <h3 className="text-xl font-semibold text-text-primary mb-2">
                  What's your style?
                </h3>
                <p className="text-text-secondary">
                  Help us understand your aesthetic preferences. (Select 1-3 styles)
                </p>
              </div>
              
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {styles.map(style => (
                  <button
                    key={style.id}
                    onClick={() => toggleStyle(style.id)}
                    className={`p-4 rounded-lg border-2 transition-all text-left ${
                      formData.styles.includes(style.id)
                        ? 'border-primary bg-primary/5'
                        : 'border-secondary/30 hover:border-secondary'
                    }`}
                  >
                    <div className="font-medium text-text-primary">{style.name}</div>
                    <div className="text-sm text-text-secondary mt-1">{style.description}</div>
                  </button>
                ))}
              </div>
            </div>
          )}

          {step === 4 && (
            <div className="space-y-6">
              <div>
                <h3 className="text-xl font-semibold text-text-primary mb-2">
                  Choose your subscription
                </h3>
                <p className="text-text-secondary">
                  Select the plan that best fits your artisan discovery journey.
                </p>
              </div>
              
              <div className="space-y-4">
                {plans.map(plan => (
                  <button
                    key={plan.id}
                    onClick={() => setFormData(prev => ({ ...prev, plan: plan.id }))}
                    className={`w-full p-4 rounded-lg border-2 transition-all text-left relative ${
                      formData.plan === plan.id
                        ? 'border-primary bg-primary/5'
                        : 'border-secondary/30 hover:border-secondary'
                    }`}
                  >
                    {plan.popular && (
                      <div className="absolute -top-2 left-4 bg-accent text-white px-2 py-1 rounded-md text-xs font-medium">
                        Most Popular
                      </div>
                    )}
                    <div className="flex justify-between items-start">
                      <div>
                        <div className="font-semibold text-text-primary">{plan.name}</div>
                        <div className="text-sm text-text-secondary">{plan.description}</div>
                      </div>
                      <div className="text-xl font-bold text-text-primary">
                        ${plan.price}<span className="text-sm font-normal">/mo</span>
                      </div>
                    </div>
                  </button>
                ))}
              </div>
            </div>
          )}

          {step === 5 && (
            <div className="space-y-6 text-center">
              <div>
                <h3 className="text-xl font-semibold text-text-primary mb-2">
                  You're all set!
                </h3>
                <p className="text-text-secondary">
                  Your personalized artisan experience is ready. We'll curate your first box based on your preferences.
                </p>
              </div>
              
              <div className="bg-bg rounded-lg p-6 space-y-4">
                <h4 className="font-semibold text-text-primary">Your Preferences Summary</h4>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-sm">
                  <div>
                    <span className="font-medium">Interests:</span>
                    <div className="text-text-secondary">
                      {formData.interests.map(id => interests.find(i => i.id === id)?.name).join(', ')}
                    </div>
                  </div>
                  <div>
                    <span className="font-medium">Styles:</span>
                    <div className="text-text-secondary">
                      {formData.styles.map(id => styles.find(s => s.id === id)?.name).join(', ')}
                    </div>
                  </div>
                  <div>
                    <span className="font-medium">Plan:</span>
                    <div className="text-text-secondary">
                      {plans.find(p => p.id === formData.plan)?.name}
                    </div>
                  </div>
                  <div>
                    <span className="font-medium">Monthly Investment:</span>
                    <div className="text-text-secondary">
                      ${plans.find(p => p.id === formData.plan)?.price}/month
                    </div>
                  </div>
                </div>
              </div>
              
              <div className="space-y-2">
                <div className="text-sm text-text-secondary">
                  Your first box will ship within 5-7 business days
                </div>
                <div className="text-sm text-text-secondary">
                  You can modify your preferences anytime in your account
                </div>
              </div>
            </div>
          )}
        </div>

        <div className="p-6 border-t border-secondary/20 flex justify-between">
          <button
            onClick={handlePrev}
            disabled={step === 1}
            className="btn-secondary flex items-center space-x-2 disabled:opacity-50 disabled:cursor-not-allowed"
          >
            <ChevronLeft className="w-4 h-4" />
            <span>Previous</span>
          </button>
          
          <button
            onClick={handleNext}
            disabled={!isStepValid()}
            className="btn-primary flex items-center space-x-2 disabled:opacity-50 disabled:cursor-not-allowed"
          >
            <span>{step === totalSteps ? 'Complete Setup' : 'Next'}</span>
            {step < totalSteps && <ChevronRight className="w-4 h-4" />}
          </button>
        </div>
      </div>
    </div>
  )
}

export default OnboardingModal