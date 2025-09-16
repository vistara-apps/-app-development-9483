import React, { useState } from 'react'
import { 
  ArrowLeft, Plus, Edit, Eye, Package, DollarSign, 
  TrendingUp, Users, Bell, Settings, Upload, Save 
} from 'lucide-react'

const ArtisanDashboard = ({ onBack }) => {
  const [activeTab, setActiveTab] = useState('overview')
  const [showAddProduct, setShowAddProduct] = useState(false)

  const stats = [
    { label: 'Total Sales', value: '$2,847', change: '+12%', icon: DollarSign },
    { label: 'Products Sold', value: '89', change: '+8%', icon: Package },
    { label: 'Profile Views', value: '1,234', change: '+23%', icon: Eye },
    { label: 'Followers', value: '456', change: '+15%', icon: Users }
  ]

  const products = [
    { 
      id: 1, 
      name: 'Handcrafted Ceramic Bowl', 
      price: 45, 
      stock: 8, 
      sold: 23, 
      status: 'active',
      image: 'bg-gradient-to-br from-amber-100 to-amber-200'
    },
    { 
      id: 2, 
      name: 'Artisan Tea Set', 
      price: 120, 
      stock: 3, 
      sold: 12, 
      status: 'active',
      image: 'bg-gradient-to-br from-blue-100 to-blue-200'
    },
    { 
      id: 3, 
      name: 'Ceramic Planter Collection', 
      price: 65, 
      stock: 0, 
      sold: 18, 
      status: 'out_of_stock',
      image: 'bg-gradient-to-br from-green-100 to-green-200'
    }
  ]

  const orders = [
    { id: 'ORD-001', customer: 'Sarah M.', product: 'Ceramic Bowl', amount: 45, status: 'shipped', date: '2024-12-10' },
    { id: 'ORD-002', customer: 'Alex D.', product: 'Tea Set', amount: 120, status: 'processing', date: '2024-12-09' },
    { id: 'ORD-003', customer: 'Emma L.', product: 'Planter', amount: 65, status: 'delivered', date: '2024-12-08' }
  ]

  const StatCard = ({ stat }) => (
    <div className="card">
      <div className="flex items-center justify-between">
        <div>
          <p className="text-text-secondary text-sm">{stat.label}</p>
          <p className="text-2xl font-bold text-text-primary">{stat.value}</p>
          <p className="text-accent text-sm font-medium">{stat.change} this month</p>
        </div>
        <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center">
          <stat.icon className="w-6 h-6 text-primary" />
        </div>
      </div>
    </div>
  )

  const ProductCard = ({ product }) => (
    <div className="card">
      <div className="flex space-x-4">
        <div className={`w-16 h-16 ${product.image} rounded-lg flex-shrink-0`}></div>
        <div className="flex-1 min-w-0">
          <h3 className="font-medium text-text-primary truncate">{product.name}</h3>
          <p className="text-text-secondary text-sm">${product.price}</p>
          <div className="flex items-center space-x-4 mt-2 text-sm">
            <span className="text-text-secondary">Stock: {product.stock}</span>
            <span className="text-text-secondary">Sold: {product.sold}</span>
            <span className={`px-2 py-1 rounded-full text-xs ${
              product.status === 'active' 
                ? 'bg-green-100 text-green-800' 
                : 'bg-red-100 text-red-800'
            }`}>
              {product.status === 'active' ? 'Active' : 'Out of Stock'}
            </span>
          </div>
        </div>
        <div className="flex flex-col space-y-2">
          <button className="p-2 text-text-secondary hover:text-primary transition-colors">
            <Edit className="w-4 h-4" />
          </button>
          <button className="p-2 text-text-secondary hover:text-primary transition-colors">
            <Eye className="w-4 h-4" />
          </button>
        </div>
      </div>
    </div>
  )

  const AddProductModal = () => (
    <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-50 p-4">
      <div className="bg-surface rounded-xl shadow-modal w-full max-w-2xl max-h-[90vh] overflow-y-auto">
        <div className="p-6 border-b border-secondary/20">
          <div className="flex items-center justify-between">
            <h2 className="text-xl font-bold text-text-primary">Add New Product</h2>
            <button 
              onClick={() => setShowAddProduct(false)}
              className="p-2 text-text-secondary hover:text-text-primary transition-colors"
            >
              ✕
            </button>
          </div>
        </div>

        <div className="p-6 space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-text-primary mb-2">
                  Product Name *
                </label>
                <input
                  type="text"
                  className="w-full px-4 py-3 border border-secondary/30 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent"
                  placeholder="Enter product name"
                />
              </div>
              
              <div>
                <label className="block text-sm font-medium text-text-primary mb-2">
                  Description *
                </label>
                <textarea
                  rows={4}
                  className="w-full px-4 py-3 border border-secondary/30 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent"
                  placeholder="Describe your product..."
                />
              </div>
              
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-text-primary mb-2">
                    Price *
                  </label>
                  <input
                    type="number"
                    className="w-full px-4 py-3 border border-secondary/30 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent"
                    placeholder="0.00"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-text-primary mb-2">
                    Stock Quantity *
                  </label>
                  <input
                    type="number"
                    className="w-full px-4 py-3 border border-secondary/30 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent"
                    placeholder="0"
                  />
                </div>
              </div>
            </div>
            
            <div>
              <label className="block text-sm font-medium text-text-primary mb-2">
                Product Images *
              </label>
              <div className="border-2 border-dashed border-secondary/30 rounded-lg p-8 text-center">
                <Upload className="w-8 h-8 text-text-secondary mx-auto mb-2" />
                <p className="text-text-secondary text-sm">
                  Drag & drop images here or <span className="text-primary cursor-pointer">browse</span>
                </p>
                <p className="text-xs text-text-secondary mt-1">
                  Up to 5 images, max 2MB each
                </p>
              </div>
            </div>
          </div>
        </div>

        <div className="p-6 border-t border-secondary/20 flex justify-end space-x-4">
          <button 
            onClick={() => setShowAddProduct(false)}
            className="btn-secondary"
          >
            Cancel
          </button>
          <button className="btn-primary flex items-center space-x-2">
            <Save className="w-4 h-4" />
            <span>Save Product</span>
          </button>
        </div>
      </div>
    </div>
  )

  return (
    <div className="min-h-screen bg-bg">
      {/* Header */}
      <div className="bg-surface shadow-card">
        <div className="container py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-4">
              <button 
                onClick={onBack}
                className="p-2 text-text-secondary hover:text-text-primary transition-colors"
              >
                <ArrowLeft className="w-5 h-5" />
              </button>
              <div>
                <h1 className="text-2xl font-bold text-text-primary">Artisan Dashboard</h1>
                <p className="text-text-secondary">Welcome back, Maya Chen</p>
              </div>
            </div>
            <div className="flex items-center space-x-4">
              <button className="p-2 text-text-secondary hover:text-text-primary transition-colors relative">
                <Bell className="w-5 h-5" />
                <span className="absolute -top-1 -right-1 w-3 h-3 bg-accent rounded-full"></span>
              </button>
              <button className="p-2 text-text-secondary hover:text-text-primary transition-colors">
                <Settings className="w-5 h-5" />
              </button>
            </div>
          </div>
        </div>
      </div>

      <div className="container py-8">
        {/* Navigation Tabs */}
        <div className="flex space-x-1 bg-surface rounded-lg p-1 mb-8 overflow-x-auto">
          {[
            { id: 'overview', label: 'Overview' },
            { id: 'products', label: 'Products' },
            { id: 'orders', label: 'Orders' },
            { id: 'analytics', label: 'Analytics' },
            { id: 'profile', label: 'Profile' }
          ].map(tab => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`px-4 py-2 rounded-md text-sm font-medium transition-all whitespace-nowrap ${
                activeTab === tab.id
                  ? 'bg-primary text-white'
                  : 'text-text-secondary hover:text-text-primary hover:bg-bg'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {/* Overview Tab */}
        {activeTab === 'overview' && (
          <div className="space-y-8">
            {/* Stats Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {stats.map((stat, index) => (
                <StatCard key={index} stat={stat} />
              ))}
            </div>

            {/* Quick Actions */}
            <div className="card">
              <h2 className="text-xl font-semibold text-text-primary mb-4">Quick Actions</h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                <button 
                  onClick={() => setShowAddProduct(true)}
                  className="btn-primary flex items-center justify-center space-x-2"
                >
                  <Plus className="w-4 h-4" />
                  <span>Add Product</span>
                </button>
                <button className="btn-secondary flex items-center justify-center space-x-2">
                  <TrendingUp className="w-4 h-4" />
                  <span>View Analytics</span>
                </button>
                <button className="btn-secondary flex items-center justify-center space-x-2">
                  <Edit className="w-4 h-4" />
                  <span>Edit Profile</span>
                </button>
                <button className="btn-secondary flex items-center justify-center space-x-2">
                  <Package className="w-4 h-4" />
                  <span>Manage Orders</span>
                </button>
              </div>
            </div>

            {/* Recent Activity */}
            <div className="grid lg:grid-cols-2 gap-8">
              <div className="card">
                <h3 className="text-lg font-semibold text-text-primary mb-4">Recent Orders</h3>
                <div className="space-y-3">
                  {orders.slice(0, 3).map(order => (
                    <div key={order.id} className="flex items-center justify-between p-3 bg-bg rounded-lg">
                      <div>
                        <p className="font-medium text-text-primary text-sm">{order.id}</p>
                        <p className="text-text-secondary text-xs">{order.customer} • {order.product}</p>
                      </div>
                      <div className="text-right">
                        <p className="font-medium text-text-primary text-sm">${order.amount}</p>
                        <span className={`text-xs px-2 py-1 rounded-full ${
                          order.status === 'delivered' ? 'bg-green-100 text-green-800' :
                          order.status === 'shipped' ? 'bg-blue-100 text-blue-800' :
                          'bg-yellow-100 text-yellow-800'
                        }`}>
                          {order.status}
                        </span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <div className="card">
                <h3 className="text-lg font-semibold text-text-primary mb-4">Top Products</h3>
                <div className="space-y-3">
                  {products.slice(0, 3).map(product => (
                    <div key={product.id} className="flex items-center space-x-3 p-3 bg-bg rounded-lg">
                      <div className={`w-10 h-10 ${product.image} rounded-lg flex-shrink-0`}></div>
                      <div className="flex-1 min-w-0">
                        <p className="font-medium text-text-primary text-sm truncate">{product.name}</p>
                        <p className="text-text-secondary text-xs">{product.sold} sold this month</p>
                      </div>
                      <p className="font-medium text-text-primary text-sm">${product.price}</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Products Tab */}
        {activeTab === 'products' && (
          <div className="space-y-6">
            <div className="flex items-center justify-between">
              <h2 className="text-2xl font-bold text-text-primary">Your Products</h2>
              <button 
                onClick={() => setShowAddProduct(true)}
                className="btn-primary flex items-center space-x-2"
              >
                <Plus className="w-4 h-4" />
                <span>Add Product</span>
              </button>
            </div>

            <div className="grid gap-6">
              {products.map(product => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          </div>
        )}

        {/* Orders Tab */}
        {activeTab === 'orders' && (
          <div className="space-y-6">
            <h2 className="text-2xl font-bold text-text-primary">Order Management</h2>
            
            <div className="card overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="border-b border-secondary/20">
                    <th className="text-left py-3 px-4 font-medium text-text-primary">Order ID</th>
                    <th className="text-left py-3 px-4 font-medium text-text-primary">Customer</th>
                    <th className="text-left py-3 px-4 font-medium text-text-primary">Product</th>
                    <th className="text-left py-3 px-4 font-medium text-text-primary">Amount</th>
                    <th className="text-left py-3 px-4 font-medium text-text-primary">Status</th>
                    <th className="text-left py-3 px-4 font-medium text-text-primary">Date</th>
                    <th className="text-left py-3 px-4 font-medium text-text-primary">Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {orders.map(order => (
                    <tr key={order.id} className="border-b border-secondary/10">
                      <td className="py-3 px-4 text-sm font-medium text-text-primary">{order.id}</td>
                      <td className="py-3 px-4 text-sm text-text-secondary">{order.customer}</td>
                      <td className="py-3 px-4 text-sm text-text-secondary">{order.product}</td>
                      <td className="py-3 px-4 text-sm font-medium text-text-primary">${order.amount}</td>
                      <td className="py-3 px-4">
                        <span className={`text-xs px-2 py-1 rounded-full ${
                          order.status === 'delivered' ? 'bg-green-100 text-green-800' :
                          order.status === 'shipped' ? 'bg-blue-100 text-blue-800' :
                          'bg-yellow-100 text-yellow-800'
                        }`}>
                          {order.status}
                        </span>
                      </td>
                      <td className="py-3 px-4 text-sm text-text-secondary">{order.date}</td>
                      <td className="py-3 px-4">
                        <button className="text-primary hover:text-primary/80 text-sm">
                          View Details
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* Analytics Tab */}
        {activeTab === 'analytics' && (
          <div className="space-y-6">
            <h2 className="text-2xl font-bold text-text-primary">Analytics & Insights</h2>
            
            <div className="grid lg:grid-cols-2 gap-6">
              <div className="card">
                <h3 className="text-lg font-semibold text-text-primary mb-4">Sales Overview</h3>
                <div className="aspect-video bg-bg rounded-lg flex items-center justify-center">
                  <p className="text-text-secondary">Sales chart would go here</p>
                </div>
              </div>
              
              <div className="card">
                <h3 className="text-lg font-semibold text-text-primary mb-4">Product Performance</h3>
                <div className="aspect-video bg-bg rounded-lg flex items-center justify-center">
                  <p className="text-text-secondary">Product performance chart would go here</p>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Profile Tab */}
        {activeTab === 'profile' && (
          <div className="space-y-6">
            <h2 className="text-2xl font-bold text-text-primary">Artisan Profile</h2>
            
            <div className="card">
              <div className="grid lg:grid-cols-2 gap-8">
                <div className="space-y-6">
                  <div>
                    <label className="block text-sm font-medium text-text-primary mb-2">
                      Artisan Name
                    </label>
                    <input
                      type="text"
                      defaultValue="Maya Chen"
                      className="w-full px-4 py-3 border border-secondary/30 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent"
                    />
                  </div>
                  
                  <div>
                    <label className="block text-sm font-medium text-text-primary mb-2">
                      Craft Specialty
                    </label>
                    <input
                      type="text"
                      defaultValue="Ceramic Artist"
                      className="w-full px-4 py-3 border border-secondary/30 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent"
                    />
                  </div>
                  
                  <div>
                    <label className="block text-sm font-medium text-text-primary mb-2">
                      Location
                    </label>
                    <input
                      type="text"
                      defaultValue="Portland, OR"
                      className="w-full px-4 py-3 border border-secondary/30 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent"
                    />
                  </div>
                  
                  <div>
                    <label className="block text-sm font-medium text-text-primary mb-2">
                      Your Story
                    </label>
                    <textarea
                      rows={6}
                      defaultValue="Creating mindful ceramics inspired by Japanese minimalism and Pacific Northwest nature. Each piece is thoughtfully crafted to bring beauty and function to everyday moments."
                      className="w-full px-4 py-3 border border-secondary/30 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent"
                    />
                  </div>
                </div>
                
                <div className="space-y-6">
                  <div>
                    <label className="block text-sm font-medium text-text-primary mb-2">
                      Profile Image
                    </label>
                    <div className="flex items-center space-x-4">
                      <div className="w-20 h-20 bg-gradient-to-br from-amber-100 to-amber-200 rounded-full flex items-center justify-center">
                        <span className="text-2xl">👤</span>
                      </div>
                      <button className="btn-secondary text-sm">
                        Change Image
                      </button>
                    </div>
                  </div>
                  
                  <div>
                    <label className="block text-sm font-medium text-text-primary mb-2">
                      Gallery Images
                    </label>
                    <div className="grid grid-cols-3 gap-2">
                      {[1, 2, 3, 4, 5, 6].map(i => (
                        <div key={i} className="aspect-square bg-bg rounded-lg border-2 border-dashed border-secondary/30 flex items-center justify-center">
                          <Plus className="w-6 h-6 text-text-secondary" />
                        </div>
                      ))}
                    </div>
                  </div>
                  
                  <button className="w-full btn-primary">
                    Save Profile Changes
                  </button>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>

      {showAddProduct && <AddProductModal />}
    </div>
  )
}

export default ArtisanDashboard