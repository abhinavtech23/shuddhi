import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { 
  Brain, 
  TrendingUp, 
  MapPin, 
  Route, 
  AlertTriangle,
  BarChart3,
  Calendar,
  Zap,
  Target,
  Clock,
  Lightbulb,
  Activity
} from 'lucide-react';

const AIInsights: React.FC = () => {
  const [selectedTab, setSelectedTab] = useState('predictions');

  // Mock AI insights data
  const predictions = [
    {
      title: 'Waste Generation Spike',
      location: 'Market District',
      confidence: 94,
      timeframe: 'Next 3 days',
      impact: 'high',
      description: 'AI predicts 40% increase in waste generation due to upcoming festival season.',
      action: 'Deploy 2 additional collection vehicles'
    },
    {
      title: 'Bin Overflow Risk',
      location: 'Residential Complex A',
      confidence: 87,
      timeframe: 'Within 6 hours',
      impact: 'medium',
      description: 'Current fill rate suggests overflow by evening based on historical patterns.',
      action: 'Schedule immediate collection'
    },
    {
      title: 'Route Optimization Opportunity',
      location: 'Zone 5 Circuit',
      confidence: 91,
      timeframe: 'Immediate',
      impact: 'low',
      description: 'Alternative route can reduce collection time by 23% and fuel consumption by 15%.',
      action: 'Update GPS routing system'
    }
  ];

  const hotspots = [
    { area: 'Central Market', riskLevel: 95, reason: 'High footfall + Limited bins', severity: 'critical' },
    { area: 'University Campus', riskLevel: 78, reason: 'Student density fluctuation', severity: 'high' },
    { area: 'Shopping Mall', riskLevel: 65, reason: 'Weekend crowd patterns', severity: 'medium' },
    { area: 'Residential Block C', riskLevel: 45, reason: 'Seasonal variations', severity: 'low' }
  ];

  const optimizations = [
    {
      route: 'Route A-7',
      current: '2.5 hours',
      optimized: '1.8 hours',
      savings: '28%',
      co2Reduction: '15kg',
      status: 'recommended'
    },
    {
      route: 'Route B-12',
      current: '3.2 hours',
      optimized: '2.6 hours',
      savings: '19%',
      co2Reduction: '12kg',
      status: 'implemented'
    },
    {
      route: 'Route C-4',
      current: '1.9 hours',
      optimized: '1.4 hours',
      savings: '26%',
      co2Reduction: '8kg',
      status: 'testing'
    }
  ];

  const analytics = {
    predictionAccuracy: 94,
    routesOptimized: 23,
    fuelSaved: 1250,
    co2Reduced: 3800,
    overflowsPrevented: 156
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
          <div className="flex items-center space-x-3 mb-4">
            <div className="w-12 h-12 bg-gradient-to-r from-primary to-accent rounded-lg flex items-center justify-center">
              <Brain className="w-6 h-6 text-primary-foreground" />
            </div>
            <div>
              <h1 className="text-3xl font-bold text-foreground">AI Insights</h1>
              <p className="text-muted-foreground">Advanced analytics and predictive intelligence for waste management</p>
            </div>
          </div>
        </motion.div>

        {/* AI Performance Stats */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="grid grid-cols-2 md:grid-cols-5 gap-4 mb-8"
        >
          <Card>
            <CardContent className="p-4 text-center">
              <div className="text-2xl font-bold text-primary mb-1">{analytics.predictionAccuracy}%</div>
              <div className="text-xs text-muted-foreground">Prediction Accuracy</div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-4 text-center">
              <div className="text-2xl font-bold text-accent mb-1">{analytics.routesOptimized}</div>
              <div className="text-xs text-muted-foreground">Routes Optimized</div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-4 text-center">
              <div className="text-2xl font-bold text-success mb-1">{analytics.fuelSaved}L</div>
              <div className="text-xs text-muted-foreground">Fuel Saved</div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-4 text-center">
              <div className="text-2xl font-bold text-info mb-1">{analytics.co2Reduced}kg</div>
              <div className="text-xs text-muted-foreground">CO₂ Reduced</div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-4 text-center">
              <div className="text-2xl font-bold text-warning mb-1">{analytics.overflowsPrevented}</div>
              <div className="text-xs text-muted-foreground">Overflows Prevented</div>
            </CardContent>
          </Card>
        </motion.div>

        <Tabs value={selectedTab} onValueChange={setSelectedTab} className="space-y-6">
          <TabsList className="grid w-full grid-cols-3">
            <TabsTrigger value="predictions">Predictions</TabsTrigger>
            <TabsTrigger value="hotspots">Hotspot Analysis</TabsTrigger>
            <TabsTrigger value="optimization">Route Optimization</TabsTrigger>
          </TabsList>

          {/* Predictions Tab */}
          <TabsContent value="predictions" className="space-y-6">
            <div className="grid gap-6">
              {predictions.map((prediction, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: index * 0.1 }}
                >
                  <Card className="hover:shadow-lg transition-shadow">
                    <CardHeader>
                      <div className="flex items-start justify-between">
                        <div className="flex items-center space-x-3">
                          <div className={`w-10 h-10 rounded-full flex items-center justify-center ${
                            prediction.impact === 'high' ? 'bg-destructive/10 text-destructive' :
                            prediction.impact === 'medium' ? 'bg-warning/10 text-warning' :
                            'bg-info/10 text-info'
                          }`}>
                            <Zap className="w-5 h-5" />
                          </div>
                          <div>
                            <CardTitle className="text-lg">{prediction.title}</CardTitle>
                            <div className="flex items-center space-x-2 text-sm text-muted-foreground">
                              <MapPin className="w-3 h-3" />
                              <span>{prediction.location}</span>
                            </div>
                          </div>
                        </div>
                        <div className="text-right">
                          <Badge variant={
                            prediction.impact === 'high' ? 'destructive' :
                            prediction.impact === 'medium' ? 'default' : 'secondary'
                          }>
                            {prediction.confidence}% Confidence
                          </Badge>
                          <p className="text-sm text-muted-foreground mt-1">{prediction.timeframe}</p>
                        </div>
                      </div>
                    </CardHeader>
                    <CardContent>
                      <p className="text-muted-foreground mb-4">{prediction.description}</p>
                      <div className="flex items-center justify-between">
                        <div className="flex items-center space-x-2">
                          <Lightbulb className="w-4 h-4 text-accent" />
                          <span className="text-sm font-medium">Recommended Action:</span>
                          <span className="text-sm text-muted-foreground">{prediction.action}</span>
                        </div>
                        <Button size="sm" variant="outline">
                          Take Action
                        </Button>
                      </div>
                    </CardContent>
                  </Card>
                </motion.div>
              ))}
            </div>
          </TabsContent>

          {/* Hotspots Tab */}
          <TabsContent value="hotspots" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center space-x-2">
                  <AlertTriangle className="w-5 h-5 text-warning" />
                  <span>Overflow Risk Hotspots</span>
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid gap-4">
                  {hotspots.map((hotspot, index) => (
                    <motion.div
                      key={index}
                      initial={{ opacity: 0, scale: 0.95 }}
                      animate={{ opacity: 1, scale: 1 }}
                      transition={{ delay: index * 0.1 }}
                      className="flex items-center justify-between p-4 bg-muted/20 rounded-lg"
                    >
                      <div className="flex items-center space-x-4">
                        <div className={`w-12 h-12 rounded-full flex items-center justify-center font-bold ${
                          hotspot.severity === 'critical' ? 'bg-destructive text-destructive-foreground' :
                          hotspot.severity === 'high' ? 'bg-warning text-warning-foreground' :
                          hotspot.severity === 'medium' ? 'bg-info text-info-foreground' :
                          'bg-muted text-muted-foreground'
                        }`}>
                          {hotspot.riskLevel}
                        </div>
                        <div>
                          <p className="font-medium text-foreground">{hotspot.area}</p>
                          <p className="text-sm text-muted-foreground">{hotspot.reason}</p>
                        </div>
                      </div>
                      <div className="text-right">
                        <Badge variant={
                          hotspot.severity === 'critical' ? 'destructive' :
                          hotspot.severity === 'high' ? 'default' :
                          hotspot.severity === 'medium' ? 'secondary' : 'outline'
                        }>
                          {hotspot.severity}
                        </Badge>
                        <p className="text-xs text-muted-foreground mt-1">Risk Level</p>
                      </div>
                    </motion.div>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* Hotspot Map Placeholder */}
            <Card>
              <CardHeader>
                <CardTitle>Hotspot Heat Map</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="h-64 bg-muted/20 rounded-lg flex items-center justify-center">
                  <div className="text-center">
                    <MapPin className="w-12 h-12 text-muted-foreground mx-auto mb-4" />
                    <p className="text-muted-foreground">AI-powered heat map visualization</p>
                    <p className="text-sm text-muted-foreground mt-2">
                      Real-time hotspot detection and risk assessment
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Route Optimization Tab */}
          <TabsContent value="optimization" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center space-x-2">
                  <Route className="w-5 h-5 text-primary" />
                  <span>Smart Route Optimization</span>
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {optimizations.map((route, index) => (
                    <motion.div
                      key={index}
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: index * 0.1 }}
                      className="p-4 bg-muted/20 rounded-lg"
                    >
                      <div className="flex items-center justify-between mb-3">
                        <h3 className="font-medium text-foreground">{route.route}</h3>
                        <Badge variant={
                          route.status === 'implemented' ? 'secondary' :
                          route.status === 'recommended' ? 'default' : 'outline'
                        }>
                          {route.status}
                        </Badge>
                      </div>
                      
                      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-sm">
                        <div>
                          <p className="text-muted-foreground">Current Time</p>
                          <p className="font-medium text-foreground">{route.current}</p>
                        </div>
                        <div>
                          <p className="text-muted-foreground">Optimized Time</p>
                          <p className="font-medium text-accent">{route.optimized}</p>
                        </div>
                        <div>
                          <p className="text-muted-foreground">Time Savings</p>
                          <p className="font-medium text-success">{route.savings}</p>
                        </div>
                        <div>
                          <p className="text-muted-foreground">CO₂ Reduction</p>
                          <p className="font-medium text-info">{route.co2Reduction}</p>
                        </div>
                      </div>
                      
                      <div className="mt-3 pt-3 border-t border-border">
                        <Button size="sm" variant="outline" className="w-full">
                          <Activity className="w-4 h-4 mr-2" />
                          View Detailed Route Analysis
                        </Button>
                      </div>
                    </motion.div>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* Environmental Impact */}
            <Card>
              <CardHeader>
                <CardTitle>Environmental Impact</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid md:grid-cols-3 gap-6">
                  <div className="text-center">
                    <div className="w-16 h-16 bg-success/10 rounded-full flex items-center justify-center mx-auto mb-3">
                      <TrendingUp className="w-8 h-8 text-success" />
                    </div>
                    <h3 className="font-medium text-foreground mb-1">Fuel Efficiency</h3>
                    <p className="text-2xl font-bold text-success">+18%</p>
                    <p className="text-sm text-muted-foreground">Improvement this month</p>
                  </div>
                  
                  <div className="text-center">
                    <div className="w-16 h-16 bg-info/10 rounded-full flex items-center justify-center mx-auto mb-3">
                      <Target className="w-8 h-8 text-info" />
                    </div>
                    <h3 className="font-medium text-foreground mb-1">Route Efficiency</h3>
                    <p className="text-2xl font-bold text-info">92%</p>
                    <p className="text-sm text-muted-foreground">Average optimization</p>
                  </div>
                  
                  <div className="text-center">
                    <div className="w-16 h-16 bg-accent/10 rounded-full flex items-center justify-center mx-auto mb-3">
                      <Clock className="w-8 h-8 text-accent" />
                    </div>
                    <h3 className="font-medium text-foreground mb-1">Time Saved</h3>
                    <p className="text-2xl font-bold text-accent">245h</p>
                    <p className="text-sm text-muted-foreground">This month</p>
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

export default AIInsights;