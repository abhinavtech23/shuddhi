import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Badge } from '@/components/ui/badge';
import { Progress } from '@/components/ui/progress';
import { 
  BarChart3, 
  MapPin, 
  AlertTriangle, 
  Users, 
  Trash2, 
  Plus,
  Download,
  Clock,
  CheckCircle,
  XCircle,
  TrendingUp,
  Calendar,
  FileText
} from 'lucide-react';

const AdminDashboard: React.FC = () => {
  const [selectedTab, setSelectedTab] = useState('overview');

  // Mock data
  const stats = [
    {
      title: 'Total Bins',
      value: '10,247',
      change: '+2.5%',
      trend: 'up',
      icon: Trash2,
      color: 'text-primary'
    },
    {
      title: 'Active Pickers',
      value: '542',
      change: '+5.2%',
      trend: 'up',
      icon: Users,
      color: 'text-accent'
    },
    {
      title: 'Collections Today',
      value: '8,945',
      change: '+12.3%',
      trend: 'up',
      icon: CheckCircle,
      color: 'text-success'
    },
    {
      title: 'Pending Complaints',
      value: '23',
      change: '-18.5%',
      trend: 'down',
      icon: AlertTriangle,
      color: 'text-warning'
    }
  ];

  const recentAlerts = [
    {
      id: 1,
      type: 'overflowing',
      location: 'Sector 15, Block A',
      time: '2 hours ago',
      severity: 'high'
    },
    {
      id: 2,
      type: 'missed_collection',
      location: 'Green Park Area',
      time: '4 hours ago',
      severity: 'medium'
    },
    {
      id: 3,
      type: 'maintenance',
      location: 'Central Market',
      time: '6 hours ago',
      severity: 'low'
    }
  ];

  const topPerformers = [
    { name: 'Rajesh Kumar', id: 'WP001', collections: 156, efficiency: 98 },
    { name: 'Priya Sharma', id: 'WP002', collections: 142, efficiency: 95 },
    { name: 'Amit Singh', id: 'WP003', collections: 138, efficiency: 92 },
    { name: 'Sunita Devi', id: 'WP004', collections: 135, efficiency: 90 }
  ];

  const wasteTypes = [
    { type: 'Wet Waste', percentage: 45, amount: '2,850 kg', color: 'bg-accent' },
    { type: 'Dry Waste', percentage: 30, amount: '1,900 kg', color: 'bg-primary' },
    { type: 'Plastic', percentage: 15, amount: '950 kg', color: 'bg-warning' },
    { type: 'Metal', percentage: 10, amount: '630 kg', color: 'bg-info' }
  ];

  return (
    <div className="min-h-screen bg-background">
      <div className="container mx-auto px-4 py-6">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-8"
        >
          <h1 className="text-3xl font-bold text-foreground mb-2">Admin Dashboard</h1>
          <p className="text-muted-foreground">Comprehensive waste management control center</p>
        </motion.div>

        {/* Quick Stats */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8"
        >
          {stats.map((stat, index) => (
            <Card key={index} className="hover:shadow-lg transition-shadow">
              <CardContent className="p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-medium text-muted-foreground">{stat.title}</p>
                    <p className="text-2xl font-bold text-foreground">{stat.value}</p>
                    <p className={`text-sm ${stat.trend === 'up' ? 'text-accent' : 'text-warning'} flex items-center`}>
                      <TrendingUp className="w-3 h-3 mr-1" />
                      {stat.change}
                    </p>
                  </div>
                  <div className={`p-3 rounded-full bg-muted ${stat.color}`}>
                    <stat.icon className="w-6 h-6" />
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </motion.div>

        <Tabs value={selectedTab} onValueChange={setSelectedTab} className="space-y-6">
          <TabsList className="grid w-full grid-cols-5">
            <TabsTrigger value="overview">Overview</TabsTrigger>
            <TabsTrigger value="bins">Bin Management</TabsTrigger>
            <TabsTrigger value="pickers">Waste Pickers</TabsTrigger>
            <TabsTrigger value="complaints">Complaints</TabsTrigger>
            <TabsTrigger value="reports">Reports</TabsTrigger>
          </TabsList>

          {/* Overview Tab */}
          <TabsContent value="overview" className="space-y-6">
            <div className="grid lg:grid-cols-2 gap-6">
              {/* Real-time Alerts */}
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center space-x-2">
                    <AlertTriangle className="w-5 h-5 text-warning" />
                    <span>Real-time Alerts</span>
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  {recentAlerts.map((alert) => (
                    <div key={alert.id} className="flex items-center justify-between p-3 bg-muted/50 rounded-lg">
                      <div>
                        <p className="font-medium text-foreground capitalize">
                          {alert.type.replace('_', ' ')}
                        </p>
                        <p className="text-sm text-muted-foreground">{alert.location}</p>
                        <p className="text-xs text-muted-foreground">{alert.time}</p>
                      </div>
                      <Badge variant={alert.severity === 'high' ? 'destructive' : 
                                   alert.severity === 'medium' ? 'default' : 'secondary'}>
                        {alert.severity}
                      </Badge>
                    </div>
                  ))}
                  <Button className="w-full" variant="outline">
                    <MapPin className="w-4 h-4 mr-2" />
                    View on Map
                  </Button>
                </CardContent>
              </Card>

              {/* Top Performers */}
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center space-x-2">
                    <Users className="w-5 h-5 text-accent" />
                    <span>Top Performers</span>
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  {topPerformers.map((performer, index) => (
                    <div key={performer.id} className="flex items-center justify-between">
                      <div className="flex items-center space-x-3">
                        <div className="w-8 h-8 bg-primary rounded-full flex items-center justify-center text-primary-foreground text-sm font-bold">
                          {index + 1}
                        </div>
                        <div>
                          <p className="font-medium text-foreground">{performer.name}</p>
                          <p className="text-sm text-muted-foreground">{performer.id}</p>
                        </div>
                      </div>
                      <div className="text-right">
                        <p className="font-medium text-foreground">{performer.collections} collections</p>
                        <p className="text-sm text-accent">{performer.efficiency}% efficiency</p>
                      </div>
                    </div>
                  ))}
                </CardContent>
              </Card>
            </div>

            {/* Waste Distribution */}
            <Card>
              <CardHeader>
                <CardTitle>Today's Waste Collection Distribution</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {wasteTypes.map((waste) => (
                    <div key={waste.type} className="space-y-2">
                      <div className="flex justify-between items-center">
                        <span className="font-medium text-foreground">{waste.type}</span>
                        <span className="text-sm text-muted-foreground">{waste.amount}</span>
                      </div>
                      <div className="flex items-center space-x-3">
                        <Progress value={waste.percentage} className="flex-1" />
                        <span className="text-sm text-muted-foreground w-12">{waste.percentage}%</span>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Bin Management Tab */}
          <TabsContent value="bins" className="space-y-6">
            <div className="flex justify-between items-center">
              <h2 className="text-2xl font-bold text-foreground">Bin Management</h2>
              <Button>
                <Plus className="w-4 h-4 mr-2" />
                Add New Bin
              </Button>
            </div>
            
            <Card>
              <CardHeader>
                <CardTitle>Interactive Bin Map</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="h-96 bg-muted/20 rounded-lg flex items-center justify-center">
                  <div className="text-center">
                    <MapPin className="w-12 h-12 text-muted-foreground mx-auto mb-4" />
                    <p className="text-muted-foreground">Interactive map will be integrated here</p>
                    <p className="text-sm text-muted-foreground mt-2">
                      Real-time bin locations, status, and collection routes
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Waste Pickers Tab */}
          <TabsContent value="pickers" className="space-y-6">
            <div className="flex justify-between items-center">
              <h2 className="text-2xl font-bold text-foreground">Waste Picker Management</h2>
              <Button>
                <Plus className="w-4 h-4 mr-2" />
                Add Waste Picker
              </Button>
            </div>
            
            <Card>
              <CardHeader>
                <CardTitle>Active Waste Pickers</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {[...topPerformers, ...topPerformers].map((picker, index) => (
                    <div key={`${picker.id}-${index}`} className="flex items-center justify-between p-4 bg-muted/20 rounded-lg">
                      <div className="flex items-center space-x-4">
                        <div className="w-12 h-12 bg-primary rounded-full flex items-center justify-center text-primary-foreground font-bold">
                          {picker.name.split(' ').map(n => n[0]).join('')}
                        </div>
                        <div>
                          <p className="font-medium text-foreground">{picker.name}</p>
                          <p className="text-sm text-muted-foreground">ID: {picker.id}</p>
                        </div>
                      </div>
                      <div className="flex items-center space-x-4">
                        <div className="text-right">
                          <p className="text-sm text-muted-foreground">Collections</p>
                          <p className="font-medium text-foreground">{picker.collections}</p>
                        </div>
                        <div className="text-right">
                          <p className="text-sm text-muted-foreground">Efficiency</p>
                          <p className="font-medium text-accent">{picker.efficiency}%</p>
                        </div>
                        <Button variant="outline" size="sm">
                          View Details
                        </Button>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Complaints Tab */}
          <TabsContent value="complaints" className="space-y-6">
            <div className="flex justify-between items-center">
              <h2 className="text-2xl font-bold text-foreground">Complaint Management</h2>
              <div className="flex space-x-2">
                <Badge variant="secondary">23 Pending</Badge>
                <Badge variant="outline">45 Resolved Today</Badge>
              </div>
            </div>
            
            <Card>
              <CardHeader>
                <CardTitle>Recent Complaints</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {[
                    { id: 'C001', type: 'Missed Collection', location: 'Sector 12', status: 'pending', time: '2 hours ago' },
                    { id: 'C002', type: 'Overflowing Bin', location: 'Green Park', status: 'assigned', time: '4 hours ago' },
                    { id: 'C003', type: 'Damaged Bin', location: 'Market Area', status: 'resolved', time: '6 hours ago' }
                  ].map((complaint) => (
                    <div key={complaint.id} className="flex items-center justify-between p-4 bg-muted/20 rounded-lg">
                      <div>
                        <p className="font-medium text-foreground">{complaint.type}</p>
                        <p className="text-sm text-muted-foreground">{complaint.location} • {complaint.time}</p>
                      </div>
                      <div className="flex items-center space-x-3">
                        <Badge variant={
                          complaint.status === 'pending' ? 'destructive' :
                          complaint.status === 'assigned' ? 'default' : 'secondary'
                        }>
                          {complaint.status}
                        </Badge>
                        <Button variant="outline" size="sm">
                          {complaint.status === 'pending' ? 'Assign' : 'View'}
                        </Button>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Reports Tab */}
          <TabsContent value="reports" className="space-y-6">
            <div className="flex justify-between items-center">
              <h2 className="text-2xl font-bold text-foreground">Reports & Analytics</h2>
              <div className="flex space-x-2">
                <Button variant="outline">
                  <Calendar className="w-4 h-4 mr-2" />
                  Custom Date Range
                </Button>
                <Button>
                  <Download className="w-4 h-4 mr-2" />
                  Export Reports
                </Button>
              </div>
            </div>
            
            <div className="grid md:grid-cols-2 gap-6">
              <Card>
                <CardHeader>
                  <CardTitle>Collection Efficiency</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="h-64 bg-muted/20 rounded-lg flex items-center justify-center">
                    <div className="text-center">
                      <BarChart3 className="w-12 h-12 text-muted-foreground mx-auto mb-4" />
                      <p className="text-muted-foreground">Chart visualization here</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
              
              <Card>
                <CardHeader>
                  <CardTitle>Waste Trends</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="h-64 bg-muted/20 rounded-lg flex items-center justify-center">
                    <div className="text-center">
                      <TrendingUp className="w-12 h-12 text-muted-foreground mx-auto mb-4" />
                      <p className="text-muted-foreground">Trend analysis here</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
};

export default AdminDashboard;