import React, { useState } from 'react'
import Header from './components/Header'
import Hero from './components/Hero'
import FeaturedArtisans from './components/FeaturedArtisans'
import SubscriptionPlans from './components/SubscriptionPlans'
import HowItWorks from './components/HowItWorks'
import CommunityHub from './components/CommunityHub'
import Footer from './components/Footer'
import OnboardingModal from './components/OnboardingModal'
import ArtisanDashboard from './components/ArtisanDashboard'

function App() {
  const [currentView, setCurrentView] = useState('home')
  const [showOnboarding, setShowOnboarding] = useState(false)
  const [user, setUser] = useState(null)

  const handleGetStarted = () => {
    setShowOnboarding(true)
  }

  const handleOnboardingComplete = (userData) => {
    setUser(userData)
    setShowOnboarding(false)
    setCurrentView('home')
  }

  const handleViewChange = (view) => {
    setCurrentView(view)
  }

  if (currentView === 'artisan-dashboard') {
    return <ArtisanDashboard onBack={() => setCurrentView('home')} />
  }

  return (
    <div className="min-h-screen bg-bg">
      <Header 
        user={user} 
        onGetStarted={handleGetStarted}
        onViewChange={handleViewChange}
      />
      
      {currentView === 'home' && (
        <>
          <Hero onGetStarted={handleGetStarted} />
          <FeaturedArtisans />
          <HowItWorks />
          <SubscriptionPlans onGetStarted={handleGetStarted} />
          <CommunityHub />
        </>
      )}
      
      <Footer />
      
      {showOnboarding && (
        <OnboardingModal
          onClose={() => setShowOnboarding(false)}
          onComplete={handleOnboardingComplete}
        />
      )}
    </div>
  )
}

export default App