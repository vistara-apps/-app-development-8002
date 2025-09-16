import React, { useState } from 'react'
import { BarChart3, TrendingUp, Users, Eye, ShoppingBag, Plus } from 'lucide-react'

const ArtisanDashboard = () => {
  const [activeTab, setActiveTab] = useState('overview')

  const stats = [
    {
      label: 'Total Views',
      value: '2,847',
      change: '+12%',
      icon: Eye,
      color: 'text-blue-600'
    },
    {
      label: 'Sales This Month',
      value: '$1,450',
      change: '+8%',
      icon: ShoppingBag,
      color: 'text-green-600'
    },
    {
      label: 'Total Customers',
      value: '156',
      change: '+24%',
      icon: Users,
      color: 'text-purple-600'
    },
    {
      label: 'Conversion Rate',
      value: '3.2%',
      change: '+1.2%',
      icon: TrendingUp,
      color: 'text-accent'
    }
  ]

  const recentOrders = [
    { id: '001', customer: 'Sarah Johnson', product: 'Hand-thrown Ceramic Mug', amount: '$45', status: 'Pending Pickup' },
    { id: '002', customer: 'Mike Chen', product: 'Wooden Cutting Board', amount: '$85', status: 'Completed' },
    { id: '003', customer: 'Emma Davis', product: 'Ceramic Vase Set', amount: '$120', status: 'In Progress' }
  ]

  const topProducts = [
    { name: 'Hand-thrown Ceramic Mug', views: 234, sales: 12 },
    { name: 'Wooden Cutting Board', views: 189, sales: 8 },
    { name: 'Ceramic Vase Set', views: 156, sales: 6 }
  ]

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl sm:text-3xl font-bold text-primary">Artisan Dashboard</h1>
          <p className="text-text-secondary mt-1">Manage your studio and track performance</p>
        </div>
        <button className="btn-primary flex items-center space-x-2 w-fit">
          <Plus className="w-4 h-4" />
          <span>Add Product</span>
        </button>
      </div>

      {/* Tabs */}
      <div className="border-b border-gray-200">
        <nav className="flex space-x-8 overflow-x-auto">
          {['overview', 'products', 'orders', 'analytics'].map(tab => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`py-2 px-1 border-b-2 font-medium text-sm capitalize whitespace-nowrap ${
                activeTab === tab
                  ? 'border-accent text-accent'
                  : 'border-transparent text-text-secondary hover:text-primary'
              }`}
            >
              {tab}
            </button>
          ))}
        </nav>
      </div>

      {/* Overview Tab */}
      {activeTab === 'overview' && (
        <div className="space-y-6">
          {/* Stats Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {stats.map((stat) => {
              const IconComponent = stat.icon
              return (
                <div key={stat.label} className="card p-4 sm:p-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-text-secondary text-xs sm:text-sm font-medium">{stat.label}</p>
                      <p className="text-xl sm:text-2xl font-bold text-primary mt-1">{stat.value}</p>
                      <p className="text-green-600 text-xs sm:text-sm font-medium">{stat.change}</p>
                    </div>
                    <IconComponent className={`w-6 h-6 sm:w-8 sm:h-8 ${stat.color}`} />
                  </div>
                </div>
              )
            })}
          </div>

          {/* Recent Orders */}
          <div className="card p-4 sm:p-6">
            <h3 className="text-lg font-semibold text-primary mb-4">Recent Orders</h3>
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="border-b border-gray-100">
                    <th className="text-left py-2 text-sm font-medium text-text-secondary">Order</th>
                    <th className="text-left py-2 text-sm font-medium text-text-secondary">Customer</th>
                    <th className="text-left py-2 text-sm font-medium text-text-secondary hidden sm:table-cell">Product</th>
                    <th className="text-left py-2 text-sm font-medium text-text-secondary">Amount</th>
                    <th className="text-left py-2 text-sm font-medium text-text-secondary">Status</th>
                  </tr>
                </thead>
                <tbody>
                  {recentOrders.map((order) => (
                    <tr key={order.id} className="border-b border-gray-50">
                      <td className="py-3 text-sm">#{order.id}</td>
                      <td className="py-3 text-sm font-medium">{order.customer}</td>
                      <td className="py-3 text-sm text-text-secondary hidden sm:table-cell">{order.product}</td>
                      <td className="py-3 text-sm font-medium">{order.amount}</td>
                      <td className="py-3">
                        <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                          order.status === 'Completed' ? 'bg-green-100 text-green-800' :
                          order.status === 'Pending Pickup' ? 'bg-yellow-100 text-yellow-800' :
                          'bg-blue-100 text-blue-800'
                        }`}>
                          {order.status}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          {/* Top Products */}
          <div className="card p-4 sm:p-6">
            <h3 className="text-lg font-semibold text-primary mb-4">Top Performing Products</h3>
            <div className="space-y-4">
              {topProducts.map((product, index) => (
                <div key={product.name} className="flex items-center justify-between py-2">
                  <div className="flex items-center space-x-3">
                    <span className="w-6 h-6 bg-accent/10 text-accent rounded-full flex items-center justify-center text-sm font-medium">
                      {index + 1}
                    </span>
                    <span className="font-medium text-sm sm:text-base">{product.name}</span>
                  </div>
                  <div className="flex items-center space-x-4 text-sm text-text-secondary">
                    <span>{product.views} views</span>
                    <span className="font-medium text-accent">{product.sales} sales</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* Other tabs would be implemented similarly */}
      {activeTab !== 'overview' && (
        <div className="card p-8 text-center">
          <h3 className="text-lg font-semibold text-primary mb-2">
            {activeTab.charAt(0).toUpperCase() + activeTab.slice(1)} Section
          </h3>
          <p className="text-text-secondary">
            This section is under development. Coming soon!
          </p>
        </div>
      )}
    </div>
  )
}

export default ArtisanDashboard