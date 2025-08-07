import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Link } from "react-router-dom";
import { ArrowRight, Search, Download, Calendar, Clock, BookOpen, Video, FileText, Calculator } from "lucide-react";
import { useState } from "react";

const Resources = () => {
  const [searchTerm, setSearchTerm] = useState("");

  const blogPosts = [
    {
      id: 1,
      title: "UK Solar Panel Grants and Incentives Guide 2024",
      excerpt: "Complete guide to available government grants, tax incentives, and financing options for solar panel installations in the UK.",
      category: "Finance",
      readTime: "8 min read",
      date: "March 15, 2024",
      image: "/api/placeholder/400/250",
      featured: true
    },
    {
      id: 2,
      title: "EV Charging at Home: Complete Installation Guide",
      excerpt: "Everything you need to know about installing an EV charging point at home, from planning permission to cost considerations.",
      category: "EV Charging",
      readTime: "6 min read",
      date: "March 10, 2024",
      image: "/api/placeholder/400/250"
    },
    {
      id: 3,
      title: "Battery Storage: Maximizing Your Solar Investment",
      excerpt: "Learn how battery storage systems can increase your energy independence and maximize returns from your solar panels.",
      category: "Battery Storage",
      readTime: "7 min read",
      date: "March 5, 2024",
      image: "/api/placeholder/400/250"
    },
    {
      id: 4,
      title: "Net Zero 2050: How Renewable Energy Helps",
      excerpt: "Understanding the UK's Net Zero goals and how renewable energy technologies are crucial to achieving them.",
      category: "Sustainability",
      readTime: "5 min read",
      date: "February 28, 2024",
      image: "/api/placeholder/400/250"
    },
    {
      id: 5,
      title: "Commercial Solar: ROI and Business Benefits",
      excerpt: "Explore the financial and environmental benefits of commercial solar installations for UK businesses.",
      category: "Commercial",
      readTime: "9 min read",
      date: "February 20, 2024",
      image: "/api/placeholder/400/250"
    },
    {
      id: 6,
      title: "Maintenance Guide: Keeping Your Solar Panels Efficient",
      excerpt: "Essential maintenance tips to ensure your solar panels operate at peak efficiency for decades.",
      category: "Maintenance",
      readTime: "4 min read",
      date: "February 15, 2024",
      image: "/api/placeholder/400/250"
    }
  ];

  const resources = [
    {
      title: "Solar Savings Calculator",
      description: "Calculate potential savings with our interactive solar panel calculator tool.",
      type: "Calculator",
      icon: <Calculator className="h-6 w-6" />,
      link: "#calculator"
    },
    {
      title: "Installation Process Video",
      description: "Watch our step-by-step solar panel installation process from start to finish.",
      type: "Video",
      icon: <Video className="h-6 w-6" />,
      link: "#video"
    },
    {
      title: "Product Specifications Guide",
      description: "Detailed specifications for all our solar panels, batteries, and EV chargers.",
      type: "PDF",
      icon: <FileText className="h-6 w-6" />,
      link: "#specs"
    },
    {
      title: "Warranty Information",
      description: "Complete warranty terms and conditions for all our renewable energy products.",
      type: "PDF",
      icon: <Download className="h-6 w-6" />,
      link: "#warranty"
    }
  ];

  const categories = ["All", "Finance", "EV Charging", "Battery Storage", "Sustainability", "Commercial", "Maintenance"];
  const [selectedCategory, setSelectedCategory] = useState("All");

  const filteredPosts = blogPosts.filter(post => {
    const matchesSearch = post.title.toLowerCase().includes(searchTerm.toLowerCase()) || 
                         post.excerpt.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = selectedCategory === "All" || post.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  return (
    <div className="min-h-screen pt-16">
      {/* Hero Section */}
      <section className="py-20 bg-gradient-subtle">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-4xl mx-auto text-center">
            <h1 className="text-4xl lg:text-5xl font-bold text-foreground mb-6">
              Resources & <span className="text-bright-green">Learning Hub</span>
            </h1>
            <p className="text-xl text-muted-foreground mb-8">
              Stay informed with the latest insights, guides, and resources about renewable energy, 
              sustainability, and the UK's journey to Net Zero.
            </p>
            
            {/* Search Bar */}
            <div className="max-w-md mx-auto relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground h-4 w-4" />
              <Input
                placeholder="Search articles and resources..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-10"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Quick Resources */}
      <section className="py-20">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-foreground mb-4">Quick Resources</h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              Access our most popular tools and resources to help with your renewable energy decisions.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {resources.map((resource, index) => (
              <Card key={index} className="group hover:shadow-elevated transition-all duration-300 cursor-pointer">
                <CardHeader className="text-center">
                  <div className="flex justify-center mb-3">
                    <div className="p-3 bg-bright-green/10 rounded-lg text-bright-green group-hover:bg-bright-green group-hover:text-primary-foreground transition-colors">
                      {resource.icon}
                    </div>
                  </div>
                  <CardTitle className="text-lg">{resource.title}</CardTitle>
                </CardHeader>
                <CardContent className="text-center">
                  <p className="text-muted-foreground mb-4">{resource.description}</p>
                  <Badge variant="secondary">{resource.type}</Badge>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Blog Section */}
      <section className="py-20 bg-secondary/50">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-foreground mb-4">Latest Articles</h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              Expert insights, guides, and updates from the renewable energy industry.
            </p>
          </div>

          {/* Category Filter */}
          <div className="flex flex-wrap justify-center gap-2 mb-12">
            {categories.map((category) => (
              <Button
                key={category}
                variant={selectedCategory === category ? "default" : "outline"}
                size="sm"
                onClick={() => setSelectedCategory(category)}
              >
                {category}
              </Button>
            ))}
          </div>

          {/* Featured Post */}
          {filteredPosts.length > 0 && filteredPosts[0].featured && (
            <Card className="mb-12 overflow-hidden shadow-elevated">
              <div className="grid lg:grid-cols-2">
                <div className="aspect-video lg:aspect-auto bg-gradient-subtle"></div>
                <div className="p-8">
                  <Badge className="mb-3">{filteredPosts[0].category}</Badge>
                  <h3 className="text-2xl font-bold text-foreground mb-3">{filteredPosts[0].title}</h3>
                  <p className="text-muted-foreground mb-4">{filteredPosts[0].excerpt}</p>
                  <div className="flex items-center space-x-4 text-sm text-muted-foreground mb-6">
                    <div className="flex items-center">
                      <Calendar className="h-4 w-4 mr-1" />
                      {filteredPosts[0].date}
                    </div>
                    <div className="flex items-center">
                      <Clock className="h-4 w-4 mr-1" />
                      {filteredPosts[0].readTime}
                    </div>
                  </div>
                  <Button variant="hero">
                    Read Article <ArrowRight className="ml-2 h-4 w-4" />
                  </Button>
                </div>
              </div>
            </Card>
          )}

          {/* Blog Grid */}
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredPosts.slice(filteredPosts[0]?.featured ? 1 : 0).map((post) => (
              <Card key={post.id} className="group overflow-hidden hover:shadow-elevated transition-all duration-300">
                <div className="aspect-video bg-gradient-subtle"></div>
                <CardHeader>
                  <div className="flex items-center justify-between mb-2">
                    <Badge variant="secondary">{post.category}</Badge>
                    <div className="flex items-center text-sm text-muted-foreground">
                      <Clock className="h-3 w-3 mr-1" />
                      {post.readTime}
                    </div>
                  </div>
                  <CardTitle className="text-xl group-hover:text-bright-green transition-colors">
                    {post.title}
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground mb-4">{post.excerpt}</p>
                  <div className="flex items-center justify-between">
                    <div className="text-sm text-muted-foreground flex items-center">
                      <Calendar className="h-3 w-3 mr-1" />
                      {post.date}
                    </div>
                    <Button variant="ghost" size="sm">
                      Read More <ArrowRight className="ml-1 h-3 w-3" />
                    </Button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>

          {filteredPosts.length === 0 && (
            <div className="text-center py-12">
              <BookOpen className="h-16 w-16 text-muted-foreground mx-auto mb-4" />
              <h3 className="text-xl font-semibold text-foreground mb-2">No articles found</h3>
              <p className="text-muted-foreground">Try adjusting your search or category filter.</p>
            </div>
          )}
        </div>
      </section>

      {/* Newsletter Section */}
      <section className="py-20 bg-gradient-hero">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl lg:text-4xl font-bold text-primary-foreground mb-6">
            Stay Updated
          </h2>
          <p className="text-xl text-primary-foreground/90 mb-8 max-w-2xl mx-auto">
            Subscribe to our newsletter for the latest renewable energy insights, 
            industry updates, and exclusive resources.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center max-w-md mx-auto">
            <Input 
              placeholder="Enter your email address" 
              className="bg-primary-foreground text-foreground"
            />
            <Button variant="hero-outline" size="lg">
              Subscribe
            </Button>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl lg:text-4xl font-bold text-foreground mb-6">
            Ready to Start Your Renewable Energy Journey?
          </h2>
          <p className="text-xl text-muted-foreground mb-8 max-w-2xl mx-auto">
            Have questions about renewable energy? Our experts are here to help you make informed decisions.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button variant="hero" size="lg" asChild>
              <Link to="/contact">
                Get Free Consultation <ArrowRight className="ml-2 h-5 w-5" />
              </Link>
            </Button>
            <Button variant="outline" size="lg" asChild>
              <Link to="/services">Explore Services</Link>
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Resources;