import React from 'react'
import { MapPin, Star, Heart } from 'lucide-react'

const artisans = [
  {
    id: 1,
    name: "Maya Chen",
    craft: "Ceramic Artist",
    location: "Portland, OR",
    rating: 4.9,
    reviews: 127,
    story: "Creating mindful ceramics inspired by Japanese minimalism and Pacific Northwest nature.",
    image: "bg-gradient-to-br from-amber-100 to-amber-200",
    featured: true
  },
  {
    id: 2,
    name: "Elena Rodriguez",
    craft: "Jewelry Designer",
    location: "Austin, TX",
    rating: 4.8,
    reviews: 89,
    story: "Handcrafted jewelry using ethically sourced materials and traditional techniques.",
    image: "bg-gradient-to-br from-rose-100 to-rose-200",
    featured: false
  },
  {
    id: 3,
    name: "David Thompson",
    craft: "Woodworker",
    location: "Seattle, WA",
    rating: 5.0,
    reviews: 156,
    story: "Sustainable furniture and home goods crafted from reclaimed Pacific Northwest timber.",
    image: "bg-gradient-to-br from-emerald-100 to-emerald-200",
    featured: true
  },
  {
    id: 4,
    name: "Sofia Martinez",
    craft: "Textile Artist",
    location: "Santa Fe, NM",
    rating: 4.9,
    reviews: 203,
    story: "Weaving cultural heritage into contemporary textile art using traditional Southwestern techniques.",
    image: "bg-gradient-to-br from-purple-100 to-purple-200",
    featured: false
  }
]

const ArtisanCard = ({ artisan }) => (
  <div className="card group cursor-pointer">
    <div className="relative mb-4">
      <div className={`aspect-square ${artisan.image} rounded-lg flex items-center justify-center`}>
        <div className="w-16 h-16 bg-white/80 rounded-full flex items-center justify-center">
          <span className="text-2xl">👤</span>
        </div>
      </div>
      <button className="absolute top-3 right-3 p-2 bg-surface/80 backdrop-blur-sm rounded-full opacity-0 group-hover:opacity-100 transition-opacity">
        <Heart className="w-4 h-4 text-text-secondary" />
      </button>
      {artisan.featured && (
        <div className="absolute bottom-3 left-3 bg-accent text-white px-2 py-1 rounded-md text-xs font-medium">
          Featured
        </div>
      )}
    </div>
    
    <div className="space-y-3">
      <div>
        <h3 className="font-semibold text-text-primary">{artisan.name}</h3>
        <p className="text-sm text-accent font-medium">{artisan.craft}</p>
      </div>
      
      <div className="flex items-center space-x-1 text-sm text-text-secondary">
        <MapPin className="w-4 h-4" />
        <span>{artisan.location}</span>
      </div>
      
      <div className="flex items-center space-x-2">
        <div className="flex items-center space-x-1">
          <Star className="w-4 h-4 fill-amber-400 text-amber-400" />
          <span className="text-sm font-medium text-text-primary">{artisan.rating}</span>
        </div>
        <span className="text-sm text-text-secondary">({artisan.reviews} reviews)</span>
      </div>
      
      <p className="text-sm text-text-secondary line-clamp-2">{artisan.story}</p>
      
      <button className="w-full btn-secondary text-sm py-2">View Profile</button>
    </div>
  </div>
)

const FeaturedArtisans = () => {
  return (
    <section className="py-12 sm:py-16">
      <div className="container">
        <div className="text-center mb-12">
          <h2 className="text-3xl sm:text-4xl font-bold text-text-primary mb-4">
            Meet Our Featured Artisans
          </h2>
          <p className="text-lg text-text-secondary max-w-2xl mx-auto">
            Discover the talented creators behind your personalized boxes. Each artisan brings 
            unique skills, stories, and passion to their craft.
          </p>
        </div>
        
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {artisans.map(artisan => (
            <ArtisanCard key={artisan.id} artisan={artisan} />
          ))}
        </div>
        
        <div className="text-center mt-12">
          <button className="btn-primary">Explore All Artisans</button>
        </div>
      </div>
    </section>
  )
}

export default FeaturedArtisans