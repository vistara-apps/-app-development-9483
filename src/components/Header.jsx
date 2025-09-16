import React from 'react'
import { Menu, Search, User, ShoppingBag } from 'lucide-react'

const Header = ({ user, onGetStarted, onViewChange }) => {
  return (
    <header className="bg-surface shadow-card sticky top-0 z-50">
      <div className="container">
        <div className="flex items-center justify-between h-16 sm:h-20">
          <div className="flex items-center space-x-4">
            <div className="flex items-center space-x-2">
              <div className="w-8 h-8 sm:w-10 sm:h-10 bg-accent rounded-lg flex items-center justify-center">
                <span className="text-white font-bold text-sm sm:text-base">AS</span>
              </div>
              <h1 className="text-lg sm:text-xl font-bold text-text-primary">ArtisanSphere</h1>
            </div>
          </div>

          <nav className="hidden md:flex items-center space-x-8">
            <button 
              onClick={() => onViewChange('home')}
              className="text-text-secondary hover:text-text-primary transition-colors"
            >
              Discover
            </button>
            <button 
              onClick={() => onViewChange('artisan-dashboard')}
              className="text-text-secondary hover:text-text-primary transition-colors"
            >
              For Artisans
            </button>
            <button className="text-text-secondary hover:text-text-primary transition-colors">
              Community
            </button>
            <button className="text-text-secondary hover:text-text-primary transition-colors">
              About
            </button>
          </nav>

          <div className="flex items-center space-x-2 sm:space-x-4">
            <button className="p-2 text-text-secondary hover:text-text-primary transition-colors">
              <Search className="w-5 h-5" />
            </button>
            
            {user ? (
              <div className="flex items-center space-x-2 sm:space-x-3">
                <button className="p-2 text-text-secondary hover:text-text-primary transition-colors">
                  <ShoppingBag className="w-5 h-5" />
                </button>
                <div className="flex items-center space-x-2 bg-bg px-3 py-2 rounded-lg">
                  <div className="w-6 h-6 bg-primary rounded-full flex items-center justify-center">
                    <span className="text-white text-xs font-medium">
                      {user.name.charAt(0).toUpperCase()}
                    </span>
                  </div>
                  <span className="hidden sm:block text-sm font-medium text-text-primary">
                    {user.name}
                  </span>
                </div>
              </div>
            ) : (
              <>
                <button 
                  onClick={onGetStarted}
                  className="btn-primary hidden sm:block"
                >
                  Get Started
                </button>
                <button 
                  onClick={onGetStarted}
                  className="sm:hidden p-2 text-text-secondary hover:text-text-primary transition-colors"
                >
                  <User className="w-5 h-5" />
                </button>
              </>
            )}
            
            <button className="md:hidden p-2 text-text-secondary hover:text-text-primary transition-colors">
              <Menu className="w-5 h-5" />
            </button>
          </div>
        </div>
      </div>
    </header>
  )
}

export default Header