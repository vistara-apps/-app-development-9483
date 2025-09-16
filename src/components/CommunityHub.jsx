import React, { useState } from 'react'
import { Calendar, MapPin, Users, MessageCircle, Heart, Share2 } from 'lucide-react'

const events = [
  {
    id: 1,
    title: "Pottery Workshop with Maya Chen",
    date: "Dec 15, 2024",
    time: "2:00 PM - 5:00 PM",
    location: "Portland Community Arts Center",
    attendees: 12,
    maxAttendees: 15,
    type: "Workshop",
    artisan: "Maya Chen",
    image: "bg-gradient-to-br from-amber-100 to-amber-200"
  },
  {
    id: 2,
    title: "Holiday Artisan Market",
    date: "Dec 20, 2024",
    time: "10:00 AM - 6:00 PM",
    location: "Seattle Center",
    attendees: 89,
    maxAttendees: 200,
    type: "Market",
    artisan: "Multiple Artisans",
    image: "bg-gradient-to-br from-emerald-100 to-emerald-200"
  },
  {
    id: 3,
    title: "Jewelry Making Masterclass",
    date: "Dec 22, 2024",
    time: "1:00 PM - 4:00 PM",
    location: "Austin Maker Space",
    attendees: 8,
    maxAttendees: 10,
    type: "Masterclass",
    artisan: "Elena Rodriguez",
    image: "bg-gradient-to-br from-rose-100 to-rose-200"
  }
]

const posts = [
  {
    id: 1,
    author: "Sarah M.",
    avatar: "SM",
    content: "Just received my December box and I'm absolutely in love with the ceramic bowl from Maya! The craftsmanship is incredible. 💕",
    likes: 24,
    comments: 5,
    timeAgo: "2 hours ago",
    images: ["bg-gradient-to-br from-amber-100 to-amber-200"]
  },
  {
    id: 2,
    author: "Alex D.",
    avatar: "AD",
    content: "Anyone else going to the Holiday Artisan Market this weekend? Would love to meet up with fellow subscribers!",
    likes: 18,
    comments: 12,
    timeAgo: "5 hours ago",
    images: []
  },
  {
    id: 3,
    author: "Maya Chen",
    avatar: "MC",
    content: "Behind the scenes of creating this month's featured pieces. Each bowl takes 3 days to complete from start to finish! 🏺",
    likes: 156,
    comments: 23,
    timeAgo: "1 day ago",
    images: ["bg-gradient-to-br from-blue-100 to-blue-200", "bg-gradient-to-br from-green-100 to-green-200"],
    isArtisan: true
  }
]

const EventCard = ({ event }) => (
  <div className="card">
    <div className={`aspect-video ${event.image} rounded-lg mb-4 flex items-center justify-center`}>
      <Calendar className="w-8 h-8 text-white/80" />
    </div>
    
    <div className="space-y-3">
      <div className="flex items-start justify-between">
        <div>
          <span className="inline-block bg-accent/10 text-accent px-2 py-1 rounded-md text-xs font-medium mb-2">
            {event.type}
          </span>
          <h3 className="font-semibold text-text-primary text-sm">{event.title}</h3>
        </div>
      </div>
      
      <div className="space-y-2 text-xs text-text-secondary">
        <div className="flex items-center space-x-1">
          <Calendar className="w-3 h-3" />
          <span>{event.date} • {event.time}</span>
        </div>
        <div className="flex items-center space-x-1">
          <MapPin className="w-3 h-3" />
          <span>{event.location}</span>
        </div>
        <div className="flex items-center space-x-1">
          <Users className="w-3 h-3" />
          <span>{event.attendees}/{event.maxAttendees} attending</span>
        </div>
      </div>
      
      <div className="pt-2">
        <button className="w-full btn-secondary text-xs py-2">Join Event</button>
      </div>
    </div>
  </div>
)

const PostCard = ({ post }) => (
  <div className="card">
    <div className="flex items-start space-x-3 mb-3">
      <div className={`w-10 h-10 rounded-full flex items-center justify-center text-white text-sm font-medium ${
        post.isArtisan ? 'bg-accent' : 'bg-primary'
      }`}>
        {post.avatar}
      </div>
      <div className="flex-1">
        <div className="flex items-center space-x-2">
          <span className="font-medium text-text-primary text-sm">{post.author}</span>
          {post.isArtisan && (
            <span className="bg-accent/10 text-accent px-2 py-0.5 rounded-full text-xs">
              Artisan
            </span>
          )}
        </div>
        <span className="text-xs text-text-secondary">{post.timeAgo}</span>
      </div>
    </div>
    
    <p className="text-sm text-text-secondary mb-3">{post.content}</p>
    
    {post.images.length > 0 && (
      <div className={`grid gap-2 mb-3 ${post.images.length > 1 ? 'grid-cols-2' : ''}`}>
        {post.images.map((image, index) => (
          <div key={index} className={`aspect-square ${image} rounded-lg`}></div>
        ))}
      </div>
    )}
    
    <div className="flex items-center justify-between pt-3 border-t border-secondary/20">
      <button className="flex items-center space-x-1 text-text-secondary hover:text-accent transition-colors">
        <Heart className="w-4 h-4" />
        <span className="text-sm">{post.likes}</span>
      </button>
      <button className="flex items-center space-x-1 text-text-secondary hover:text-primary transition-colors">
        <MessageCircle className="w-4 h-4" />
        <span className="text-sm">{post.comments}</span>
      </button>
      <button className="text-text-secondary hover:text-text-primary transition-colors">
        <Share2 className="w-4 h-4" />
      </button>
    </div>
  </div>
)

const CommunityHub = () => {
  const [activeTab, setActiveTab] = useState('posts')

  return (
    <section className="py-12 sm:py-16 bg-surface">
      <div className="container">
        <div className="text-center mb-12">
          <h2 className="text-3xl sm:text-4xl font-bold text-text-primary mb-4">
            Community Hub
          </h2>
          <p className="text-lg text-text-secondary max-w-2xl mx-auto">
            Connect with fellow artisan enthusiasts, discover local events, and share your 
            latest finds with the community.
          </p>
        </div>
        
        <div className="max-w-4xl mx-auto">
          <div className="flex space-x-1 bg-bg rounded-lg p-1 mb-8">
            <button 
              onClick={() => setActiveTab('posts')}
              className={`flex-1 py-2 px-4 rounded-md text-sm font-medium transition-all ${
                activeTab === 'posts' 
                  ? 'bg-surface text-text-primary shadow-sm' 
                  : 'text-text-secondary hover:text-text-primary'
              }`}
            >
              Community Posts
            </button>
            <button 
              onClick={() => setActiveTab('events')}
              className={`flex-1 py-2 px-4 rounded-md text-sm font-medium transition-all ${
                activeTab === 'events' 
                  ? 'bg-surface text-text-primary shadow-sm' 
                  : 'text-text-secondary hover:text-text-primary'
              }`}
            >
              Local Events
            </button>
          </div>
          
          {activeTab === 'posts' && (
            <div className="space-y-6">
              {posts.map(post => (
                <PostCard key={post.id} post={post} />
              ))}
            </div>
          )}
          
          {activeTab === 'events' && (
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {events.map(event => (
                <EventCard key={event.id} event={event} />
              ))}
            </div>
          )}
          
          <div className="text-center mt-12">
            <button className="btn-primary">Join Our Community</button>
          </div>
        </div>
      </div>
    </section>
  )
}

export default CommunityHub