import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Progress } from '@/components/ui/progress';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { 
  QrCode, 
  Trophy, 
  Clock, 
  MapPin, 
  Truck, 
  BarChart3,
  Target,
  Wifi,
  WifiOff,
  CheckCircle,
  Calendar,
  Award
} from 'lucide-react';
import { useAuth } from '@/contexts/AuthContext';

const WastePickerDashboard: React.FC = () => {
  const { user } = useAuth();
  const [isOnline, setIsOnline] = useState(true);
  const [selectedTab, setSelectedTab] = useState('today');

  // Mock data
  const todayStats = {
    collected: 24,
    target: 30,
    efficiency: 95,
    earnings: 480,
    distance: 12.5
  };

  const recentCollections = [
    { id: 'BIN001', location: 'Sector 15, Block A', type: 'Wet Waste', time: '10:30 AM', weight: 25 },
    { id: 'BIN002', location: 'Green Park', type: 'Dry Waste', time: '11:15 AM', weight: 18 },
    { id: 'BIN003', location: 'Market Square', type: 'Mixed', time: '12:00 PM', weight: 30 },
    { id: 'BIN004', location: 'Residential Complex', type: 'Plastic', time: '12:45 PM', weight: 12 }
  ];

  const weeklyRanking = [
    { rank: 1, name: 'You', collections: 156, badge: 'gold' },
    { rank: 2, name: 'Priya Sharma', collections: 142, badge: 'silver' },
    { rank: 3, name: 'Amit Singh', collections: 138, badge: 'bronze' },
    { rank: 4, name: 'Sunita Devi', collections: 135, badge: null }
  ];

  const achievements = [
    { title: 'Early Bird', description: 'Started work before 6 AM for 5 days', earned: true },
    { title: 'Efficiency Master', description: 'Maintained 95%+ efficiency for a week', earned: true },
    { title: 'Distance Champion', description: 'Covered 100+ km in a week', earned: false },
    { title: 'Perfect Week', description: 'Zero missed collections for a week', earned: false }
  ];

  const handleQRScan = () => {
    // Mock QR scan functionality
    alert('QR Code scanner would open here. In production, this would use camera API.');
  };

  const syncOfflineData = () => {
    // Mock sync functionality
    alert('Syncing offline data... This would sync cached collections when back online.');
  };

  return (
    <div className="min-h-screen bg-background">
      <div className="container mx-auto px-4 py-6">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-8"
        >
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-3xl font-bold text-foreground">Welcome, {user?.name}</h1>
              <p className="text-muted-foreground">Waste Picker ID: {user?.pickerId} • Zone: {user?.zone}</p>
            </div>
            <div className="flex items-center space-x-2">
              {isOnline ? (
                <Badge variant="secondary" className="bg-accent/10 text-accent">
                  <Wifi className="w-3 h-3 mr-1" />
                  Online
                </Badge>
              ) : (
                <Badge variant="destructive">
                  <WifiOff className="w-3 h-3 mr-1" />
                  Offline
                </Badge>
              )}
            </div>
          </div>
        </motion.div>

        {/* Quick Actions */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8"
        >
          <Button 
            size="lg" 
            onClick={handleQRScan}
            className="h-20 bg-primary hover:bg-primary/90 text-primary-foreground"
          >
            <QrCode className="w-8 h-8 mr-3" />
            <div className="text-left">
              <div className="font-semibold">Scan QR Code</div>
              <div className="text-sm opacity-90">Log collection</div>
            </div>
          </Button>
          
          <Button 
            variant="outline" 
            size="lg"
            onClick={syncOfflineData}
            className="h-20"
          >
            <Truck className="w-8 h-8 mr-3" />
            <div className="text-left">
              <div className="font-semibold">Sync Data</div>
              <div className="text-sm text-muted-foreground">Upload offline logs</div>
            </div>
          </Button>
          
          <Button 
            variant="secondary" 
            size="lg"
            className="h-20"
          >
            <MapPin className="w-8 h-8 mr-3" />
            <div className="text-left">
              <div className="font-semibold">View Route</div>
              <div className="text-sm text-muted-foreground">Today's planned route</div>
            </div>
          </Button>
        </motion.div>

        {/* Today's Performance */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="mb-8"
        >
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center space-x-2">
                <Target className="w-5 h-5 text-primary" />
                <span>Today's Performance</span>
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-2 md:grid-cols-5 gap-6">
                <div className="text-center">
                  <div className="text-2xl font-bold text-primary">{todayStats.collected}</div>
                  <div className="text-sm text-muted-foreground">Collections</div>
                  <div className="text-xs text-muted-foreground">Target: {todayStats.target}</div>
                </div>
                <div className="text-center">
                  <div className="text-2xl font-bold text-accent">{todayStats.efficiency}%</div>
                  <div className="text-sm text-muted-foreground">Efficiency</div>
                </div>
                <div className="text-center">
                  <div className="text-2xl font-bold text-success">₹{todayStats.earnings}</div>
                  <div className="text-sm text-muted-foreground">Earnings</div>
                </div>
                <div className="text-center">
                  <div className="text-2xl font-bold text-info">{todayStats.distance} km</div>
                  <div className="text-sm text-muted-foreground">Distance</div>
                </div>
                <div className="text-center">
                  <div className="text-2xl font-bold text-warning">4.2</div>
                  <div className="text-sm text-muted-foreground">Avg Rating</div>
                </div>
              </div>
              
              <div className="mt-6">
                <div className="flex justify-between items-center mb-2">
                  <span className="text-sm font-medium">Daily Target Progress</span>
                  <span className="text-sm text-muted-foreground">{todayStats.collected}/{todayStats.target}</span>
                </div>
                <Progress value={(todayStats.collected / todayStats.target) * 100} className="h-3" />
              </div>
            </CardContent>
          </Card>
        </motion.div>

        <Tabs value={selectedTab} onValueChange={setSelectedTab} className="space-y-6">
          <TabsList className="grid w-full grid-cols-4">
            <TabsTrigger value="today">Today</TabsTrigger>
            <TabsTrigger value="history">History</TabsTrigger>
            <TabsTrigger value="ranking">Ranking</TabsTrigger>
            <TabsTrigger value="achievements">Achievements</TabsTrigger>
          </TabsList>

          {/* Today Tab */}
          <TabsContent value="today" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle>Recent Collections</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {recentCollections.map((collection) => (
                    <div key={collection.id} className="flex items-center justify-between p-4 bg-muted/20 rounded-lg">
                      <div className="flex items-center space-x-4">
                        <div className="w-10 h-10 bg-accent rounded-full flex items-center justify-center">
                          <CheckCircle className="w-5 h-5 text-accent-foreground" />
                        </div>
                        <div>
                          <p className="font-medium text-foreground">{collection.id}</p>
                          <p className="text-sm text-muted-foreground">{collection.location}</p>
                        </div>
                      </div>
                      <div className="text-right">
                        <p className="font-medium text-foreground">{collection.type}</p>
                        <p className="text-sm text-muted-foreground">{collection.time} • {collection.weight}kg</p>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* History Tab */}
          <TabsContent value="history" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center space-x-2">
                  <Calendar className="w-5 h-5" />
                  <span>Collection History</span>
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {[
                    { date: 'Today', collections: 24, earnings: 480, efficiency: 95 },
                    { date: 'Yesterday', collections: 28, earnings: 560, efficiency: 98 },
                    { date: '2 days ago', collections: 26, earnings: 520, efficiency: 92 },
                    { date: '3 days ago', collections: 30, earnings: 600, efficiency: 100 }
                  ].map((day, index) => (
                    <div key={index} className="flex items-center justify-between p-4 bg-muted/20 rounded-lg">
                      <div>
                        <p className="font-medium text-foreground">{day.date}</p>
                        <p className="text-sm text-muted-foreground">{day.collections} collections</p>
                      </div>
                      <div className="text-right">
                        <p className="font-medium text-foreground">₹{day.earnings}</p>
                        <p className="text-sm text-accent">{day.efficiency}% efficiency</p>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Ranking Tab */}
          <TabsContent value="ranking" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center space-x-2">
                  <Trophy className="w-5 h-5 text-warning" />
                  <span>Weekly Leaderboard</span>
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {weeklyRanking.map((picker) => (
                    <div 
                      key={picker.rank} 
                      className={`flex items-center justify-between p-4 rounded-lg ${
                        picker.name === 'You' ? 'bg-primary/10 border border-primary/20' : 'bg-muted/20'
                      }`}
                    >
                      <div className="flex items-center space-x-4">
                        <div className={`w-10 h-10 rounded-full flex items-center justify-center font-bold ${
                          picker.badge === 'gold' ? 'bg-warning text-warning-foreground' :
                          picker.badge === 'silver' ? 'bg-muted text-muted-foreground' :
                          picker.badge === 'bronze' ? 'bg-orange-500 text-white' :
                          'bg-muted text-muted-foreground'
                        }`}>
                          {picker.rank}
                        </div>
                        <div>
                          <p className={`font-medium ${picker.name === 'You' ? 'text-primary' : 'text-foreground'}`}>
                            {picker.name}
                          </p>
                          <p className="text-sm text-muted-foreground">{picker.collections} collections</p>
                        </div>
                      </div>
                      {picker.badge && (
                        <Trophy className={`w-6 h-6 ${
                          picker.badge === 'gold' ? 'text-warning' :
                          picker.badge === 'silver' ? 'text-muted-foreground' :
                          'text-orange-500'
                        }`} />
                      )}
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Achievements Tab */}
          <TabsContent value="achievements" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center space-x-2">
                  <Award className="w-5 h-5 text-accent" />
                  <span>Achievements & Badges</span>
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid md:grid-cols-2 gap-4">
                  {achievements.map((achievement, index) => (
                    <div 
                      key={index} 
                      className={`p-4 rounded-lg border-2 ${
                        achievement.earned 
                          ? 'bg-accent/10 border-accent/20' 
                          : 'bg-muted/20 border-muted opacity-60'
                      }`}
                    >
                      <div className="flex items-center space-x-3">
                        <div className={`w-12 h-12 rounded-full flex items-center justify-center ${
                          achievement.earned ? 'bg-accent text-accent-foreground' : 'bg-muted text-muted-foreground'
                        }`}>
                          <Award className="w-6 h-6" />
                        </div>
                        <div className="flex-1">
                          <p className="font-medium text-foreground">{achievement.title}</p>
                          <p className="text-sm text-muted-foreground">{achievement.description}</p>
                        </div>
                        {achievement.earned && (
                          <CheckCircle className="w-5 h-5 text-accent" />
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
};

export default WastePickerDashboard;