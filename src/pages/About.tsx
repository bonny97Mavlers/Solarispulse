import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Link } from "react-router-dom";
import { ArrowRight, Target, Heart, Shield, Users } from "lucide-react";

const About = () => {
  const values = [
    {
      icon: <Target className="h-8 w-8" />,
      title: "Mission Driven",
      description: "Committed to helping the UK achieve Net Zero through innovative renewable energy solutions."
    },
    {
      icon: <Heart className="h-8 w-8" />,
      title: "Customer First",
      description: "Every decision we make puts our customers' needs and satisfaction at the center."
    },
    {
      icon: <Shield className="h-8 w-8" />,
      title: "Quality Assured",
      description: "Only the highest quality products with comprehensive warranties and ongoing support."
    },
    {
      icon: <Users className="h-8 w-8" />,
      title: "Expert Team",
      description: "Certified professionals with decades of combined experience in renewable energy."
    }
  ];

  const timeline = [
    {
      year: "2012",
      title: "Company Founded",
      description: "Started with a vision to make renewable energy accessible to every UK household."
    },
    {
      year: "2015",
      title: "1,000th Installation",
      description: "Reached our first major milestone with over 1,000 successful solar installations."
    },
    {
      year: "2018",
      title: "EV Charging Launch",
      description: "Expanded services to include electric vehicle charging solutions."
    },
    {
      year: "2020",
      title: "Battery Storage",
      description: "Added cutting-edge battery storage systems to our service portfolio."
    },
    {
      year: "2024",
      title: "Industry Leaders",
      description: "Now one of the UK's leading renewable energy companies with 2,500+ installations."
    }
  ];

  return (
    <div className="min-h-screen pt-16">
      {/* Hero Section */}
      <section className="py-20 bg-gradient-subtle">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-4xl mx-auto text-center">
            <h1 className="text-4xl lg:text-5xl font-bold text-foreground mb-6">
              Powering Britain's <span className="text-bright-green">Sustainable Future</span>
            </h1>
            <p className="text-xl text-muted-foreground mb-8">
              For over 12 years, Solaris Pulse has been at the forefront of the UK's renewable energy revolution. 
              We're more than just an energy company – we're your partners in creating a sustainable tomorrow.
            </p>
            <Button variant="hero" size="lg" asChild>
              <Link to="/contact">
                Start Your Journey <ArrowRight className="ml-2 h-5 w-5" />
              </Link>
            </Button>
          </div>
        </div>
      </section>

      {/* Our Story */}
      <section className="py-20">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl lg:text-4xl font-bold text-foreground mb-6">Our Story</h2>
              <div className="space-y-4 text-muted-foreground">
                <p>
                  Solaris Pulse was born from a simple belief: every home and business in the UK should have access 
                  to clean, affordable renewable energy. Founded in 2012 by a team of engineers and environmental 
                  advocates, we set out to make this vision a reality.
                </p>
                <p>
                  What started as a small solar installation company has grown into one of the UK's most trusted 
                  renewable energy providers. We've helped thousands of families and businesses reduce their carbon 
                  footprint while saving money on energy bills.
                </p>
                <p>
                  Today, we're proud to offer comprehensive renewable energy solutions including solar panels, 
                  EV charging stations, and battery storage systems. Our commitment to quality, innovation, and 
                  customer service has made us a leader in the industry.
                </p>
              </div>
            </div>
            <div className="bg-gradient-hero rounded-lg p-8 text-primary-foreground">
              <h3 className="text-2xl font-bold mb-4">Our Impact</h3>
              <div className="grid grid-cols-2 gap-6">
                <div>
                  <div className="text-3xl font-bold text-bright-green mb-2">2,500+</div>
                  <div className="text-sm">Homes Powered</div>
                </div>
                <div>
                  <div className="text-3xl font-bold text-bright-green mb-2">15,000+</div>
                  <div className="text-sm">Tonnes CO₂ Saved</div>
                </div>
                <div>
                  <div className="text-3xl font-bold text-bright-green mb-2">£2.5M+</div>
                  <div className="text-sm">Customer Savings</div>
                </div>
                <div>
                  <div className="text-3xl font-bold text-bright-green mb-2">99%</div>
                  <div className="text-sm">Satisfaction Rate</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="py-20 bg-secondary/50">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl lg:text-4xl font-bold text-foreground mb-4">Our Values</h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              These core principles guide everything we do and shape how we serve our customers and community.
            </p>
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {values.map((value, index) => (
              <Card key={index} className="text-center hover:shadow-elevated transition-all duration-300">
                <CardHeader>
                  <div className="flex justify-center mb-4">
                    <div className="p-3 bg-bright-green/10 rounded-lg text-bright-green">
                      {value.icon}
                    </div>
                  </div>
                  <CardTitle>{value.title}</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground">{value.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Timeline */}
      <section className="py-20">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl lg:text-4xl font-bold text-foreground mb-4">Our Journey</h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              From humble beginnings to industry leadership – discover the milestones that shaped our company.
            </p>
          </div>
          
          <div className="max-w-4xl mx-auto">
            <div className="relative">
              {/* Timeline line */}
              <div className="absolute left-4 md:left-1/2 md:transform md:-translate-x-px h-full w-0.5 bg-bright-green"></div>
              
              {timeline.map((item, index) => (
                <div key={index} className={`relative flex items-center mb-8 ${index % 2 === 0 ? 'md:flex-row' : 'md:flex-row-reverse'}`}>
                  {/* Timeline dot */}
                  <div className="absolute left-0 md:left-1/2 md:transform md:-translate-x-1/2 w-8 h-8 bg-bright-green rounded-full flex items-center justify-center">
                    <div className="w-3 h-3 bg-primary-foreground rounded-full"></div>
                  </div>
                  
                  {/* Content */}
                  <div className={`ml-12 md:ml-0 md:w-1/2 ${index % 2 === 0 ? 'md:pr-8' : 'md:pl-8'}`}>
                    <Card className="hover:shadow-soft transition-all duration-300">
                      <CardHeader>
                        <div className="flex items-center space-x-2">
                          <span className="px-3 py-1 bg-bright-green text-primary-foreground rounded-full text-sm font-bold">
                            {item.year}
                          </span>
                        </div>
                        <CardTitle className="text-xl">{item.title}</CardTitle>
                      </CardHeader>
                      <CardContent>
                        <p className="text-muted-foreground">{item.description}</p>
                      </CardContent>
                    </Card>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-hero">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl lg:text-4xl font-bold text-primary-foreground mb-6">
            Ready to Join Our Mission?
          </h2>
          <p className="text-xl text-primary-foreground/90 mb-8 max-w-2xl mx-auto">
            Be part of the UK's renewable energy future. Let's work together to create a more sustainable tomorrow.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button variant="hero-outline" size="lg" asChild>
              <Link to="/contact">
                Get Started Today <ArrowRight className="ml-2 h-5 w-5" />
              </Link>
            </Button>
            <Button variant="ghost" size="lg" className="text-primary-foreground border border-primary-foreground/30 hover:bg-primary-foreground/10" asChild>
              <Link to="/services">View Services</Link>
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
};

export default About;