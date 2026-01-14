import React from 'react';
import { useNavigate } from 'react-router-dom';
import {
  Users,
  UserCheck,
  Briefcase,
  Calendar,
  DollarSign,
  Star,
  TrendingUp,
  Plus,
  ClipboardList,
  CheckCircle,
} from 'lucide-react';
import { StatCard } from '@/components/common/StatCard';
import { PageHeader } from '@/components/common/PageHeader';
import { Button } from '@/components/ui/button';
import {
  mockDashboardStats,
  mockBookingsTrend,
  mockRevenueTrend,
  mockTopServices,
} from '@/lib/mock-data';
import {
  LineChart,
  Line,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
} from 'recharts';

const CHART_COLORS = [
  'hsl(226, 70%, 45%)',
  'hsl(173, 80%, 40%)',
  'hsl(38, 92%, 50%)',
  'hsl(280, 65%, 60%)',
  'hsl(142, 76%, 36%)',
];

export default function DashboardPage() {
  const navigate = useNavigate();
  const stats = mockDashboardStats;

  const formatCurrency = (value: number) => {
    return new Intl.NumberFormat('en-PK', {
      style: 'currency',
      currency: 'PKR',
      minimumFractionDigits: 0,
    }).format(value);
  };

  return (
    <div className="page-container">
      <PageHeader
        title="Dashboard"
        description="Welcome back! Here's an overview of your platform."
        showBreadcrumbs={false}
      />

      {/* Stats Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard
          title="Total Users"
          value={stats.totalUsers.toLocaleString()}
          icon={Users}
          iconColor="primary"
          trend={{ value: 12, isPositive: true }}
        />
        <StatCard
          title="Total Providers"
          value={stats.totalProviders}
          subtitle={`${stats.verifiedProviders} verified, ${stats.pendingProviders} pending`}
          icon={UserCheck}
          iconColor="accent"
        />
        <StatCard
          title="Total Services"
          value={stats.totalServices}
          icon={Briefcase}
          iconColor="success"
        />
        <StatCard
          title="Average Rating"
          value={stats.averageRating.toFixed(1)}
          subtitle="across all providers"
          icon={Star}
          iconColor="warning"
        />
      </div>

      {/* Bookings & Revenue Stats */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <StatCard
          title="Today's Bookings"
          value={stats.todayBookings}
          icon={Calendar}
          iconColor="primary"
        />
        <StatCard
          title="This Week"
          value={stats.weekBookings}
          icon={Calendar}
          iconColor="accent"
        />
        <StatCard
          title="Total Revenue"
          value={formatCurrency(stats.totalRevenue)}
          icon={DollarSign}
          iconColor="success"
          trend={{ value: 8, isPositive: true }}
        />
      </div>

      {/* Charts */}
      <div className="content-grid-2">
        {/* Bookings Trend */}
        <div className="card-elevated">
          <h3 className="text-base sm:text-lg font-semibold mb-4">Bookings This Week</h3>
          <ResponsiveContainer width="100%" height={280}>
            <BarChart data={mockBookingsTrend}>
              <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
              <XAxis dataKey="name" stroke="hsl(var(--muted-foreground))" fontSize={12} />
              <YAxis stroke="hsl(var(--muted-foreground))" fontSize={12} />
              <Tooltip
                contentStyle={{
                  backgroundColor: 'hsl(var(--card))',
                  border: '1px solid hsl(var(--border))',
                  borderRadius: '8px',
                  fontSize: '12px',
                }}
              />
              <Bar dataKey="value" fill="hsl(var(--primary))" radius={[4, 4, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>

        {/* Revenue Trend */}
        <div className="card-elevated">
          <h3 className="text-base sm:text-lg font-semibold mb-4">Revenue Trend</h3>
          <ResponsiveContainer width="100%" height={280}>
            <LineChart data={mockRevenueTrend}>
              <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
              <XAxis dataKey="name" stroke="hsl(var(--muted-foreground))" fontSize={12} />
              <YAxis stroke="hsl(var(--muted-foreground))" fontSize={12} tickFormatter={(v) => `${v/1000}k`} />
              <Tooltip
                contentStyle={{
                  backgroundColor: 'hsl(var(--card))',
                  border: '1px solid hsl(var(--border))',
                  borderRadius: '8px',
                  fontSize: '12px',
                }}
                formatter={(value: number) => [formatCurrency(value), 'Revenue']}
              />
              <Line
                type="monotone"
                dataKey="value"
                stroke="hsl(var(--accent))"
                strokeWidth={2}
                dot={{ fill: 'hsl(var(--accent))' }}
              />
            </LineChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Top Services & Quick Actions */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 sm:gap-6">
        {/* Top Services */}
        <div className="lg:col-span-2 card-elevated">
          <h3 className="text-base sm:text-lg font-semibold mb-4">Top Services by Bookings</h3>
          <div className="flex flex-col sm:flex-row items-center gap-6 sm:gap-8">
            <div className="w-40 h-40 sm:w-48 sm:h-48 flex-shrink-0">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={mockTopServices}
                    cx="50%"
                    cy="50%"
                    innerRadius={35}
                    outerRadius={65}
                    paddingAngle={2}
                    dataKey="value"
                  >
                    {mockTopServices.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={CHART_COLORS[index % CHART_COLORS.length]} />
                    ))}
                  </Pie>
                </PieChart>
              </ResponsiveContainer>
            </div>
            <div className="flex-1 space-y-3 w-full">
              {mockTopServices.map((service, index) => (
                <div key={service.name} className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div
                      className="w-3 h-3 rounded-full flex-shrink-0"
                      style={{ backgroundColor: CHART_COLORS[index % CHART_COLORS.length] }}
                    />
                    <span className="text-sm truncate">{service.name}</span>
                  </div>
                  <span className="text-sm font-medium ml-2">{service.value}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Quick Actions */}
        <div className="card-elevated">
          <h3 className="text-base sm:text-lg font-semibold mb-4">Quick Actions</h3>
          <div className="space-y-3">
            <button
              onClick={() => navigate('/services')}
              className="quick-action-card w-full text-left"
            >
              <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center flex-shrink-0">
                <Plus className="h-5 w-5 text-primary" />
              </div>
              <span className="font-medium text-sm sm:text-base">Add Service</span>
            </button>
            <button
              onClick={() => navigate('/providers')}
              className="quick-action-card w-full text-left"
            >
              <div className="w-10 h-10 rounded-lg bg-accent/10 flex items-center justify-center flex-shrink-0">
                <CheckCircle className="h-5 w-5 text-accent" />
              </div>
              <span className="font-medium text-sm sm:text-base">Review Provider Requests</span>
            </button>
            <button
              onClick={() => navigate('/bookings')}
              className="quick-action-card w-full text-left"
            >
              <div className="w-10 h-10 rounded-lg bg-warning/10 flex items-center justify-center flex-shrink-0">
                <ClipboardList className="h-5 w-5 text-warning" />
              </div>
              <span className="font-medium text-sm sm:text-base">Today's Bookings</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
