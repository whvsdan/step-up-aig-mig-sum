"use client"

import type React from "react"

import { useState } from "react"
import { Navbar } from "@/components/navbar"
import { Footer } from "@/components/footer"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
} from "recharts"
import {
  Download,
  Users,
  Ticket,
  DollarSign,
  TrendingUp,
  Eye,
  EyeOff,
  Search,
  Filter,
  MoreHorizontal,
} from "lucide-react"

// Mock data for dashboard
const dashboardStats = {
  totalRegistrations: 1250,
  totalRevenue: 562500,
  avgTicketPrice: 450,
  conversionRate: 85.3,
}

const registrationTrend = [
  { date: "Mar 1", registrations: 45, revenue: 18000 },
  { date: "Mar 5", registrations: 120, revenue: 52000 },
  { date: "Mar 10", registrations: 210, revenue: 89000 },
  { date: "Mar 15", registrations: 380, revenue: 165000 },
  { date: "Mar 20", registrations: 550, revenue: 245000 },
  { date: "Mar 24", registrations: 1250, revenue: 562500 },
]

const ticketDistribution = [
  { name: "Early Bird", value: 280, color: "#4F46E5" },
  { name: "Standard", value: 620, color: "#EC4899" },
  { name: "VIP", value: 350, color: "#3B82F6" },
]

const recentRegistrations = [
  {
    id: 1,
    name: "John Doe",
    email: "john@example.com",
    ticketType: "VIP",
    date: "2026-03-24",
    status: "Confirmed",
  },
  {
    id: 2,
    name: "Jane Smith",
    email: "jane@example.com",
    ticketType: "Standard",
    date: "2026-03-24",
    status: "Confirmed",
  },
  {
    id: 3,
    name: "Michael Johnson",
    email: "michael@example.com",
    ticketType: "Early Bird",
    date: "2026-03-23",
    status: "Confirmed",
  },
  {
    id: 4,
    name: "Sarah Williams",
    email: "sarah@example.com",
    ticketType: "VIP",
    date: "2026-03-23",
    status: "Pending",
  },
  {
    id: 5,
    name: "Robert Brown",
    email: "robert@example.com",
    ticketType: "Standard",
    date: "2026-03-22",
    status: "Confirmed",
  },
]

const StatCard = ({ title, value, subtitle, icon: Icon }: any) => (
  <Card>
    <CardContent className="p-6">
      <div className="flex items-start justify-between">
        <div>
          <p className="text-sm text-foreground/60">{title}</p>
          <p className="text-3xl font-bold mt-2">{value}</p>
          {subtitle && <p className="text-sm text-primary mt-1">{subtitle}</p>}
        </div>
        <div className="p-3 bg-primary/10 rounded-lg">
          <Icon className="text-primary" size={24} />
        </div>
      </div>
    </CardContent>
  </Card>
)

