
'use client'

import { useState, useEffect } from 'react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import {
  BarChart,
  Bar,
  LineChart,
  Line,
  PieChart,
  Pie,
  Cell,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Legend
} from 'recharts'
import {
  Package,
  TrendingUp,
  Users,
  DollarSign,
  AlertTriangle,
  ShoppingCart,
  UserCheck,
  MapPin,
  Activity,
  Eye
} from 'lucide-react'
import Link from 'next/link'

interface DashboardStats {
  totalRevenue: number
  totalSales: number
  totalProducts: number
  lowStockCount: number
  activeWorkers: number
  totalCustomers: number
  salesByChannel: {
    channel: string
    total: number
    count: number
  }[]
  salesTrend: {
    date: string
    sales: number
    revenue: number
  }[]
  topProducts: {
    name: string
    quantity: number
    revenue: number
  }[]
  recentSales: {
    id: string
    saleNumber: string
    customerName: string
    total: number
    channel: string
    date: string
  }[]
}

export function DashboardOverview() {
  const [stats, setStats] = useState<DashboardStats | null>(null)
  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    const fetchStats = async () => {
      try {
        const response = await fetch('/api/dashboard/stats')
        if (response?.ok) {
          const data = await response?.json()
          setStats(data)
        }
      } catch (error) {
        console.error('Failed to fetch dashboard stats:', error)
      } finally {
        setIsLoading(false)
      }
    }

    fetchStats()
  }, [])

  if (isLoading) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
      </div>
    )
  }

  const channelColors = {
    STORE: '#60B5FF',
    STALL: '#FF9149', 
    CHAIN_STORE: '#FF9898'
  }

  return (
    <div className="space-y-6">
      {/* Key Metrics */}
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
        <Card className="hover:shadow-lg transition-shadow">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Revenue</CardTitle>
            <DollarSign className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">${stats?.totalRevenue?.toLocaleString() ?? '0'}</div>
            <p className="text-xs text-muted-foreground">
              +12.5% from last month
            </p>
          </CardContent>
        </Card>
        <Card className="hover:shadow-lg transition-shadow">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Sales</CardTitle>
            <ShoppingCart className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{stats?.totalSales?.toLocaleString() ?? '0'}</div>
            <p className="text-xs text-muted-foreground">
              +8.2% from last month
            </p>
          </CardContent>
        </Card>
        <Card className="hover:shadow-lg transition-shadow">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Products</CardTitle>
            <Package className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{stats?.totalProducts ?? '0'}</div>
            <p className="text-xs text-muted-foreground">
              {stats?.lowStockCount ?? 0} low stock items
            </p>
          </CardContent>
        </Card>
        <Card className="hover:shadow-lg transition-shadow">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Active Workers</CardTitle>
            <UserCheck className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{stats?.activeWorkers ?? '0'}</div>
            <p className="text-xs text-muted-foreground">
              {stats?.totalCustomers ?? 0} total customers
            </p>
          </CardContent>
        </Card>
      </div>

      {/* Charts Row */}
      <div className="grid gap-6 lg:grid-cols-2">
        {/* Sales by Channel */}
        <Card className="hover:shadow-lg transition-shadow">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <TrendingUp className="h-5 w-5" />
              Sales by Channel
            </CardTitle>
            <CardDescription>Revenue distribution across sales channels</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="h-80">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={stats?.salesByChannel}
                    dataKey="total"
                    nameKey="channel"
                    cx="50%"
                    cy="50%"
                    outerRadius={80}
                    label={({ channel, total }) => `${channel}: $${total?.toLocaleString()}`}
                  >
                    {stats?.salesByChannel?.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={channelColors[entry?.channel as keyof typeof channelColors] || '#8884d8'} />
                    ))}
                  </Pie>
                  <Tooltip 
                    formatter={(value: number) => [`$${value?.toLocaleString()}`, 'Revenue']}
                    wrapperStyle={{ fontSize: 11 }}
                  />
                  <Legend 
                    wrapperStyle={{ fontSize: 11 }}
                    verticalAlign="top"
                  />
                </PieChart>
              </ResponsiveContainer>
            </div>
          </CardContent>
        </Card>

        {/* Sales Trend */}
        <Card className="hover:shadow-lg transition-shadow">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Activity className="h-5 w-5" />
              Sales Trend
            </CardTitle>
            <CardDescription>Daily sales performance over time</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="h-80">
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={stats?.salesTrend} margin={{ top: 5, right: 30, left: 20, bottom: 5 }}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis 
                    dataKey="date" 
                    tickLine={false}
                    tick={{ fontSize: 10 }}
                    interval="preserveStartEnd"
                  />
                  <YAxis 
                    tickLine={false}
                    tick={{ fontSize: 10 }}
                    label={{ value: 'Revenue ($)', angle: -90, position: 'insideLeft', style: { textAnchor: 'middle', fontSize: 11 } }}
                  />
                  <Tooltip 
                    formatter={(value: number) => [`$${value?.toLocaleString()}`, 'Revenue']}
                    wrapperStyle={{ fontSize: 11 }}
                  />
                  <Line 
                    type="monotone" 
                    dataKey="revenue" 
                    stroke="#60B5FF" 
                    strokeWidth={2}
                    dot={{ fill: '#60B5FF', strokeWidth: 2, r: 4 }}
                    activeDot={{ r: 6 }}
                  />
                </LineChart>
              </ResponsiveContainer>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Top Products and Recent Sales */}
      <div className="grid gap-6 lg:grid-cols-2">
        {/* Top Products */}
        <Card className="hover:shadow-lg transition-shadow">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Package className="h-5 w-5" />
              Top Products
            </CardTitle>
            <CardDescription>Best performing products by revenue</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="h-80">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={stats?.topProducts} margin={{ top: 20, right: 30, left: 20, bottom: 60 }}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis 
                    dataKey="name" 
                    tickLine={false}
                    tick={{ fontSize: 10 }}
                    angle={-45}
                    textAnchor="end"
                    height={60}
                    interval={0}
                  />
                  <YAxis 
                    tickLine={false}
                    tick={{ fontSize: 10 }}
                    label={{ value: 'Revenue ($)', angle: -90, position: 'insideLeft', style: { textAnchor: 'middle', fontSize: 11 } }}
                  />
                  <Tooltip 
                    formatter={(value: number) => [`$${value?.toLocaleString()}`, 'Revenue']}
                    wrapperStyle={{ fontSize: 11 }}
                  />
                  <Bar 
                    dataKey="revenue" 
                    fill="#FF9149"
                    radius={[4, 4, 0, 0]}
                  />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </CardContent>
        </Card>

        {/* Recent Sales */}
        <Card className="hover:shadow-lg transition-shadow">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <ShoppingCart className="h-5 w-5" />
              Recent Sales
            </CardTitle>
            <CardDescription>Latest transactions</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4 max-h-80 overflow-y-auto">
              {stats?.recentSales?.map((sale) => (
                <div key={sale?.id} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors">
                  <div>
                    <p className="font-medium text-sm">{sale?.saleNumber}</p>
                    <p className="text-xs text-gray-600">{sale?.customerName}</p>
                    <div className="flex items-center gap-2 mt-1">
                      <Badge variant="secondary" className="text-xs">
                        {sale?.channel?.replace('_', ' ')}
                      </Badge>
                      <span className="text-xs text-gray-500">{sale?.date}</span>
                    </div>
                  </div>
                  <div className="text-right">
                    <p className="font-bold text-green-600">${sale?.total?.toLocaleString()}</p>
                    <Link href={`/dashboard/sales/${sale?.id}`}>
                      <Button variant="ghost" size="sm" className="mt-1">
                        <Eye className="h-3 w-3 mr-1" />
                        View
                      </Button>
                    </Link>
                  </div>
                </div>
              )) || (
                <p className="text-center text-gray-500">No recent sales</p>
              )}
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Quick Actions */}
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        <Link href="/dashboard/sales/new">
          <Card className="hover:shadow-lg transition-shadow cursor-pointer bg-blue-50 hover:bg-blue-100">
            <CardContent className="p-4 text-center">
              <ShoppingCart className="h-8 w-8 text-blue-600 mx-auto mb-2" />
              <h3 className="font-semibold text-blue-900">New Sale</h3>
              <p className="text-xs text-blue-700">Record a new transaction</p>
            </CardContent>
          </Card>
        </Link>
        <Link href="/dashboard/inventory">
          <Card className="hover:shadow-lg transition-shadow cursor-pointer bg-green-50 hover:bg-green-100">
            <CardContent className="p-4 text-center">
              <Package className="h-8 w-8 text-green-600 mx-auto mb-2" />
              <h3 className="font-semibold text-green-900">Manage Inventory</h3>
              <p className="text-xs text-green-700">Update stock levels</p>
            </CardContent>
          </Card>
        </Link>
        <Link href="/dashboard/customers">
          <Card className="hover:shadow-lg transition-shadow cursor-pointer bg-purple-50 hover:bg-purple-100">
            <CardContent className="p-4 text-center">
              <Users className="h-8 w-8 text-purple-600 mx-auto mb-2" />
              <h3 className="font-semibold text-purple-900">View Customers</h3>
              <p className="text-xs text-purple-700">Customer management</p>
            </CardContent>
          </Card>
        </Link>
        <Link href="/dashboard/analytics">
          <Card className="hover:shadow-lg transition-shadow cursor-pointer bg-orange-50 hover:bg-orange-100">
            <CardContent className="p-4 text-center">
              <TrendingUp className="h-8 w-8 text-orange-600 mx-auto mb-2" />
              <h3 className="font-semibold text-orange-900">View Analytics</h3>
              <p className="text-xs text-orange-700">Detailed reports</p>
            </CardContent>
          </Card>
        </Link>
      </div>

      {/* Low Stock Alert */}
      {stats?.lowStockCount && stats?.lowStockCount > 0 && (
        <Card className="border-orange-200 bg-orange-50 hover:shadow-lg transition-shadow">
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-orange-900">
              <AlertTriangle className="h-5 w-5" />
              Low Stock Alert
            </CardTitle>
            <CardDescription className="text-orange-700">
              {stats?.lowStockCount} products are running low on stock
            </CardDescription>
          </CardHeader>
          <CardContent>
            <Link href="/dashboard/inventory?filter=low-stock">
              <Button variant="outline" className="w-full border-orange-300 text-orange-900 hover:bg-orange-100">
                View Low Stock Items
              </Button>
            </Link>
          </CardContent>
        </Card>
      )}
    </div>
  )
}
