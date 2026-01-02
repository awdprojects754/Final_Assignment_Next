"use client"

import { useState } from "react"
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import { 
  stats, 
  orders, 
  salesData, 
  popularItems, 
  reservations, 
  staffOnDuty, 
  lowStockItems,
  tableStatus
} from "@/lib/dummy-data"
import { 
  ArrowUpRight, 
  ArrowDownRight, 
  Users, 
  DollarSign, 
  Package, 
  ShoppingCart,
  Clock,
  CheckCircle,
  AlertCircle,
  ChefHat,
  Calendar,
  TrendingUp,
  Star,
  Users as UsersIcon,
  Table,
  Phone,
  UtensilsCrossed,
  Download,
  Bell,
  MoreVertical,
  Filter,
  Eye,
  RefreshCw,
  BarChart3,
  PieChart,
  Activity,
  Target,
  TrendingDown,
  CreditCard,
  MessageSquare,
  UserCheck,
  Timer,
  Shield
} from "lucide-react"
import { DashboardChart } from "@/components/dashboard-chart"
import { PopularItemsChart } from "@/components/popular-items-chart"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Progress } from "@/components/ui/progress"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { cn } from "@/lib/utils"

export default function Dashboard() {
  const [timeRange, setTimeRange] = useState("week")
  const [activeTab, setActiveTab] = useState("overview")
  const [refreshing, setRefreshing] = useState(false)

  const handleRefresh = () => {
    setRefreshing(true)
    setTimeout(() => setRefreshing(false), 1000)
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100 dark:from-gray-900 dark:to-gray-950 p-4 md:p-6">
      <div className="max-w-7xl mx-auto space-y-6">
        
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <h1 className="text-3xl font-bold bg-gradient-to-r from-primary to-purple-600 bg-clip-text text-transparent">
              Restaurant Dashboard
            </h1>
            <div className="flex items-center gap-2 mt-2">
              <div className="flex items-center gap-1 text-sm text-muted-foreground">
                <Activity className="w-4 h-4 text-emerald-500" />
                <span>Last updated: Just now</span>
              </div>
              <span className="text-sm text-muted-foreground">•</span>
              <div className="flex items-center gap-1 text-sm text-muted-foreground">
                <Target className="w-4 h-4 text-amber-500" />
                <span>Daily goal: 85% achieved</span>
              </div>
            </div>
          </div>
          
          <div className="flex items-center gap-3">
            <Select value={timeRange} onValueChange={setTimeRange}>
              <SelectTrigger className="w-[140px]">
                <SelectValue placeholder="Select range" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="today">Today</SelectItem>
                <SelectItem value="week">This Week</SelectItem>
                <SelectItem value="month">This Month</SelectItem>
                <SelectItem value="quarter">This Quarter</SelectItem>
              </SelectContent>
            </Select>
            
            <Button 
              variant="outline" 
              size="sm" 
              onClick={handleRefresh}
              className={cn(refreshing && "animate-spin")}
            >
              <RefreshCw className="w-4 h-4" />
            </Button>
            
            <Button variant="outline" size="sm" className="gap-2">
              <Download className="w-4 h-4" />
              Export
            </Button>
            
            <Button size="sm" className="gap-2 bg-gradient-to-r from-primary to-purple-600">
              <Eye className="w-4 h-4" />
              Live View
            </Button>
          </div>
        </div>

        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          <MetricCard
            title="Total Revenue"
            value={`$${stats.revenue.toLocaleString()}`}
            change={stats.revenueChange}
            icon={DollarSign}
            trend="up"
            description="Today's total income"
            color="from-blue-500 to-cyan-500"
          />
          <MetricCard
            title="Active Orders"
            value={stats.totalOrders.toString()}
            change={stats.ordersChange}
            icon={ShoppingCart}
            trend="up"
            description="Orders in progress"
            color="from-emerald-500 to-green-500"
          />
          <MetricCard
            title="Customer Satisfaction"
            value={`${stats.customerSatisfaction}%`}
            change={stats.satisfactionChange}
            icon={Star}
            trend="up"
            description="Based on 128 reviews"
            color="from-amber-500 to-orange-500"
          />
          <MetricCard
            title="Table Occupancy"
            value={`${stats.tableOccupancy}%`}
            change={stats.occupancyChange}
            icon={Table}
            trend="up"
            description="Current occupancy rate"
            color="from-purple-500 to-pink-500"
          />
        </div>

        
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          
          <div className="lg:col-span-2 space-y-6">
            
            <Card className="bg-gradient-to-br from-white to-gray-50 dark:from-gray-800 dark:to-gray-900 border shadow-lg">
              <CardHeader>
                <div className="flex items-center justify-between">
                  <div>
                    <CardTitle className="flex items-center gap-2">
                      <BarChart3 className="w-5 h-5 text-primary" />
                      Revenue Analytics
                    </CardTitle>
                    <CardDescription>Performance overview for {timeRange}</CardDescription>
                  </div>
                  <div className="flex items-center gap-2">
                    <Button variant="ghost" size="sm">
                      <PieChart className="w-4 h-4" />
                    </Button>
                    <Button variant="ghost" size="sm">
                      <Filter className="w-4 h-4" />
                    </Button>
                  </div>
                </div>
              </CardHeader>
              <CardContent>
                <DashboardChart data={salesData} type="area" height={300} />
                <div className="grid grid-cols-3 gap-4 mt-6">
                  <div className="text-center p-4 rounded-lg bg-gradient-to-br from-blue-50 to-cyan-50 dark:from-blue-900/20 dark:to-cyan-900/20">
                    <p className="text-sm text-muted-foreground">Avg Order Value</p>
                    <p className="text-2xl font-bold mt-2">$45.23</p>
                    <p className="text-xs text-emerald-500 flex items-center justify-center gap-1">
                      <ArrowUpRight className="w-3 h-3" />
                      +5.2%
                    </p>
                  </div>
                  <div className="text-center p-4 rounded-lg bg-gradient-to-br from-emerald-50 to-green-50 dark:from-emerald-900/20 dark:to-green-900/20">
                    <p className="text-sm text-muted-foreground">Total Orders</p>
                    <p className="text-2xl font-bold mt-2">324</p>
                    <p className="text-xs text-emerald-500 flex items-center justify-center gap-1">
                      <ArrowUpRight className="w-3 h-3" />
                      +8.2%
                    </p>
                  </div>
                  <div className="text-center p-4 rounded-lg bg-gradient-to-br from-amber-50 to-orange-50 dark:from-amber-900/20 dark:to-orange-900/20">
                    <p className="text-sm text-muted-foreground">Peak Hour</p>
                    <p className="text-2xl font-bold mt-2">6-8 PM</p>
                    <p className="text-xs text-muted-foreground">68 orders</p>
                  </div>
                </div>
              </CardContent>
            </Card>

            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <Card className="bg-gradient-to-br from-white to-gray-50 dark:from-gray-800 dark:to-gray-900">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <UtensilsCrossed className="w-5 h-5 text-primary" />
                    Top Selling Items
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {popularItems.slice(0, 4).map((item, index) => (
                      <div key={item.name} className="flex items-center justify-between p-3 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-800 transition-colors">
                        <div className="flex items-center gap-3">
                          <div className={cn(
                            "w-8 h-8 rounded-lg flex items-center justify-center text-white",
                            index === 0 && "bg-gradient-to-br from-amber-500 to-orange-500",
                            index === 1 && "bg-gradient-to-br from-blue-500 to-cyan-500",
                            index === 2 && "bg-gradient-to-br from-emerald-500 to-green-500",
                            index === 3 && "bg-gradient-to-br from-purple-500 to-pink-500"
                          )}>
                            <span className="text-sm font-bold">{index + 1}</span>
                          </div>
                          <div>
                            <p className="font-medium">{item.name}</p>
                            <p className="text-xs text-muted-foreground">{item.category}</p>
                          </div>
                        </div>
                        <div className="text-right">
                          <p className="font-bold">${item.revenue}</p>
                          <p className="text-xs text-muted-foreground">{item.orders} orders</p>
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>

              <Card className="bg-gradient-to-br from-white to-gray-50 dark:from-gray-800 dark:to-gray-900">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Shield className="w-5 h-5 text-primary" />
                    Staff Performance
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {staffOnDuty.map((staff) => (
                      <div key={staff.id} className="flex items-center justify-between">
                        <div className="flex items-center gap-3">
                          <div className={cn(
                            "w-10 h-10 rounded-full flex items-center justify-center text-white",
                            staff.role === "Head Chef" && "bg-gradient-to-br from-amber-500 to-orange-500",
                            staff.role === "Sous Chef" && "bg-gradient-to-br from-blue-500 to-cyan-500",
                            staff.role === "Waiter" && "bg-gradient-to-br from-emerald-500 to-green-500",
                            staff.role === "Bartender" && "bg-gradient-to-br from-purple-500 to-pink-500",
                            "bg-gradient-to-br from-gray-500 to-gray-600"
                          )}>
                            {staff.name.split(' ').map(n => n[0]).join('')}
                          </div>
                          <div>
                            <p className="font-medium">{staff.name}</p>
                            <p className="text-xs text-muted-foreground">{staff.role}</p>
                          </div>
                        </div>
                        <Badge variant={
                          staff.status === 'active' ? 'default' : 
                          staff.status === 'on break' ? 'outline' : 'secondary'
                        }>
                          {staff.status}
                        </Badge>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>

          
          <div className="space-y-6">
            
            <Card className="bg-gradient-to-br from-white to-gray-50 dark:from-gray-800 dark:to-gray-900">
              <CardHeader>
                <CardTitle className="flex items-center justify-between">
                  <span className="flex items-center gap-2">
                    <Activity className="w-5 h-5 text-primary" />
                    Live Orders
                  </span>
                  <Badge variant="outline" className="animate-pulse bg-red-50 text-red-600 border-red-200">
                    Live
                  </Badge>
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {orders.slice(0, 5).map((order) => (
                    <div key={order.id} className="p-4 rounded-lg border border-gray-200 dark:border-gray-700 hover:border-primary/50 transition-all hover:shadow-md">
                      <div className="flex items-start justify-between">
                        <div className="space-y-1">
                          <div className="flex items-center gap-2">
                            <div className={cn(
                              "w-3 h-3 rounded-full animate-pulse",
                              order.status === 'pending' && "bg-amber-500",
                              order.status === 'preparing' && "bg-blue-500",
                              order.status === 'served' && "bg-emerald-500",
                              "bg-purple-500"
                            )} />
                            <p className="font-bold text-lg">Table {order.table}</p>
                          </div>
                          <p className="text-sm text-muted-foreground line-clamp-2">{order.items}</p>
                          <div className="flex items-center gap-2 text-xs">
                            <Timer className="w-3 h-3" />
                            <span>{order.time}</span>
                          </div>
                        </div>
                        <div className="text-right">
                          <p className="text-xl font-bold text-primary">${order.total}</p>
                          <Badge className="mt-2" variant={
                            order.status === 'pending' ? 'secondary' :
                            order.status === 'preparing' ? 'outline' :
                            order.status === 'served' ? 'default' :
                            'secondary'
                          }>
                            {order.status}
                          </Badge>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            
            <Card className="bg-gradient-to-br from-primary/5 to-primary/10 border-primary/20">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Target className="w-5 h-5" />
                  Quick Actions
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-2 gap-3">
                  <Button className="h-auto py-4 flex-col gap-2 bg-white dark:bg-gray-800 hover:bg-gray-50 dark:hover:bg-gray-700">
                    <Calendar className="w-6 h-6 text-primary" />
                    <span className="text-sm">New Reservation</span>
                  </Button>
                  <Button className="h-auto py-4 flex-col gap-2 bg-white dark:bg-gray-800 hover:bg-gray-50 dark:hover:bg-gray-700">
                    <ShoppingCart className="w-6 h-6 text-primary" />
                    <span className="text-sm">Create Order</span>
                  </Button>
                  <Button className="h-auto py-4 flex-col gap-2 bg-white dark:bg-gray-800 hover:bg-gray-50 dark:hover:bg-gray-700">
                    <Package className="w-6 h-6 text-primary" />
                    <span className="text-sm">Stock Check</span>
                  </Button>
                  <Button className="h-auto py-4 flex-col gap-2 bg-white dark:bg-gray-800 hover:bg-gray-50 dark:hover:bg-gray-700">
                    <MessageSquare className="w-6 h-6 text-primary" />
                    <span className="text-sm">Feedback</span>
                  </Button>
                </div>
              </CardContent>
            </Card>

            
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Activity className="w-5 h-5 text-primary" />
                  System Status
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-2">
                  <div className="flex items-center justify-between">
                    <span className="text-sm">POS System</span>
                    <Badge variant="outline" className="bg-emerald-50 text-emerald-700 border-emerald-200">
                      Online
                    </Badge>
                  </div>
                  <Progress value={100} className="h-2" />
                </div>
                <div className="space-y-2">
                  <div className="flex items-center justify-between">
                    <span className="text-sm">Kitchen Display</span>
                    <Badge variant="outline" className="bg-emerald-50 text-emerald-700 border-emerald-200">
                      Online
                    </Badge>
                  </div>
                  <Progress value={100} className="h-2" />
                </div>
                <div className="space-y-2">
                  <div className="flex items-center justify-between">
                    <span className="text-sm">Payment Gateway</span>
                    <Badge variant="outline" className="bg-amber-50 text-amber-700 border-amber-200">
                      Processing
                    </Badge>
                  </div>
                  <Progress value={85} className="h-2" />
                </div>
              </CardContent>
            </Card>
          </div>
        </div>

        
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Calendar className="w-5 h-5 text-primary" />
                Today's Reservations
                <Badge variant="outline" className="ml-auto">{reservations.length}</Badge>
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {reservations.map((res) => (
                  <div key={res.id} className="flex items-center justify-between p-3 rounded-lg border hover:border-primary/50 transition-colors">
                    <div className="flex items-center gap-3">
                      <div className={cn(
                        "w-10 h-10 rounded-full flex items-center justify-center",
                        res.status === 'confirmed' ? "bg-emerald-100 text-emerald-600 dark:bg-emerald-900/30" :
                        res.status === 'waiting' ? "bg-amber-100 text-amber-600 dark:bg-amber-900/30" :
                        "bg-gray-100 text-gray-600 dark:bg-gray-800"
                      )}>
                        <UserCheck className="w-5 h-5" />
                      </div>
                      <div>
                        <p className="font-medium">{res.name}</p>
                        <div className="flex items-center gap-2 text-xs text-muted-foreground">
                          <span>{res.guests} guests</span>
                          <span>•</span>
                          <span>{res.time}</span>
                        </div>
                      </div>
                    </div>
                    <Button size="sm" variant="ghost">
                      <Phone className="w-4 h-4" />
                    </Button>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Table className="w-5 h-5 text-primary" />
                Table Status
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-4 gap-3">
                {tableStatus.map((table) => (
                  <div
                    key={table.id}
                    className={cn(
                      "aspect-square rounded-xl flex flex-col items-center justify-center p-3 transition-all duration-300 hover:scale-105 cursor-pointer shadow-sm",
                      table.status === 'occupied' && "bg-gradient-to-br from-red-50 to-orange-50 dark:from-red-900/20 dark:to-orange-900/20 border border-red-200 dark:border-red-800",
                      table.status === 'available' && "bg-gradient-to-br from-emerald-50 to-green-50 dark:from-emerald-900/20 dark:to-green-900/20 border border-emerald-200 dark:border-emerald-800",
                      table.status === 'reserved' && "bg-gradient-to-br from-blue-50 to-cyan-50 dark:from-blue-900/20 dark:to-cyan-900/20 border border-blue-200 dark:border-blue-800",
                      table.status === 'needs_cleaning' && "bg-gradient-to-br from-amber-50 to-orange-50 dark:from-amber-900/20 dark:to-orange-900/20 border border-amber-200 dark:border-amber-800"
                    )}
                  >
                    <p className="text-2xl font-bold">{table.number}</p>
                    <p className={cn(
                      "text-xs font-medium mt-1",
                      table.status === 'occupied' && "text-red-600 dark:text-red-400",
                      table.status === 'available' && "text-emerald-600 dark:text-emerald-400",
                      table.status === 'reserved' && "text-blue-600 dark:text-blue-400",
                      table.status === 'needs_cleaning' && "text-amber-600 dark:text-amber-400"
                    )}>
                      {table.status.replace('_', ' ')}
                    </p>
                    <p className="text-xs text-muted-foreground mt-1">{table.guests} guests</p>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          
          <Card className="border-destructive/20 bg-gradient-to-br from-red-50/50 to-orange-50/50 dark:from-red-900/10 dark:to-orange-900/10">
            <CardHeader>
              <CardTitle className="flex items-center gap-2 text-destructive">
                <AlertCircle className="w-5 h-5" />
                Priority Alerts
                <Badge variant="destructive" className="ml-auto">{lowStockItems.length}</Badge>
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              {lowStockItems.map((item) => (
                <div key={item.id} className="p-3 rounded-lg border border-destructive/20 bg-white dark:bg-gray-800">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <div className={cn(
                        "w-10 h-10 rounded-lg flex items-center justify-center",
                        item.urgency === 'high' ? "bg-destructive text-white" :
                        item.urgency === 'medium' ? "bg-amber-500 text-white" :
                        "bg-gray-100 text-gray-600"
                      )}>
                        <Package className="w-5 h-5" />
                      </div>
                      <div>
                        <p className="font-medium">{item.name}</p>
                        <p className="text-xs text-muted-foreground">{item.category}</p>
                      </div>
                    </div>
                    <div className="text-right">
                      <p className={cn(
                        "text-lg font-bold",
                        item.urgency === 'high' && "text-destructive",
                        item.urgency === 'medium' && "text-amber-500"
                      )}>
                        {item.current} left
                      </p>
                      <Progress 
                        value={(item.current / item.min) * 100} 
                        className={cn(
                          "w-20 mt-2",
                          item.urgency === 'high' && "[&>div]:bg-destructive",
                          item.urgency === 'medium' && "[&>div]:bg-amber-500",
                          "[&>div]:bg-gray-300"
                        )}
                      />
                    </div>
                  </div>
                </div>
              ))}
              <Button className="w-full bg-gradient-to-r from-destructive to-orange-600 hover:from-destructive/90 hover:to-orange-600/90">
                Order Supplies
                <ShoppingCart className="w-4 h-4 ml-2" />
              </Button>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  )
}

function MetricCard({ 
  title, 
  value, 
  change, 
  icon: Icon, 
  trend, 
  description, 
  color 
}: { 
  title: string
  value: string
  change: number
  icon: any
  trend: "up" | "down"
  description: string
  color: string
}) {
  return (
    <Card className="bg-white dark:bg-gray-800 border shadow-sm hover:shadow-md transition-all duration-300 hover:-translate-y-1">
      <CardContent className="p-6">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-sm font-medium text-muted-foreground mb-1">{title}</p>
            <p className="text-3xl font-bold bg-gradient-to-r bg-clip-text text-transparent bg-gradient-to-br from-primary to-purple-600">
              {value}
            </p>
            <div className="flex items-center gap-2 mt-3">
              {change !== 0 && (
                <Badge variant={trend === "up" ? "default" : "destructive"} className="gap-1">
                  {trend === "up" ? (
                    <ArrowUpRight className="w-3 h-3" />
                  ) : (
                    <ArrowDownRight className="w-3 h-3" />
                  )}
                  {Math.abs(change)}%
                </Badge>
              )}
              <span className="text-xs text-muted-foreground">{description}</span>
            </div>
          </div>
          <div className={`p-3 rounded-xl bg-gradient-to-br ${color}`}>
            <Icon className="w-6 h-6 text-white" />
          </div>
        </div>
      </CardContent>
    </Card>
  )
}