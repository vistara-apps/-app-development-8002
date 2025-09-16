import React, { useState } from 'react'
import { BarChart3, Users, ShoppingBag, DollarSign, Plus, Edit, Eye } from 'lucide-react'
import Card from '../components/Card'
import Button from '../components/Button'
import { useApp } from '../context/AppContext'

export default function ArtisanDashboard() {
  const { state } = useApp()
  const [activeTab, setActiveTab] = useState('overview')

  // Mock analytics data
  const analytics = {
    totalViews: 1247,
    totalSales: 32,
    revenue: 2840,
    averageOrderValue: 88.75,
    monthlyData: [
      { month: 'Jan', sales: 8, revenue: 680 },
      { month: 'Feb', sales: 12, revenue: 1020 },
      { month: 'Mar', sales: 15, revenue: 1350 },
      { month: 'Apr', sales: 18, revenue: 1560 },
      { month: 'May', sales: 22, revenue: 1890 },
      { month: 'Jun', sales: 32, revenue: 2840 }
    ],
    topProducts: [
      { name: 'Handwoven Ceramic Bowl', views: 342, sales: 12 },
      { name: 'Hand-Blown Glass Vase', views: 287, sales: 8 },
      { name: 'Artisan Leather Journal', views: 198, sales: 6 }
    ]
  }

  const tabs = [
    { id: 'overview', name: 'Overview', icon: BarChart3 },
    { id: 'products', name: 'Products', icon: ShoppingBag },
    { id: 'analytics', name: 'Analytics', icon: Users }
  ]

  return (
    <div className="container py-6 sm:py-8">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between mb-8">
        <div>
          <h1 className="text-3xl font-bold text-text-primary mb-2">Artisan Dashboard</h1>
          <p className="text-text-secondary">Manage your studio and track performance</p>
        </div>
        <Button className="mt-4 sm:mt-0">
          <Plus className="w-4 h-4 mr-2" />
          Add Product
        </Button>
      </div>

      {/* Tabs */}
      <div className="flex space-x-1 mb-8 bg-gray-100 rounded-lg p-1">
        {tabs.map((tab) => {
          const Icon = tab.icon
          return (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`flex-1 flex items-center justify-center px-4 py-2 rounded-md text-sm font-medium transition-colors ${
                activeTab === tab.id
                  ? 'bg-white text-accent shadow-sm'
                  : 'text-text-secondary hover:text-text-primary'
              }`}
            >
              <Icon className="w-4 h-4 mr-2" />
              {tab.name}
            </button>
          )
        })}
      </div>

      {/* Overview Tab */}
      {activeTab === 'overview' && (
        <div className="space-y-8">
          {/* Stats Cards */}
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
            <Card variant="stat">
              <div className="flex items-center justify-center w-12 h-12 bg-accent/10 rounded-lg mx-auto mb-4">
                <Eye className="w-6 h-6 text-accent" />
              </div>
              <div className="text-2xl font-bold text-text-primary mb-1">{analytics.totalViews}</div>
              <div className="text-sm text-text-secondary">Total Views</div>
            </Card>

            <Card variant="stat">
              <div className="flex items-center justify-center w-12 h-12 bg-green-100 rounded-lg mx-auto mb-4">
                <ShoppingBag className="w-6 h-6 text-green-600" />
              </div>
              <div className="text-2xl font-bold text-text-primary mb-1">{analytics.totalSales}</div>
              <div className="text-sm text-text-secondary">Total Sales</div>
            </Card>

            <Card variant="stat">
              <div className="flex items-center justify-center w-12 h-12 bg-blue-100 rounded-lg mx-auto mb-4">
                <DollarSign className="w-6 h-6 text-blue-600" />
              </div>
              <div className="text-2xl font-bold text-text-primary mb-1">${analytics.revenue}</div>
              <div className="text-sm text-text-secondary">Revenue</div>
            </Card>

            <Card variant="stat">
              <div className="flex items-center justify-center w-12 h-12 bg-purple-100 rounded-lg mx-auto mb-4">
                <BarChart3 className="w-6 h-6 text-purple-600" />
              </div>
              <div className="text-2xl font-bold text-text-primary mb-1">${analytics.averageOrderValue}</div>
              <div className="text-sm text-text-secondary">Avg Order</div>
            </Card>
          </div>

          {/* Recent Activity */}
          <Card className="p-6">
            <h2 className="text-lg font-semibold text-text-primary mb-4">Recent Activity</h2>
            <div className="space-y-4">
              <div className="flex items-center justify-between py-3 border-b border-gray-100 last:border-b-0">
                <div>
                  <div className="font-medium text-text-primary">New order received</div>
                  <div className="text-sm text-text-secondary">Handwoven Ceramic Bowl - $45</div>
                </div>
                <div className="text-sm text-text-secondary">2 hours ago</div>
              </div>
              <div className="flex items-center justify-between py-3 border-b border-gray-100 last:border-b-0">
                <div>
                  <div className="font-medium text-text-primary">Product viewed</div>
                  <div className="text-sm text-text-secondary">Glass Vase viewed 15 times today</div>
                </div>
                <div className="text-sm text-text-secondary">1 day ago</div>
              </div>
            </div>
          </Card>
        </div>
      )}

      {/* Products Tab */}
      {activeTab === 'products' && (
        <div className="space-y-6">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {state.products.filter(p => p.artisanId === 1).map((product) => (
              <Card key={product.id} className="overflow-hidden">
                <img 
                  src={product.images[0]} 
                  alt={product.name}
                  className="w-full h-48 object-cover"
                />
                <div className="p-4">
                  <div className="flex items-start justify-between mb-2">
                    <h3 className="font-semibold text-text-primary">{product.name}</h3>
                    <span className="text-accent font-bold">${product.price}</span>
                  </div>
                  <p className="text-sm text-text-secondary mb-4">
                    {product.inventory} in stock
                  </p>
                  <div className="flex space-x-2">
                    <Button variant="outline" size="sm" className="flex-1">
                      <Edit className="w-4 h-4 mr-2" />
                      Edit
                    </Button>
                    <Button variant="outline" size="sm" className="flex-1">
                      <Eye className="w-4 h-4 mr-2" />
                      View
                    </Button>
                  </div>
                </div>
              </Card>
            ))}
          </div>
        </div>
      )}

      {/* Analytics Tab */}
      {activeTab === 'analytics' && (
        <div className="space-y-8">
          {/* Monthly Performance */}
          <Card className="p-6">
            <h2 className="text-lg font-semibold text-text-primary mb-6">Monthly Performance</h2>
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
              <div>
                <h3 className="text-md font-medium text-text-primary mb-4">Sales Trend</h3>
                <div className="space-y-3">
                  {analytics.monthlyData.slice(-6).map((data) => (
                    <div key={data.month} className="flex items-center justify-between">
                      <span className="text-sm text-text-secondary">{data.month}</span>
                      <div className="flex items-center space-x-3">
                        <div className="w-20 bg-gray-200 rounded-full h-2">
                          <div 
                            className="bg-accent h-2 rounded-full" 
                            style={{ width: `${(data.sales / 35) * 100}%` }}
                          />
                        </div>
                        <span className="text-sm font-medium text-text-primary w-8">{data.sales}</span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <div>
                <h3 className="text-md font-medium text-text-primary mb-4">Top Products</h3>
                <div className="space-y-3">
                  {analytics.topProducts.map((product, index) => (
                    <div key={product.name} className="flex items-center justify-between">
                      <div>
                        <div className="text-sm font-medium text-text-primary">{product.name}</div>
                        <div className="text-xs text-text-secondary">{product.views} views</div>
                      </div>
                      <span className="text-sm font-medium text-accent">{product.sales} sales</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </Card>

          {/* Customer Demographics */}
          <Card className="p-6">
            <h2 className="text-lg font-semibold text-text-primary mb-6">Customer Insights</h2>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 text-center">
              <div>
                <div className="text-2xl font-bold text-text-primary mb-2">68%</div>
                <div className="text-sm text-text-secondary">Return Customers</div>
              </div>
              <div>
                <div className="text-2xl font-bold text-text-primary mb-2">Portland</div>
                <div className="text-sm text-text-secondary">Top Location</div>
              </div>
              <div>
                <div className="text-2xl font-bold text-text-primary mb-2">4.8★</div>
                <div className="text-sm text-text-secondary">Avg Rating</div>
              </div>
            </div>
          </Card>
        </div>
      )}
    </div>
  )
}