export default function AdminDashboard() {
  const [searchQuery, setSearchQuery] = useState("")
  const [showPassword, setShowPassword] = useState(false)
  const [isAuthenticated, setIsAuthenticated] = useState(false)
  const [password, setPassword] = useState("")

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault()
    if (password === "admin123") {
      setIsAuthenticated(true)
    } else {
      alert("Invalid password")
    }
  }

  if (!isAuthenticated) {
    return (
      <>
        <Navbar />
        <main>
          <section className="py-20 bg-background min-h-[calc(100vh-4rem)] flex items-center">
            <div className="max-w-md mx-auto w-full px-4">
              <Card>
                <CardHeader>
                  <CardTitle>Admin Login</CardTitle>
                  <CardDescription>Enter your password to access the admin dashboard</CardDescription>
                </CardHeader>
                <CardContent>
                  <form onSubmit={handleLogin} className="space-y-4">
                    <div>
                      <label className="text-sm font-medium">Password</label>
                      <div className="relative mt-2">
                        <Input
                          type={showPassword ? "text" : "password"}
                          placeholder="Enter admin password"
                          value={password}
                          onChange={(e) => setPassword(e.target.value)}
                          className="pr-10"
                        />
                        <button
                          type="button"
                          onClick={() => setShowPassword(!showPassword)}
                          className="absolute right-3 top-1/2 -translate-y-1/2 text-foreground/50 hover:text-foreground"
                        >
                          {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                        </button>
                      </div>
                      <p className="text-xs text-foreground/50 mt-2">Hint: admin123</p>
                    </div>
                    <Button type="submit" className="w-full bg-primary hover:bg-primary/90">
                      Login
                    </Button>
                  </form>
                </CardContent>
              </Card>
            </div>
          </section>
        </main>
        <Footer />
      </>
    )
  }

  const filteredRegistrations = recentRegistrations.filter(
    (reg) =>
      reg.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      reg.email.toLowerCase().includes(searchQuery.toLowerCase()),
  )

  return (
    <>
      <Navbar />
      <main>
        <section className="py-8 bg-background min-h-[calc(100vh-4rem)]">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            {/* Header */}
            <div className="flex justify-between items-center mb-8">
              <div>
                <h1 className="text-4xl font-bold">Admin Dashboard</h1>
                <p className="text-foreground/60 mt-1">Migration Summit 2026 Event Management</p>
              </div>
              <Button className="bg-primary hover:bg-primary/90 gap-2">
                <Download size={18} />
                Export Data
              </Button>
            </div>

            {/* Stats Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
              <StatCard
                title="Total Registrations"
                value={dashboardStats.totalRegistrations}
                subtitle="↑ 12% from last week"
                icon={Users}
              />
              <StatCard
                title="Total Revenue"
                value={`$${(dashboardStats.totalRevenue / 1000).toFixed(0)}K`}
                subtitle="↑ 8% from last week"
                icon={DollarSign}
              />
              <StatCard
                title="Avg Ticket Price"
                value={`$${dashboardStats.avgTicketPrice}`}
                subtitle="All ticket types"
                icon={Ticket}
              />
              <StatCard
                title="Conversion Rate"
                value={`${dashboardStats.conversionRate}%`}
                subtitle="↑ 2.5% improvement"
                icon={TrendingUp}
              />
            </div>

            {/* Charts and Tables */}
            <div className="space-y-8">
              {/* Registration Trend */}
              <Card>
                <CardHeader>
                  <CardTitle>Registration Trend</CardTitle>
                  <CardDescription>Registrations and revenue over time</CardDescription>
                </CardHeader>
                <CardContent>
                  <ResponsiveContainer width="100%" height={300}>
                    <LineChart data={registrationTrend}>
                      <CartesianGrid strokeDasharray="3 3" />
                      <XAxis dataKey="date" />
                      <YAxis yAxisId="left" />
                      <YAxis yAxisId="right" orientation="right" />
                      <Tooltip />
                      <Legend />
                      <Line yAxisId="left" type="monotone" dataKey="registrations" stroke="#4F46E5" strokeWidth={2} />
                      <Line yAxisId="right" type="monotone" dataKey="revenue" stroke="#EC4899" strokeWidth={2} />
                    </LineChart>
                  </ResponsiveContainer>
                </CardContent>
              </Card>

              {/* Ticket Distribution */}
              <div className="grid lg:grid-cols-3 gap-8">
                <div className="lg:col-span-1">
                  <Card>
                    <CardHeader>
                      <CardTitle>Ticket Distribution</CardTitle>
                      <CardDescription>Sales by ticket type</CardDescription>
                    </CardHeader>
                    <CardContent>
                      <ResponsiveContainer width="100%" height={250}>
                        <PieChart>
                          <Pie
                            data={ticketDistribution}
                            cx="50%"
                            cy="50%"
                            labelLine={false}
                            label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}
                            outerRadius={80}
                            fill="#8884d8"
                            dataKey="value"
                          >
                            {ticketDistribution.map((entry, index) => (
                              <Cell key={`cell-${index}`} fill={entry.color} />
                            ))}
                          </Pie>
                          <Tooltip />
                        </PieChart>
                      </ResponsiveContainer>
                    </CardContent>
                  </Card>
                </div>

                {/* Ticket Details */}
                <div className="lg:col-span-2">
                  <Card>
                    <CardHeader>
                      <CardTitle>Ticket Sales Summary</CardTitle>
                      <CardDescription>Detailed breakdown by ticket type</CardDescription>
                    </CardHeader>
                    <CardContent className="space-y-4">
                      {ticketDistribution.map((ticket) => (
                        <div
                          key={ticket.name}
                          className="flex items-center justify-between pb-3 border-b last:border-b-0"
                        >
                          <div className="flex items-center gap-3">
                            <div className="w-3 h-3 rounded-full" style={{ backgroundColor: ticket.color }}></div>
                            <span className="font-medium">{ticket.name}</span>
                          </div>
                          <div className="text-right">
                            <p className="font-bold">{ticket.value} tickets</p>
                            <p className="text-sm text-foreground/60">
                              $
                              {(
                                ticket.value *
                                (ticket.name === "Early Bird" ? 350 : ticket.name === "Standard" ? 450 : 750)
                              ).toLocaleString()}
                            </p>
                          </div>
                        </div>
                      ))}
                    </CardContent>
                  </Card>
                </div>
              </div>

              {/* Recent Registrations */}
              <Card>
                <CardHeader>
                  <div className="flex justify-between items-center">
                    <div>
                      <CardTitle>Recent Registrations</CardTitle>
                      <CardDescription>Latest attendee registrations</CardDescription>
                    </div>
                    <div className="flex gap-2">
                      <div className="relative">
                        <Search size={18} className="absolute left-2 top-1/2 -translate-y-1/2 text-foreground/50" />
                        <Input
                          placeholder="Search by name or email..."
                          value={searchQuery}
                          onChange={(e) => setSearchQuery(e.target.value)}
                          className="pl-8 w-64"
                        />
                      </div>
                      <Button variant="outline" className="gap-2 bg-transparent">
                        <Filter size={18} />
                        Filter
                      </Button>
                    </div>
                  </div>
                </CardHeader>
                <CardContent>
                  <div className="overflow-x-auto">
                    <table className="w-full">
                      <thead>
                        <tr className="border-b">
                          <th className="text-left py-3 px-4 font-semibold text-sm text-foreground/70">Name</th>
                          <th className="text-left py-3 px-4 font-semibold text-sm text-foreground/70">Email</th>
                          <th className="text-left py-3 px-4 font-semibold text-sm text-foreground/70">Ticket Type</th>
                          <th className="text-left py-3 px-4 font-semibold text-sm text-foreground/70">Date</th>
                          <th className="text-left py-3 px-4 font-semibold text-sm text-foreground/70">Status</th>
                          <th className="text-left py-3 px-4 font-semibold text-sm text-foreground/70">Actions</th>
                        </tr>
                      </thead>
                      <tbody>
                        {filteredRegistrations.map((reg) => (
                          <tr key={reg.id} className="border-b hover:bg-muted/50 transition-colors">
                            <td className="py-3 px-4 font-medium">{reg.name}</td>
                            <td className="py-3 px-4 text-sm text-foreground/60">{reg.email}</td>
                            <td className="py-3 px-4">
                              <span
                                className={`px-3 py-1 rounded-full text-xs font-medium ${
                                  reg.ticketType === "VIP"
                                    ? "bg-purple-500/20 text-purple-700"
                                    : reg.ticketType === "Standard"
                                      ? "bg-blue-500/20 text-blue-700"
                                      : "bg-indigo-500/20 text-indigo-700"
                                }`}
                              >
                                {reg.ticketType}
                              </span>
                            </td>
                            <td className="py-3 px-4 text-sm text-foreground/60">{reg.date}</td>
                            <td className="py-3 px-4">
                              <span
                                className={`px-3 py-1 rounded-full text-xs font-medium ${
                                  reg.status === "Confirmed"
                                    ? "bg-green-500/20 text-green-700"
                                    : "bg-yellow-500/20 text-yellow-700"
                                }`}
                              >
                                {reg.status}
                              </span>
                            </td>
                            <td className="py-3 px-4">
                              <button className="text-foreground/50 hover:text-foreground">
                                <MoreHorizontal size={18} />
                              </button>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  )
}
