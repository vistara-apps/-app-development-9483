import React from 'react'
import { User, Package, Truck, Heart } from 'lucide-react'

const steps = [
  {
    icon: User,
    title: "Set Your Preferences",
    description: "Tell us about your style, interests, and what makes you unique. Our personalization engine learns your taste.",
    step: "01"
  },
  {
    icon: Package,
    title: "Curated Selection",
    description: "Our team works with local artisans to handpick items that match your preferences and surprise you.",
    step: "02"
  },
  {
    icon: Truck,
    title: "Monthly Delivery",
    description: "Receive your personalized box filled with unique, locally-made treasures right at your doorstep.",
    step: "03"
  },
  {
    icon: Heart,
    title: "Support Local Artists",
    description: "Every purchase directly supports local artisans and helps preserve traditional crafts in your community.",
    step: "04"
  }
]

const StepCard = ({ step, icon: Icon, title, description, isLast }) => (
  <div className="relative">
    <div className="flex flex-col items-center text-center space-y-4">
      <div className="relative">
        <div className="w-16 h-16 bg-primary rounded-xl flex items-center justify-center mb-2">
          <Icon className="w-8 h-8 text-white" />
        </div>
        <div className="absolute -top-2 -right-2 w-6 h-6 bg-accent rounded-full flex items-center justify-center">
          <span className="text-xs font-bold text-white">{step}</span>
        </div>
      </div>
      
      <div className="space-y-2">
        <h3 className="text-xl font-semibold text-text-primary">{title}</h3>
        <p className="text-text-secondary max-w-xs">{description}</p>
      </div>
    </div>
    
    {!isLast && (
      <div className="hidden lg:block absolute top-8 left-full w-full">
        <div className="w-24 h-0.5 bg-secondary mx-auto"></div>
      </div>
    )}
  </div>
)

const HowItWorks = () => {
  return (
    <section className="py-12 sm:py-16 bg-surface">
      <div className="container">
        <div className="text-center mb-12">
          <h2 className="text-3xl sm:text-4xl font-bold text-text-primary mb-4">
            How ArtisanSphere Works
          </h2>
          <p className="text-lg text-text-secondary max-w-2xl mx-auto">
            From personalization to delivery, we've made discovering local artisan goods 
            simple and delightful.
          </p>
        </div>
        
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-4">
          {steps.map((step, index) => (
            <StepCard 
              key={index} 
              {...step} 
              isLast={index === steps.length - 1}
            />
          ))}
        </div>
        
        <div className="text-center mt-12">
          <div className="bg-bg rounded-xl p-8 max-w-2xl mx-auto">
            <h3 className="text-xl font-semibold text-text-primary mb-2">
              Ready to start your artisan journey?
            </h3>
            <p className="text-text-secondary mb-6">
              Join thousands of subscribers who are already discovering amazing local crafts.
            </p>
            <button className="btn-primary">Get Started Today</button>
          </div>
        </div>
      </div>
    </section>
  )
}

export default HowItWorks