import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Link } from "react-router-dom";
import { ArrowRight, MapPin, Calendar, Zap, TrendingUp } from "lucide-react";

const Projects = () => {
  const projects = [
    {
      id: 1,
      title: "Residential Solar Array - Manchester",
      location: "Manchester, Greater Manchester",
      type: "Solar Installation",
      date: "March 2024",
      capacity: "8.5kW",
      savings: "£1,200/year",
      description: "Complete solar panel installation for a 4-bedroom family home, including battery storage and EV charging point.",
      features: ["20 x 425W Solar Panels", "10kWh Battery Storage", "7kW EV Charger", "Smart Monitoring System"],
      image: "/api/placeholder/600/400"
    },
    {
      id: 2,
      title: "Office Complex EV Hub - Birmingham",
      location: "Birmingham, West Midlands",
      type: "EV Charging",
      date: "February 2024",
      capacity: "12 x 22kW",
      savings: "50% charging costs",
      description: "Commercial EV charging hub installation for a modern office complex serving 200+ employees.",
      features: ["12 x Rapid Chargers", "Load Management", "Payment Integration", "24/7 Support"],
      image: "/api/placeholder/600/400"
    },
    {
      id: 3,
      title: "Farm Solar & Storage - Yorkshire",
      location: "Harrogate, North Yorkshire",
      type: "Solar + Battery",
      date: "January 2024",
      capacity: "45kW Solar + 50kWh Storage",
      savings: "£3,800/year",
      description: "Large-scale agricultural installation providing energy independence for a working farm operation.",
      features: ["100 x 450W Solar Panels", "50kWh Commercial Battery", "Agricultural Mount System", "Weather Monitoring"],
      image: "/api/placeholder/600/400"
    },
    {
      id: 4,
      title: "School Solar Project - Bristol",
      location: "Bristol, South West",
      type: "Educational Solar",
      date: "December 2023",
      capacity: "25kW",
      savings: "£2,100/year",
      description: "Educational solar installation with learning dashboard for students to monitor renewable energy generation.",
      features: ["60 x 415W Solar Panels", "Educational Dashboard", "Safety Systems", "Curriculum Integration"],
      image: "/api/placeholder/600/400"
    },
    {
      id: 5,
      title: "Retail Chain Upgrade - London",
      location: "London, Greater London",
      type: "Commercial Solar",
      date: "November 2023",
      capacity: "75kW",
      savings: "£6,500/year",
      description: "Multi-site commercial solar installation across 5 retail locations in the London area.",
      features: ["180 x 415W Solar Panels", "Remote Monitoring", "Multi-Site Management", "Performance Analytics"],
      image: "/api/placeholder/600/400"
    },
    {
      id: 6,
      title: "Housing Development - Leeds",
      location: "Leeds, West Yorkshire",
      type: "Residential Development",
      date: "October 2023",
      capacity: "120kW Total",
      savings: "£850/home/year",
      description: "New build housing development with integrated solar and EV charging infrastructure.",
      features: ["30 Homes with Solar", "Community EV Hub", "Smart Grid Integration", "Future-Ready Design"],
      image: "/api/placeholder/600/400"
    }
  ];

  const stats = [
    { label: "Total Capacity Installed", value: "2.5MW+" },
    { label: "Projects Completed", value: "150+" },
    { label: "Customer Satisfaction", value: "99%" },
    { label: "Annual CO₂ Reduction", value: "800 tonnes" },
  ];

  return (
    <div className="min-h-screen pt-16">
      {/* Hero Section */}
      <section className="py-20 bg-gradient-subtle">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-4xl mx-auto text-center">
            <h1 className="text-4xl lg:text-5xl font-bold text-foreground mb-6">
              Our <span className="text-bright-green">Success Stories</span>
            </h1>
            <p className="text-xl text-muted-foreground mb-8">
              Discover how we've helped homes and businesses across the UK transform their energy usage 
              with innovative renewable solutions.
            </p>
            <Button variant="hero" size="lg" asChild>
              <Link to="/contact">
                Start Your Project <ArrowRight className="ml-2 h-5 w-5" />
              </Link>
            </Button>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-12 bg-forest-green text-primary-foreground">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
            {stats.map((stat, index) => (
              <div key={index} className="text-center">
                <div className="text-3xl lg:text-4xl font-bold text-bright-green mb-2">{stat.value}</div>
                <div className="text-primary-foreground/80">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Projects Grid */}
      <section className="py-20">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl lg:text-4xl font-bold text-foreground mb-4">Recent Projects</h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              From residential installations to large commercial projects, see how we're helping 
              the UK transition to renewable energy.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {projects.map((project) => (
              <Card key={project.id} className="group hover:shadow-elevated transition-all duration-300 overflow-hidden">
                <div className="aspect-video bg-gradient-subtle relative overflow-hidden">
                  <div className="absolute inset-0 bg-gradient-to-br from-forest-green/20 to-bright-green/20 flex items-center justify-center">
                    <div className="text-center p-6">
                      <div className="w-16 h-16 bg-bright-green/20 rounded-full flex items-center justify-center mx-auto mb-3">
                        <Zap className="h-8 w-8 text-bright-green" />
                      </div>
                      <div className="text-sm font-medium text-forest-green">{project.type}</div>
                    </div>
                  </div>
                </div>
                
                <CardHeader>
                  <div className="flex items-start justify-between mb-2">
                    <Badge variant="secondary" className="mb-2">{project.type}</Badge>
                    <div className="text-right">
                      <div className="text-sm text-muted-foreground flex items-center">
                        <Calendar className="h-3 w-3 mr-1" />
                        {project.date}
                      </div>
                    </div>
                  </div>
                  <CardTitle className="text-xl">{project.title}</CardTitle>
                  <div className="flex items-center text-muted-foreground text-sm">
                    <MapPin className="h-4 w-4 mr-1" />
                    {project.location}
                  </div>
                </CardHeader>
                
                <CardContent>
                  <p className="text-muted-foreground mb-4">{project.description}</p>
                  
                  <div className="grid grid-cols-2 gap-4 mb-4">
                    <div>
                      <div className="text-sm text-muted-foreground">Capacity</div>
                      <div className="font-semibold text-forest-green">{project.capacity}</div>
                    </div>
                    <div>
                      <div className="text-sm text-muted-foreground">Annual Savings</div>
                      <div className="font-semibold text-bright-green flex items-center">
                        <TrendingUp className="h-3 w-3 mr-1" />
                        {project.savings}
                      </div>
                    </div>
                  </div>
                  
                  <div className="mb-4">
                    <div className="text-sm font-medium text-foreground mb-2">Key Features:</div>
                    <div className="flex flex-wrap gap-1">
                      {project.features.slice(0, 2).map((feature, index) => (
                        <Badge key={index} variant="outline" className="text-xs">
                          {feature}
                        </Badge>
                      ))}
                      {project.features.length > 2 && (
                        <Badge variant="outline" className="text-xs">
                          +{project.features.length - 2} more
                        </Badge>
                      )}
                    </div>
                  </div>
                  
                  <Button variant="outline" size="sm" className="w-full">
                    View Details <ArrowRight className="ml-2 h-3 w-3" />
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-20 bg-secondary/50">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl lg:text-4xl font-bold text-foreground mb-4">What Our Customers Say</h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              Real feedback from real customers who've experienced the Solaris Pulse difference.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            <Card className="text-center p-6">
              <CardContent className="pt-6">
                <p className="text-muted-foreground mb-4 italic">
                  "The solar installation exceeded our expectations. Our energy bills have dropped by 75% 
                  and the system pays for itself."
                </p>
                <div className="font-semibold text-foreground">Sarah Mitchell</div>
                <div className="text-sm text-muted-foreground">Manchester Homeowner</div>
              </CardContent>
            </Card>
            
            <Card className="text-center p-6">
              <CardContent className="pt-6">
                <p className="text-muted-foreground mb-4 italic">
                  "Professional service from start to finish. The EV charging hub has been fantastic 
                  for our employees and customers."
                </p>
                <div className="font-semibold text-foreground">David Thompson</div>
                <div className="text-sm text-muted-foreground">Business Owner, Birmingham</div>
              </CardContent>
            </Card>
            
            <Card className="text-center p-6">
              <CardContent className="pt-6">
                <p className="text-muted-foreground mb-4 italic">
                  "The battery storage system gives us complete energy independence. 
                  Highly recommend Solaris Pulse for any renewable energy project."
                </p>
                <div className="font-semibold text-foreground">Emma Johnson</div>
                <div className="text-sm text-muted-foreground">Farm Owner, Yorkshire</div>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-hero">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl lg:text-4xl font-bold text-primary-foreground mb-6">
            Ready to Be Our Next Success Story?
          </h2>
          <p className="text-xl text-primary-foreground/90 mb-8 max-w-2xl mx-auto">
            Join hundreds of satisfied customers who've transformed their energy usage. 
            Let's discuss your renewable energy project today.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button variant="hero-outline" size="lg" asChild>
              <Link to="/contact">
                Start Your Project <ArrowRight className="ml-2 h-5 w-5" />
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

export default Projects;