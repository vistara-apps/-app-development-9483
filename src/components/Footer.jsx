import React from 'react'
import { Instagram, Twitter, Facebook, Mail } from 'lucide-react'

const Footer = () => {
  return (
    <footer className="bg-text-primary text-white py-12">
      <div className="container">
        <div className="grid md:grid-cols-4 gap-8">
          <div className="space-y-4">
            <div className="flex items-center space-x-2">
              <div className="w-8 h-8 bg-accent rounded-lg flex items-center justify-center">
                <span className="text-white font-bold text-sm">AS</span>
              </div>
              <h3 className="text-lg font-bold">ArtisanSphere</h3>
            </div>
            <p className="text-gray-300 text-sm">
              Connecting local communities with talented artisans through personalized 
              subscription experiences.
            </p>
            <div className="flex space-x-4">
              <button className="p-2 bg-white/10 rounded-lg hover:bg-white/20 transition-colors">
                <Instagram className="w-4 h-4" />
              </button>
              <button className="p-2 bg-white/10 rounded-lg hover:bg-white/20 transition-colors">
                <Twitter className="w-4 h-4" />
              </button>
              <button className="p-2 bg-white/10 rounded-lg hover:bg-white/20 transition-colors">
                <Facebook className="w-4 h-4" />
              </button>
              <button className="p-2 bg-white/10 rounded-lg hover:bg-white/20 transition-colors">
                <Mail className="w-4 h-4" />
              </button>
            </div>
          </div>
          
          <div>
            <h4 className="font-semibold mb-4">For Subscribers</h4>
            <div className="space-y-2 text-sm text-gray-300">
              <div><a href="#" className="hover:text-white transition-colors">How It Works</a></div>
              <div><a href="#" className="hover:text-white transition-colors">Subscription Plans</a></div>
              <div><a href="#" className="hover:text-white transition-colors">Gift Subscriptions</a></div>
              <div><a href="#" className="hover:text-white transition-colors">Manage Account</a></div>
              <div><a href="#" className="hover:text-white transition-colors">Help & Support</a></div>
            </div>
          </div>
          
          <div>
            <h4 className="font-semibold mb-4">For Artisans</h4>
            <div className="space-y-2 text-sm text-gray-300">
              <div><a href="#" className="hover:text-white transition-colors">Join ArtisanSphere</a></div>
              <div><a href="#" className="hover:text-white transition-colors">Artisan Dashboard</a></div>
              <div><a href="#" className="hover:text-white transition-colors">Seller Guidelines</a></div>
              <div><a href="#" className="hover:text-white transition-colors">Marketing Tools</a></div>
              <div><a href="#" className="hover:text-white transition-colors">Success Stories</a></div>
            </div>
          </div>
          
          <div>
            <h4 className="font-semibold mb-4">Company</h4>
            <div className="space-y-2 text-sm text-gray-300">
              <div><a href="#" className="hover:text-white transition-colors">About Us</a></div>
              <div><a href="#" className="hover:text-white transition-colors">Our Mission</a></div>
              <div><a href="#" className="hover:text-white transition-colors">Careers</a></div>
              <div><a href="#" className="hover:text-white transition-colors">Press Kit</a></div>
              <div><a href="#" className="hover:text-white transition-colors">Contact</a></div>
            </div>
          </div>
        </div>
        
        <div className="border-t border-gray-700 mt-12 pt-8 flex flex-col md:flex-row justify-between items-center">
          <div className="text-sm text-gray-300 mb-4 md:mb-0">
            © 2024 ArtisanSphere. All rights reserved.
          </div>
          <div className="flex space-x-6 text-sm text-gray-300">
            <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-white transition-colors">Terms of Service</a>
            <a href="#" className="hover:text-white transition-colors">Cookie Policy</a>
          </div>
        </div>
      </div>
    </footer>
  )
}

export default Footer