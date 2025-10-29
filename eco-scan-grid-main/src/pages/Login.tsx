import React, { useState } from 'react';
import { useNavigate, useSearchParams, Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { useAuth, UserRole } from '@/contexts/AuthContext';
import { Shield, Truck, Users, Eye, EyeOff, AlertCircle } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';

const Login: React.FC = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();
  const { login } = useAuth();
  const { toast } = useToast();
  
  const defaultRole = searchParams.get('role') as UserRole || 'admin';
  const [selectedRole, setSelectedRole] = useState<UserRole>(defaultRole);

  const roleConfig = {
    admin: {
      icon: Shield,
      title: 'Admin Login',
      description: 'Access administrative dashboard and system controls',
      color: 'text-primary',
      redirectPath: '/admin'
    },
    'waste-picker': {
      icon: Truck,
      title: 'Waste Picker Login',
      description: 'Access your collection dashboard and QR scanner',
      color: 'text-accent',
      redirectPath: '/waste-picker'
    },
    citizen: {
      icon: Users,
      title: 'Citizen Login',
      description: 'Access public information and report issues',
      color: 'text-info',
      redirectPath: '/citizen'
    }
  };

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);

    try {
      const success = await login(email, password, selectedRole);
      
      if (success) {
        toast({
          title: 'Login Successful',
          description: `Welcome to the ${roleConfig[selectedRole!].title.toLowerCase()}!`,
        });
        navigate(roleConfig[selectedRole!].redirectPath);
      } else {
        toast({
          title: 'Login Failed',
          description: 'Invalid credentials. Please try again.',
          variant: 'destructive',
        });
      }
    } catch (error) {
      toast({
        title: 'Login Error',
        description: 'An error occurred during login. Please try again.',
        variant: 'destructive',
      });
    } finally {
      setIsLoading(false);
    }
  };

  const fillDemoCredentials = () => {
    setEmail('demo@smartcity.gov');
    setPassword('demo123');
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-primary/5 via-background to-accent/5 flex items-center justify-center p-4">
      <motion.div
        initial={{ opacity: 0, y: 50 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="w-full max-w-md"
      >
        <Card className="shadow-xl">
          <CardHeader className="text-center space-y-4">
            <div className="flex justify-center">
              <div className="w-12 h-12 bg-primary rounded-lg flex items-center justify-center">
                <div className="w-6 h-6 bg-primary-foreground rounded-sm"></div>
              </div>
            </div>
            <div>
              <CardTitle className="text-2xl font-bold">Smart City Portal</CardTitle>
              <p className="text-muted-foreground">Waste Management System</p>
            </div>
          </CardHeader>
          
          <CardContent>
            <Tabs value={selectedRole || 'admin'} onValueChange={(value) => setSelectedRole(value as UserRole)}>
              <TabsList className="grid w-full grid-cols-3 mb-6">
                <TabsTrigger value="admin" className="text-xs">Admin</TabsTrigger>
                <TabsTrigger value="waste-picker" className="text-xs">Picker</TabsTrigger>
                <TabsTrigger value="citizen" className="text-xs">Citizen</TabsTrigger>
              </TabsList>
              
              {Object.entries(roleConfig).map(([role, config]) => (
                <TabsContent key={role} value={role} className="space-y-6">
                  <div className="text-center space-y-2">
                    <config.icon className={`w-8 h-8 mx-auto ${config.color}`} />
                    <h3 className="text-lg font-semibold">{config.title}</h3>
                    <p className="text-sm text-muted-foreground">{config.description}</p>
                  </div>
                  
                  <form onSubmit={handleLogin} className="space-y-4">
                    <div className="space-y-2">
                      <Label htmlFor="email">Email Address</Label>
                      <Input
                        id="email"
                        type="email"
                        placeholder="Enter your email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        required
                      />
                    </div>
                    
                    <div className="space-y-2">
                      <Label htmlFor="password">Password</Label>
                      <div className="relative">
                        <Input
                          id="password"
                          type={showPassword ? 'text' : 'password'}
                          placeholder="Enter your password"
                          value={password}
                          onChange={(e) => setPassword(e.target.value)}
                          required
                        />
                        <Button
                          type="button"
                          variant="ghost"
                          size="sm"
                          className="absolute right-0 top-0 h-full px-3 py-2 hover:bg-transparent"
                          onClick={() => setShowPassword(!showPassword)}
                        >
                          {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                        </Button>
                      </div>
                    </div>
                    
                    <Button
                      type="submit"
                      className="w-full"
                      disabled={isLoading}
                    >
                      {isLoading ? (
                        <div className="flex items-center space-x-2">
                          <div className="w-4 h-4 border-2 border-primary-foreground border-t-transparent rounded-full animate-spin"></div>
                          <span>Signing In...</span>
                        </div>
                      ) : (
                        `Sign In as ${config.title.split(' ')[0]}`
                      )}
                    </Button>
                  </form>
                </TabsContent>
              ))}
            </Tabs>
            
            {/* Demo Credentials */}
            <div className="mt-6 p-4 bg-muted/50 rounded-lg">
              <div className="flex items-start space-x-2">
                <AlertCircle className="w-4 h-4 text-accent mt-0.5" />
                <div className="space-y-2">
                  <p className="text-sm font-medium">Demo Credentials</p>
                  <p className="text-xs text-muted-foreground">
                    Email: demo@smartcity.gov<br />
                    Password: demo123
                  </p>
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={fillDemoCredentials}
                    className="text-xs"
                  >
                    Use Demo Credentials
                  </Button>
                </div>
              </div>
            </div>
            
            <div className="mt-6 text-center space-y-2">
              <p className="text-sm text-muted-foreground">
                Don't need to login?{' '}
                <Link to="/citizen" className="text-primary hover:underline">
                  Visit Citizen Portal
                </Link>
              </p>
              <p className="text-xs text-muted-foreground">
                <Link to="/" className="hover:underline">
                  ← Back to Home
                </Link>
              </p>
            </div>
          </CardContent>
        </Card>
      </motion.div>
    </div>
  );
};

export default Login;