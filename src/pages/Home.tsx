import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Link } from "react-router-dom";
import { ArrowRight, CheckCircle, Users, Award, TrendingUp, Zap, Battery, Car } from "lucide-react";
import heroImage from "@/assets/hero-home.jpg";
import solarImage from "@/assets/solar-installation.jpg";
import evImage from "@/assets/ev-charging.jpg";
import batteryImage from "@/assets/battery-storage.jpg";

const Home = () => {
  const services = [
    {
      title: "Solar Panel Installation",
      description: "Premium solar panels for maximum energy efficiency and long-term savings.",
      image: solarImage,
      icon: <Zap className="h-6 w-6" />,
    },
    {
      title: "EV Charging Solutions",
      description: "Fast, reliable charging stations for homes and businesses across the UK.",
      image: evImage,
      icon: <Car className="h-6 w-6" />,
    },
    {
      title: "Battery Storage Systems",
      description: "Store renewable energy for use anytime, maximizing your independence.",
      image: batteryImage,
      icon: <Battery className="h-6 w-6" />,
    },
  ];

  const stats = [
    { label: "Homes Powered", value: "2,500+" },
    { label: "CO₂ Saved (tonnes)", value: "15,000+" },
    { label: "Years Experience", value: "12+" },
    { label: "Customer Satisfaction", value: "99%" },
  ];

  const benefits = [
    "Reduce energy bills by up to 80%",
    "Increase property value",
    "25-year warranty on all installations",
    "Government incentives and grants available",
    "Professional installation and support",
    "Monitoring and maintenance included",
  ];

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative h-[90vh] flex items-center">
        <div
          className="absolute inset-0 bg-cover bg-center bg-no-repeat"
          style={{ backgroundImage: `url(${heroImage})` }}
        >
          <div className="absolute inset-0 bg-gradient-to-r from-forest-green/90 via-forest-green/70 to-transparent" />
        </div>
        
        <div className="relative container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-primary-foreground mb-6">
              Power Your Future with
              <span className="text-bright-green"> Renewable Energy</span>
            </h1>
            <p className="text-xl text-primary-foreground/90 mb-8">
              Leading the UK towards Net Zero with innovative solar, EV charging, and battery storage solutions. 
              Join thousands of satisfied customers making the switch to sustainable energy.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <Button variant="hero" size="lg" asChild>
                <Link to="/contact">
                  Get Free Quote <ArrowRight className="ml-2 h-5 w-5" />
                </Link>
              </Button>
              <Button variant="hero-outline" size="lg" asChild>
                <Link to="/services">Learn More</Link>
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-12 bg-gradient-subtle">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
            {stats.map((stat, index) => (
              <div key={index} className="text-center">
                <div className="text-3xl lg:text-4xl font-bold text-forest-green mb-2">{stat.value}</div>
                <div className="text-muted-foreground">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section className="py-20">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl lg:text-4xl font-bold text-foreground mb-4">
              Complete Renewable Energy Solutions
            </h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              From design to installation, we provide end-to-end renewable energy solutions 
              tailored to your home or business needs.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {services.map((service, index) => (
              <Card key={index} className="group hover:shadow-elevated transition-all duration-300 overflow-hidden">
                <div className="aspect-video overflow-hidden">
                  <img
                    src={service.image}
                    alt={service.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                </div>
                <CardHeader>
                  <CardTitle className="flex items-center space-x-2">
                    <div className="p-2 bg-bright-green/10 rounded-lg text-bright-green">
                      {service.icon}
                    </div>
                    <span>{service.title}</span>
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground mb-4">{service.description}</p>
                  <Button variant="outline" asChild>
                    <Link to="/services">
                      Learn More <ArrowRight className="ml-2 h-4 w-4" />
                    </Link>
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Benefits Section */}
      <section className="py-20 bg-secondary/50">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl lg:text-4xl font-bold text-foreground mb-6">
                Why Choose Solaris Pulse?
              </h2>
              <p className="text-xl text-muted-foreground mb-8">
                With over 12 years of experience and thousands of successful installations, 
                we're the trusted choice for renewable energy in the UK.
              </p>
              
              <div className="grid gap-4">
                {benefits.map((benefit, index) => (
                  <div key={index} className="flex items-center space-x-3">
                    <CheckCircle className="h-5 w-5 text-bright-green flex-shrink-0" />
                    <span className="text-foreground">{benefit}</span>
                  </div>
                ))}
              </div>
              
              <div className="mt-8">
                <Button variant="accent" size="lg" asChild>
                  <Link to="/about">
                    Learn About Us <ArrowRight className="ml-2 h-5 w-5" />
                  </Link>
                </Button>
              </div>
            </div>
            
            <div className="grid grid-cols-2 gap-6">
              <Card className="text-center p-6">
                <Users className="h-8 w-8 text-bright-green mx-auto mb-4" />
                <h3 className="font-semibold text-foreground mb-2">Expert Team</h3>
                <p className="text-sm text-muted-foreground">Certified professionals with years of experience</p>
              </Card>
              <Card className="text-center p-6">
                <Award className="h-8 w-8 text-bright-green mx-auto mb-4" />
                <h3 className="font-semibold text-foreground mb-2">Award Winning</h3>
                <p className="text-sm text-muted-foreground">Recognized for excellence in renewable energy</p>
              </Card>
              <Card className="text-center p-6">
                <TrendingUp className="h-8 w-8 text-bright-green mx-auto mb-4" />
                <h3 className="font-semibold text-foreground mb-2">Proven Results</h3>
                <p className="text-sm text-muted-foreground">Thousands of satisfied customers</p>
              </Card>
              <Card className="text-center p-6">
                <CheckCircle className="h-8 w-8 text-bright-green mx-auto mb-4" />
                <h3 className="font-semibold text-foreground mb-2">Guaranteed</h3>
                <p className="text-sm text-muted-foreground">25-year warranty on all installations</p>
              </Card>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-hero">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl lg:text-4xl font-bold text-primary-foreground mb-6">
            Ready to Make the Switch?
          </h2>
          <p className="text-xl text-primary-foreground/90 mb-8 max-w-2xl mx-auto">
            Join thousands of UK homes and businesses already saving money and reducing their carbon footprint. 
            Get your free, no-obligation quote today.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button variant="hero-outline" size="lg" asChild>
              <Link to="/contact">
                Get Free Quote <ArrowRight className="ml-2 h-5 w-5" />
              </Link>
            </Button>
            <Button variant="ghost" size="lg" className="text-primary-foreground border border-primary-foreground/30 hover:bg-primary-foreground/10" asChild>
              <Link to="/projects">View Projects</Link>
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;