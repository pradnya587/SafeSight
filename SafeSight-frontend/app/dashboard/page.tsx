'use client';

import { useEffect } from 'react';
import { useRouter } from 'next/navigation';
import Navbar from '@/components/navbar';
import Sidebar from '@/components/sidebar';
import { StatCard } from '@/components/stat-card';
import { MatchCard } from '@/components/match-card';
import { ProtectedRoute } from '@/components/protected-route';
import { useAuth } from '@/lib/auth-context';
import {
  Users,
  CheckCircle,
  Zap,
  TrendingUp,
  Clock,
  MapPin,
  AlertCircle,
} from 'lucide-react';

function DashboardContent() {
  const { user } = useAuth();
  // Mock data for demonstration
  const stats = [
    {
      title: 'Total Missing',
      value: '156',
      icon: Users,
      trend: '+12 this month',
      trendPositive: false,
    },
    {
      title: 'Active Cases',
      value: '89',
      icon: AlertCircle,
      trend: '-5 resolved',
      trendPositive: true,
    },
    {
      title: 'Matches Found',
      value: '23',
      icon: CheckCircle,
      trend: '+8 this week',
      trendPositive: true,
    },
    {
      title: 'Reports Today',
      value: '12',
      icon: Zap,
      trend: '+3 this hour',
      trendPositive: true,
    },
  ];

  const recentMatches = [
    {
      id: '1',
      name: 'John Smith',
      age: 42,
      image: '/placeholder.svg?height=200&width=200',
      confidence: 94,
      location: 'Downtown Area',
    },
    {
      id: '2',
      name: 'Sarah Johnson',
      age: 28,
      image: '/placeholder.svg?height=200&width=200',
      confidence: 87,
      location: 'Central Station',
    },
    {
      id: '3',
      name: 'Michael Chen',
      age: 35,
      image: '/placeholder.svg?height=200&width=200',
      confidence: 76,
      location: 'City Park',
    },
    {
      id: '4',
      name: 'Emma Rodriguez',
      age: 19,
      image: '/placeholder.svg?height=200&width=200',
      confidence: 82,
      location: 'Mall District',
    },
    {
      id: '5',
      name: 'David Williams',
      age: 55,
      image: '/placeholder.svg?height=200&width=200',
      confidence: 79,
      location: 'Harbor Area',
    },
    {
      id: '6',
      name: 'Lisa Anderson',
      age: 31,
      image: '/placeholder.svg?height=200&width=200',
      confidence: 88,
      location: 'Business District',
    },
  ];

  const recentActivity = [
    {
      type: 'report',
      title: 'New missing person report',
      description: 'Sarah Johnson, 28 years old, last seen at Central Station',
      time: '2 hours ago',
      icon: AlertCircle,
    },
    {
      type: 'match',
      title: 'AI match found',
      description: 'High confidence match (94%) for John Smith',
      time: '5 hours ago',
      icon: CheckCircle,
    },
    {
      type: 'sighting',
      title: 'New sighting reported',
      description: 'Michael Chen spotted near City Park',
      time: '1 day ago',
      icon: MapPin,
    },
    {
      type: 'resolved',
      title: 'Case resolved',
      description: 'Emma Rodriguez found and reunited with family',
      time: '2 days ago',
      icon: TrendingUp,
    },
  ];

  return (
    <div className="flex min-h-screen bg-background">
      <Sidebar />

      <div className="flex-1 flex flex-col">
        <Navbar />

        <main className="flex-1 p-6 md:p-8 overflow-auto">
          <div className="max-w-7xl mx-auto">
            {/* Page Header */}
            <div className="mb-8">
              <h1 className="text-3xl font-bold text-foreground mb-2">Dashboard</h1>
              <p className="text-muted-foreground">
                Welcome back, <span className="capitalize font-semibold text-accent">{user?.name}</span> ({user?.role}). Here&apos;s what&apos;s happening today.
              </p>
            </div>

            {/* Stats Grid */}
            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
              {stats.map((stat, i) => (
                <StatCard key={i} {...stat} />
              ))}
            </div>

            {/* Main Content Grid */}
            <div className="grid lg:grid-cols-3 gap-8">
              {/* Recent Activity */}
              <div className="lg:col-span-1">
                <div className="bg-card rounded-xl border border-border p-6">
                  <h2 className="font-semibold text-foreground text-lg mb-4">Recent Activity</h2>

                  <div className="space-y-4">
                    {recentActivity.map((activity, i) => {
                      const Icon = activity.icon;
                      return (
                        <div
                          key={i}
                          className="flex gap-3 pb-4 border-b border-border last:border-0 last:pb-0"
                        >
                          <div className="bg-secondary rounded-lg p-2 flex-shrink-0">
                            <Icon className="w-4 h-4 text-accent" />
                          </div>
                          <div className="min-w-0 flex-1">
                            <p className="font-medium text-sm text-foreground truncate">
                              {activity.title}
                            </p>
                            <p className="text-xs text-muted-foreground mt-1 line-clamp-2">
                              {activity.description}
                            </p>
                            <p className="text-xs text-muted-foreground mt-2">{activity.time}</p>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>
              </div>

              {/* Recent Matches */}
              <div className="lg:col-span-2">
                <div className="mb-6">
                  <h2 className="font-semibold text-foreground text-lg mb-4">Recent AI Matches</h2>
                  <div className="grid md:grid-cols-2 gap-6">
                    {recentMatches.slice(0, 4).map((match) => (
                      <MatchCard key={match.id} {...match} />
                    ))}
                  </div>
                </div>
              </div>
            </div>

            {/* View All Matches Button */}
            <div className="mt-8 text-center">
              <a
                href="/dashboard"
                className="inline-flex items-center gap-2 text-primary hover:text-primary/80 font-semibold transition"
              >
                View all matches
                <span>→</span>
              </a>
            </div>
          </div>
        </main>
      </div>
    </div>
  );
}

export default function Dashboard() {
  return (
    <ProtectedRoute>
      <DashboardContent />
    </ProtectedRoute>
  );
}
