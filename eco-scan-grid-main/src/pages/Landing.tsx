import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import LanguageSelector from '@/components/Layout/LanguageSelector';
import shuddihCityImage from '@/assets/shuddhi-city-vision.jpg';
import { useLanguage } from '@/contexts/LanguageContext';
import { 
  Shield, 
  Truck, 
  Users, 
  QrCode, 
  BarChart3, 
  MapPin, 
  Leaf,
  Award,
  Clock,
  CheckCircle 
} from 'lucide-react';

const Landing: React.FC = () => {
  const { t } = useLanguage();
  const features = [
    {
      icon: QrCode,
      title: t('landing.qr.title'),
      description: t('landing.qr.description')
    },
    {
      icon: BarChart3,
      title: t('landing.analytics.title'),
      description: t('landing.analytics.description')
    },
    {
      icon: MapPin,
      title: t('landing.tracking.title'),
      description: t('landing.tracking.description')
    },
    {
      icon: Award,
      title: t('landing.gamification.title'),
      description: t('landing.gamification.description')
    }
  ];

  const stats = [
    { number: '10,000+', label: t('landing.stats.bins') },
    { number: '500+', label: t('landing.stats.pickers') },
    { number: '95%', label: t('landing.stats.efficiency') },
    { number: '50+', label: t('landing.stats.zones') }
  ];

  return (
    <div className="min-h-screen bg-background">
      {/* Project Title */}
      <div className="text-center py-8 bg-gradient-to-r from-primary to-accent">
        <h1 className="text-6xl font-bold text-primary-foreground tracking-wider">
          SHUDDHI
        </h1>
      </div>
      
      {/* Hero Section */}
      <section className="relative py-20 overflow-hidden">
        {/* Background Gradient */}
        <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-background to-accent/5"></div>
        
        <div className="container mx-auto px-4 relative z-10">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            {/* Hero Content */}
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              className="space-y-8"
            >
              <div className="inline-flex items-center space-x-2 bg-accent/10 text-accent px-4 py-2 rounded-full text-sm font-medium">
                <Leaf className="w-4 h-4" />
                <span>{t('landing.smartCity')}</span>
              </div>
              
              <h1 className="text-5xl lg:text-6xl font-bold text-foreground leading-tight">
                {t('landing.heroTitle')}{' '}
                <span className="bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
                  {t('landing.heroSubtitle')}
                </span>
              </h1>
              
              <p className="text-xl text-muted-foreground max-w-lg">
                {t('landing.heroDescription')}
              </p>
              
              {/* CTA Buttons */}
              <div className="flex flex-wrap gap-4 items-center">
                <Button asChild size="lg" className="bg-primary hover:bg-primary/90 text-primary-foreground">
                  <Link to="/login">
                    <Shield className="w-5 h-5 mr-2" />
                    {t('landing.adminLogin')}
                  </Link>
                </Button>
                
                <Button asChild variant="outline" size="lg">
                  <Link to="/login?role=waste-picker">
                    <Truck className="w-5 h-5 mr-2" />
                    {t('landing.wastePickerLogin')}
                  </Link>
                </Button>
                
                <LanguageSelector />
              </div>
            </motion.div>
            
            {/* Vision City Image */}
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 1, delay: 0.3 }}
              className="relative"
            >
              <div className="rounded-2xl overflow-hidden shadow-2xl">
                <img 
                  src={shuddihCityImage} 
                  alt="SHUDDHI - Clean City Vision with Waste Management Trucks"
                  className="w-full h-[500px] object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent"></div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-16 bg-muted/30">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="grid grid-cols-2 lg:grid-cols-4 gap-8"
          >
            {stats.map((stat, index) => (
              <div key={index} className="text-center">
                <div className="text-3xl lg:text-4xl font-bold text-primary mb-2">
                  {stat.number}
                </div>
                <div className="text-muted-foreground">{stat.label}</div>
              </div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl font-bold text-foreground mb-4">
              {t('landing.features.title')}
            </h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              {t('landing.features.description')}
            </p>
          </motion.div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {features.map((feature, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                viewport={{ once: true }}
              >
                <Card className="h-full hover:shadow-lg transition-shadow">
                  <CardHeader className="text-center">
                    <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center mx-auto mb-4">
                      <feature.icon className="w-6 h-6 text-primary" />
                    </div>
                    <CardTitle className="text-lg">{feature.title}</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-muted-foreground text-center">{feature.description}</p>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Process Section */}
      <section className="py-20 bg-muted/30">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl font-bold text-foreground mb-4">
              {t('landing.howItWorks')}
            </h2>
            <p className="text-xl text-muted-foreground">
              {t('landing.processDescription')}
            </p>
          </motion.div>
          
          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                step: '01',
                title: t('landing.step1.title'),
                description: t('landing.step1.description'),
                icon: QrCode
              },
              {
                step: '02',
                title: t('landing.step2.title'),
                description: t('landing.step2.description'),
                icon: Clock
              },
              {
                step: '03',
                title: t('landing.step3.title'),
                description: t('landing.step3.description'),
                icon: CheckCircle
              }
            ].map((process, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.2 }}
                viewport={{ once: true }}
                className="text-center"
              >
                <div className="w-16 h-16 bg-primary rounded-full flex items-center justify-center mx-auto mb-6 text-primary-foreground font-bold text-xl">
                  {process.step}
                </div>
                <process.icon className="w-8 h-8 text-accent mx-auto mb-4" />
                <h3 className="text-xl font-semibold text-foreground mb-4">{process.title}</h3>
                <p className="text-muted-foreground">{process.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="text-center bg-gradient-to-r from-primary to-accent rounded-2xl p-12 text-primary-foreground"
          >
            <h2 className="text-4xl font-bold mb-4">
              {t('landing.cta.title')}
            </h2>
            <p className="text-xl opacity-90 mb-8 max-w-2xl mx-auto">
              {t('landing.cta.description')}
            </p>
            <div className="flex flex-wrap gap-4 justify-center">
              <Button asChild size="lg" variant="secondary">
                <Link to="/ai-insights">{t('landing.cta.viewInsights')}</Link>
              </Button>
              <Button asChild size="lg" variant="outline" className="bg-transparent border-primary-foreground text-primary-foreground hover:bg-primary-foreground hover:text-primary">
                <Link to="/login">{t('landing.cta.getStarted')}</Link>
              </Button>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
};

export default Landing;