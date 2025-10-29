import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Badge } from '@/components/ui/badge';
import { 
  MapPin, 
  Search, 
  AlertTriangle, 
  Trophy, 
  Clock, 
  CheckCircle,
  Camera,
  Phone,
  Mail,
  Star,
  TrendingUp,
  Calendar
} from 'lucide-react';
import { useToast } from '@/hooks/use-toast';

const CitizenDashboard: React.FC = () => {
  const [pincode, setPincode] = useState('');
  const [selectedTab, setSelectedTab] = useState('status');
  const [complaintForm, setComplaintForm] = useState({
    name: '',
    phone: '',
    location: '',
    issue: '',
    description: ''
  });
  const { toast } = useToast();

  // Mock data
  const areaData = {
    area: 'Green Park, Sector 15',
    lastCollection: '2 hours ago',
    nextCollection: 'Tomorrow at 7:00 AM',
    cleanliness: 85,
    rank: 12
  };

  const rankings = [
    { rank: 1, area: 'Model Town', score: 98, change: '+2' },
    { rank: 2, area: 'City Center', score: 95, change: '+1' },
    { rank: 3, area: 'Business District', score: 92, change: '0' },
    { rank: 4, area: 'Green Valley', score: 90, change: '-1' },
    { rank: 5, area: 'Park View', score: 88, change: '+3' }
  ];

  const recentComplaints = [
    { id: 'C001', issue: 'Overflowing bin', status: 'resolved', time: '2 days ago' },
    { id: 'C002', issue: 'Missed collection', status: 'in-progress', time: '1 week ago' },
    { id: 'C003', issue: 'Damaged bin', status: 'resolved', time: '2 weeks ago' }
  ];

  const handleSearch = () => {
    if (!pincode.trim()) {
      toast({
        title: 'Invalid Pincode',
        description: 'Please enter a valid pincode to search.',
        variant: 'destructive',
      });
      return;
    }
    
    toast({
      title: 'Area Information',
      description: `Showing data for pincode: ${pincode}`,
    });
  };

  const handleComplaintSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    // Mock submission
    toast({
      title: 'Complaint Submitted',
      description: 'Your complaint has been registered. You will receive updates via SMS.',
    });
    
    // Reset form
    setComplaintForm({
      name: '',
      phone: '',
      location: '',
      issue: '',
      description: ''
    });
  };

  const detectLocation = () => {
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        (position) => {
          // Mock location detection
          setComplaintForm(prev => ({
            ...prev,
            location: 'Current Location (Auto-detected)'
          }));
          toast({
            title: 'Location Detected',
            description: 'Your current location has been auto-filled.',
          });
        },
        () => {
          toast({
            title: 'Location Error',
            description: 'Unable to detect location. Please enter manually.',
            variant: 'destructive',
          });
        }
      );
    }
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
          <h1 className="text-3xl font-bold text-foreground mb-2">Citizen Portal</h1>
          <p className="text-muted-foreground">Check waste collection status and report issues in your area</p>
        </motion.div>

        {/* Area Search */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="mb-8"
        >
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center space-x-2">
                <Search className="w-5 h-5" />
                <span>Check Your Area Status</span>
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="flex space-x-4">
                <div className="flex-1">
                  <Label htmlFor="pincode">Enter Pincode or Area Name</Label>
                  <Input
                    id="pincode"
                    placeholder="e.g., 110001 or Green Park"
                    value={pincode}
                    onChange={(e) => setPincode(e.target.value)}
                    className="mt-1"
                  />
                </div>
                <Button onClick={handleSearch} className="mt-6">
                  <Search className="w-4 h-4 mr-2" />
                  Search
                </Button>
              </div>
            </CardContent>
          </Card>
        </motion.div>

        <Tabs value={selectedTab} onValueChange={setSelectedTab} className="space-y-6">
          <TabsList className="grid w-full grid-cols-3">
            <TabsTrigger value="status">Area Status</TabsTrigger>
            <TabsTrigger value="report">Report Issue</TabsTrigger>
            <TabsTrigger value="rankings">Rankings</TabsTrigger>
          </TabsList>

          {/* Area Status Tab */}
          <TabsContent value="status" className="space-y-6">
            <div className="grid md:grid-cols-2 gap-6">
              {/* Collection Status */}
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center space-x-2">
                    <MapPin className="w-5 h-5 text-primary" />
                    <span>Collection Status</span>
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div>
                    <p className="text-sm text-muted-foreground">Area</p>
                    <p className="font-medium text-foreground">{areaData.area}</p>
                  </div>
                  
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <p className="text-sm text-muted-foreground">Last Collection</p>
                      <div className="flex items-center space-x-2">
                        <CheckCircle className="w-4 h-4 text-accent" />
                        <p className="font-medium text-foreground">{areaData.lastCollection}</p>
                      </div>
                    </div>
                    
                    <div>
                      <p className="text-sm text-muted-foreground">Next Collection</p>
                      <div className="flex items-center space-x-2">
                        <Clock className="w-4 h-4 text-warning" />
                        <p className="font-medium text-foreground">{areaData.nextCollection}</p>
                      </div>
                    </div>
                  </div>
                  
                  <div>
                    <div className="flex justify-between items-center mb-2">
                      <span className="text-sm font-medium">Cleanliness Score</span>
                      <span className="text-sm text-muted-foreground">{areaData.cleanliness}/100</span>
                    </div>
                    <div className="w-full bg-muted rounded-full h-3">
                      <div 
                        className="bg-gradient-to-r from-accent to-primary h-3 rounded-full transition-all"
                        style={{ width: `${areaData.cleanliness}%` }}
                      ></div>
                    </div>
                  </div>
                  
                  <div className="pt-4 border-t border-border">
                    <div className="flex items-center justify-between">
                      <span className="text-sm text-muted-foreground">Area Rank</span>
                      <div className="flex items-center space-x-2">
                        <Trophy className="w-4 h-4 text-warning" />
                        <span className="font-bold text-primary">#{areaData.rank}</span>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* Recent Activity */}
              <Card>
                <CardHeader>
                  <CardTitle>Your Recent Reports</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3">
                    {recentComplaints.map((complaint) => (
                      <div key={complaint.id} className="flex items-center justify-between p-3 bg-muted/30 rounded-lg">
                        <div>
                          <p className="font-medium text-foreground capitalize">{complaint.issue}</p>
                          <p className="text-sm text-muted-foreground">{complaint.time}</p>
                        </div>
                        <Badge variant={
                          complaint.status === 'resolved' ? 'secondary' :
                          complaint.status === 'in-progress' ? 'default' : 'destructive'
                        }>
                          {complaint.status}
                        </Badge>
                      </div>
                    ))}
                    
                    {recentComplaints.length === 0 && (
                      <div className="text-center py-8">
                        <AlertTriangle className="w-12 h-12 text-muted-foreground mx-auto mb-4" />
                        <p className="text-muted-foreground">No reports yet</p>
                        <p className="text-sm text-muted-foreground">Help keep your area clean by reporting issues</p>
                      </div>
                    )}
                  </div>
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          {/* Report Issue Tab */}
          <TabsContent value="report" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center space-x-2">
                  <AlertTriangle className="w-5 h-5 text-warning" />
                  <span>Report a Problem</span>
                </CardTitle>
              </CardHeader>
              <CardContent>
                <form onSubmit={handleComplaintSubmit} className="space-y-6">
                  <div className="grid md:grid-cols-2 gap-4">
                    <div>
                      <Label htmlFor="name">Full Name *</Label>
                      <Input
                        id="name"
                        placeholder="Enter your full name"
                        value={complaintForm.name}
                        onChange={(e) => setComplaintForm(prev => ({ ...prev, name: e.target.value }))}
                        required
                      />
                    </div>
                    
                    <div>
                      <Label htmlFor="phone">Phone Number *</Label>
                      <Input
                        id="phone"
                        type="tel"
                        placeholder="Enter your phone number"
                        value={complaintForm.phone}
                        onChange={(e) => setComplaintForm(prev => ({ ...prev, phone: e.target.value }))}
                        required
                      />
                    </div>
                  </div>
                  
                  <div>
                    <Label htmlFor="location">Location *</Label>
                    <div className="flex space-x-2">
                      <Input
                        id="location"
                        placeholder="Enter location or address"
                        value={complaintForm.location}
                        onChange={(e) => setComplaintForm(prev => ({ ...prev, location: e.target.value }))}
                        required
                        className="flex-1"
                      />
                      <Button type="button" variant="outline" onClick={detectLocation}>
                        <MapPin className="w-4 h-4" />
                      </Button>
                    </div>
                  </div>
                  
                  <div>
                    <Label htmlFor="issue">Issue Type *</Label>
                    <select
                      id="issue"
                      className="w-full p-2 border border-border rounded-md bg-background"
                      value={complaintForm.issue}
                      onChange={(e) => setComplaintForm(prev => ({ ...prev, issue: e.target.value }))}
                      required
                    >
                      <option value="">Select issue type</option>
                      <option value="overflowing-bin">Overflowing Bin</option>
                      <option value="missed-collection">Missed Collection</option>
                      <option value="damaged-bin">Damaged Bin</option>
                      <option value="illegal-dumping">Illegal Dumping</option>
                      <option value="other">Other</option>
                    </select>
                  </div>
                  
                  <div>
                    <Label htmlFor="description">Description</Label>
                    <Textarea
                      id="description"
                      placeholder="Provide details about the issue..."
                      value={complaintForm.description}
                      onChange={(e) => setComplaintForm(prev => ({ ...prev, description: e.target.value }))}
                      rows={4}
                    />
                  </div>
                  
                  <div className="flex items-center space-x-4">
                    <Button type="button" variant="outline">
                      <Camera className="w-4 h-4 mr-2" />
                      Add Photo
                    </Button>
                    <p className="text-sm text-muted-foreground">
                      Photos help us resolve issues faster
                    </p>
                  </div>
                  
                  <Button type="submit" className="w-full">
                    Submit Report
                  </Button>
                </form>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Rankings Tab */}
          <TabsContent value="rankings" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center space-x-2">
                  <Trophy className="w-5 h-5 text-warning" />
                  <span>Cleanliness Rankings</span>
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {rankings.map((area) => (
                    <div key={area.rank} className="flex items-center justify-between p-4 bg-muted/20 rounded-lg">
                      <div className="flex items-center space-x-4">
                        <div className={`w-10 h-10 rounded-full flex items-center justify-center font-bold ${
                          area.rank === 1 ? 'bg-warning text-warning-foreground' :
                          area.rank === 2 ? 'bg-muted text-muted-foreground' :
                          area.rank === 3 ? 'bg-orange-500 text-white' :
                          'bg-muted text-muted-foreground'
                        }`}>
                          {area.rank}
                        </div>
                        <div>
                          <p className="font-medium text-foreground">{area.area}</p>
                          <p className="text-sm text-muted-foreground">Score: {area.score}/100</p>
                        </div>
                      </div>
                      <div className="flex items-center space-x-2">
                        <div className={`flex items-center text-sm ${
                          area.change.startsWith('+') ? 'text-accent' :
                          area.change.startsWith('-') ? 'text-destructive' : 'text-muted-foreground'
                        }`}>
                          <TrendingUp className="w-3 h-3 mr-1" />
                          {area.change}
                        </div>
                        {area.rank <= 3 && (
                          <Trophy className="w-5 h-5 text-warning" />
                        )}
                      </div>
                    </div>
                  ))}
                </div>
                
                <div className="mt-6 p-4 bg-primary/5 rounded-lg">
                  <div className="flex items-center space-x-3">
                    <Star className="w-6 h-6 text-primary" />
                    <div>
                      <p className="font-medium text-foreground">Gamification Rewards</p>
                      <p className="text-sm text-muted-foreground">
                        Top-ranking areas receive special recognition and improved services
                      </p>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
};

export default CitizenDashboard;