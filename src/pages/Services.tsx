import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Link } from "react-router-dom";
import { ArrowRight, Zap, Car, Battery, CheckCircle, Phone } from "lucide-react";
import solarImage from "@/assets/solar-installation.jpg";
import evImage from "@/assets/ev-charging.jpg";
import batteryImage from "@/assets/battery-storage.jpg";

const Services = () => {
  const services = [
    {
      id: "solar",
      title: "Solar Panel Installation",
      description: "Harness the power of the sun with our premium solar panel systems. Designed for maximum efficiency and built to last.",
      image: solarImage,
      icon: <Zap className="h-8 w-8" />,
      features: [
        "High-efficiency panels with 25-year warranty",
        "Professional design and installation",
        "Real-time monitoring system",
        "Government incentives available",
        "Maintenance and support included",
        "Average 20% return on investment"
      ],
      benefits: "Reduce energy bills by up to 80%",
      startingPrice: "£5,999"
    },
    {
      id: "ev-charging",
      title: "EV Charging Solutions",
      description: "Fast, reliable electric vehicle charging stations for homes and businesses. Future-proof your property today.",
      image: evImage,
      icon: <Car className="h-8 w-8" />,
      features: [
        "Fast charging up to 22kW",
        "Smart charging capabilities",
        "Weather-resistant design",
        "Mobile app integration",
        "Load balancing technology",
        "Government grants available"
      ],
      benefits: "Charge your EV 3x faster than standard",
      startingPrice: "£899"
    },
    {
      id: "battery-storage",
      title: "Battery Storage Systems",
      description: "Store renewable energy for use anytime. Maximize your energy independence and reduce reliance on the grid.",
      image: batteryImage,
      icon: <Battery className="h-8 w-8" />,
      features: [
        "10-year warranty on all batteries",
        "Scalable storage capacity",
        "Backup power during outages",
        "Smart energy management",
        "Seamless integration with solar",
        "Remote monitoring included"
      ],
      benefits: "Power your home for up to 3 days",
      startingPrice: "£3,499"
    }
  ];

  const process = [
    {
      step: "01",
      title: "Free Consultation",
      description: "We assess your property and energy needs to design the perfect solution."
    },
    {
      step: "02",
      title: "Custom Design",
      description: "Our engineers create a tailored system optimized for your specific requirements."
    },
    {
      step: "03",
      title: "Professional Installation",
      description: "Certified technicians install your system with minimal disruption to your daily routine."
    },
    {
      step: "04",
      title: "Ongoing Support",
      description: "Comprehensive monitoring, maintenance, and support to maximize your investment."
    }
  ];

  return (
    <div className="min-h-screen pt-16">
      {/* Hero Section */}
      <section className="py-20 bg-gradient-subtle">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-4xl mx-auto text-center">
            <h1 className="text-4xl lg:text-5xl font-bold text-foreground mb-6">
              Complete <span className="text-bright-green">Renewable Energy</span> Solutions
            </h1>
            <p className="text-xl text-muted-foreground mb-8">
              From solar panels to EV charging and battery storage, we provide everything you need 
              to transition to clean, sustainable energy.
            </p>
            <Button variant="hero" size="lg" asChild>
              <Link to="/contact">
                Get Free Quote <ArrowRight className="ml-2 h-5 w-5" />
              </Link>
            </Button>
          </div>
        </div>
      </section>

      {/* Services Details */}
      <section className="py-20">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="space-y-24">
            {services.map((service, index) => (
              <div key={service.id} className={`grid lg:grid-cols-2 gap-12 items-center ${index % 2 === 1 ? 'lg:grid-flow-col-dense' : ''}`}>
                <div className={index % 2 === 1 ? 'lg:col-start-2' : ''}>
                  <div className="aspect-video rounded-lg overflow-hidden shadow-elevated">
                    <img
                      src={service.image}
                      alt={service.title}
                      className="w-full h-full object-cover"
                    />
                  </div>
                </div>
                
                <div className={index % 2 === 1 ? 'lg:col-start-1' : ''}>
                  <div className="flex items-center space-x-3 mb-4">
                    <div className="p-3 bg-bright-green/10 rounded-lg text-bright-green">
                      {service.icon}
                    </div>
                    <h2 className="text-3xl font-bold text-foreground">{service.title}</h2>
                  </div>
                  
                  <p className="text-xl text-muted-foreground mb-6">{service.description}</p>
                  
                  <div className="mb-6">
                    <h3 className="text-lg font-semibold text-foreground mb-3">Key Features:</h3>
                    <div className="grid md:grid-cols-2 gap-2">
                      {service.features.map((feature, featureIndex) => (
                        <div key={featureIndex} className="flex items-center space-x-2">
                          <CheckCircle className="h-4 w-4 text-bright-green flex-shrink-0" />
                          <span className="text-sm text-muted-foreground">{feature}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                  
                  <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between mb-6 p-4 bg-bright-green/5 rounded-lg">
                    <div>
                      <div className="text-sm text-muted-foreground">Starting from</div>
                      <div className="text-2xl font-bold text-bright-green">{service.startingPrice}</div>
                    </div>
                    <div className="text-sm text-muted-foreground italic mt-2 sm:mt-0">
                      {service.benefits}
                    </div>
                  </div>
                  
                  <div className="flex flex-col sm:flex-row gap-4">
                    <Button variant="hero" asChild>
                      <Link to="/contact">
                        Get Quote <ArrowRight className="ml-2 h-4 w-4" />
                      </Link>
                    </Button>
                    <Button variant="outline" asChild>
                      <Link to="/projects">View Projects</Link>
                    </Button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Process Section */}
      <section className="py-20 bg-secondary/50">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl lg:text-4xl font-bold text-foreground mb-4">Our Process</h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              From initial consultation to ongoing support, we make your renewable energy journey seamless and stress-free.
            </p>
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {process.map((item, index) => (
              <Card key={index} className="text-center hover:shadow-elevated transition-all duration-300">
                <CardHeader>
                  <div className="w-16 h-16 bg-gradient-accent rounded-full flex items-center justify-center mx-auto mb-4">
                    <span className="text-2xl font-bold text-primary-foreground">{item.step}</span>
                  </div>
                  <CardTitle className="text-xl">{item.title}</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground">{item.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-hero">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl lg:text-4xl font-bold text-primary-foreground mb-6">
            Ready to Transform Your Energy?
          </h2>
          <p className="text-xl text-primary-foreground/90 mb-8 max-w-2xl mx-auto">
            Contact our experts today for a free consultation and discover how much you could save 
            with renewable energy solutions.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button variant="hero-outline" size="lg" asChild>
              <Link to="/contact">
                <Phone className="mr-2 h-5 w-5" />
                0800 123 4567
              </Link>
            </Button>
            <Button variant="ghost" size="lg" className="text-primary-foreground border border-primary-foreground/30 hover:bg-primary-foreground/10" asChild>
              <Link to="/contact">Get Free Quote</Link>
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Services;