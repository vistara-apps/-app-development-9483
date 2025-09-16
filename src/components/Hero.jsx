import React from 'react'
import { ArrowRight, Play } from 'lucide-react'

const Hero = ({ onGetStarted }) => {
  return (
    <section className="py-12 sm:py-16 lg:py-24">
      <div className="container">
        <div className="grid lg:grid-cols-2 gap-8 lg:gap-12 items-center">
          <div className="space-y-6 sm:space-y-8">
            <div className="space-y-4">
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-text-primary leading-tight">
                Discover Local
                <span className="text-accent block">Artisan Magic</span>
              </h1>
              <p className="text-lg sm:text-xl text-text-secondary max-w-xl">
                Personalized subscription boxes featuring unique, handcrafted goods from local artisans. 
                Support creativity while discovering treasures made just for you.
              </p>
            </div>
            
            <div className="flex flex-col sm:flex-row gap-4">
              <button 
                onClick={onGetStarted}
                className="btn-primary flex items-center justify-center space-x-2 text-base"
              >
                <span>Start Your Journey</span>
                <ArrowRight className="w-5 h-5" />
              </button>
              <button className="btn-secondary flex items-center justify-center space-x-2 text-base">
                <Play className="w-5 h-5" />
                <span>Watch Story</span>
              </button>
            </div>
            
            <div className="flex items-center space-x-6 pt-4">
              <div className="text-center">
                <div className="text-2xl sm:text-3xl font-bold text-text-primary">500+</div>
                <div className="text-sm text-text-secondary">Local Artisans</div>
              </div>
              <div className="text-center">
                <div className="text-2xl sm:text-3xl font-bold text-text-primary">10K+</div>
                <div className="text-sm text-text-secondary">Happy Subscribers</div>
              </div>
              <div className="text-center">
                <div className="text-2xl sm:text-3xl font-bold text-text-primary">50K+</div>
                <div className="text-sm text-text-secondary">Boxes Delivered</div>
              </div>
            </div>
          </div>
          
          <div className="relative">
            <div className="aspect-square bg-gradient-to-br from-accent/20 to-primary/20 rounded-xl p-6 sm:p-8">
              <div className="relative h-full">
                <div className="absolute top-4 left-4 w-24 h-24 sm:w-32 sm:h-32 bg-surface rounded-lg shadow-card overflow-hidden">
                  <div className="w-full h-full bg-gradient-to-br from-amber-100 to-amber-200 flex items-center justify-center">
                    <div className="w-12 h-12 sm:w-16 sm:h-16 bg-amber-400 rounded-full"></div>
                  </div>
                </div>
                <div className="absolute top-16 right-8 w-20 h-20 sm:w-24 sm:h-24 bg-surface rounded-lg shadow-card overflow-hidden">
                  <div className="w-full h-full bg-gradient-to-br from-rose-100 to-rose-200 flex items-center justify-center">
                    <div className="w-8 h-8 sm:w-10 sm:h-10 bg-rose-400 rounded-lg"></div>
                  </div>
                </div>
                <div className="absolute bottom-8 left-8 w-28 h-28 sm:w-36 sm:h-36 bg-surface rounded-lg shadow-card overflow-hidden">
                  <div className="w-full h-full bg-gradient-to-br from-emerald-100 to-emerald-200 flex items-center justify-center">
                    <div className="w-16 h-16 sm:w-20 sm:h-20 bg-emerald-400 rounded-full"></div>
                  </div>
                </div>
                <div className="absolute bottom-4 right-4 w-16 h-16 sm:w-20 sm:h-20 bg-surface rounded-lg shadow-card overflow-hidden">
                  <div className="w-full h-full bg-gradient-to-br from-purple-100 to-purple-200 flex items-center justify-center">
                    <div className="w-6 h-6 sm:w-8 sm:h-8 bg-purple-400 rounded-sm"></div>
                  </div>
                </div>
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="bg-surface rounded-xl p-4 shadow-modal">
                    <span className="text-lg sm:text-xl font-semibold text-text-primary">ArtisanSphere</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Hero