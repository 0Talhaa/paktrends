import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Heart, Award, Users, Globe } from "lucide-react";
import heroModel from "@/assets/hero-model.jpg";

const About = () => {
  const values = [
    {
      icon: Heart,
      title: "Passion for Heritage",
      description: "We celebrate Pakistan's rich textile tradition and craftsmanship heritage passed down through generations."
    },
    {
      icon: Award,
      title: "Quality Excellence",
      description: "Every piece is carefully crafted using premium fabrics and traditional techniques to ensure lasting quality."
    },
    {
      icon: Users,
      title: "Community Focus",
      description: "Supporting local artisans and craftspeople while bringing authentic Pakistani fashion to the world."
    },
    {
      icon: Globe,
      title: "Global Reach",
      description: "Connecting Pakistani fashion enthusiasts worldwide with authentic, high-quality traditional wear."
    }
  ];

  const team = [
    {
      name: "Fatima Ahmed",
      role: "Founder & Creative Director",
      description: "With 15 years in fashion design, Fatima brings authentic Pakistani aesthetics to modern trends."
    },
    {
      name: "Hassan Khan",
      role: "Head of Production",
      description: "Ensures quality craftsmanship and ethical manufacturing practices across all our collections."
    },
    {
      name: "Aisha Malik",
      role: "Design Manager",
      description: "Specializes in traditional embroidery techniques and contemporary design fusion."
    }
  ];

  return (
    <div className="min-h-screen py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <Badge className="mb-4 bg-accent text-primary font-medium">
            Our Story
          </Badge>
          <h1 className="font-display text-3xl md:text-4xl font-bold text-primary mb-6">
            About Threads of Pakistan
          </h1>
          <p className="text-lg text-muted-foreground max-w-3xl mx-auto leading-relaxed">
            Founded with a passion for celebrating Pakistan's rich textile heritage, we bring you 
            authentic Pakistani fashion that bridges traditional craftsmanship with contemporary style.
          </p>
        </div>

        {/* Hero Image & Mission */}
        <section className="mb-20">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div className="order-2 lg:order-1">
              <h2 className="font-display text-2xl md:text-3xl font-bold text-primary mb-6">
                Our Mission
              </h2>
              <p className="text-muted-foreground mb-6 leading-relaxed">
                To preserve and promote Pakistan's exquisite textile traditions while making them 
                accessible to fashion enthusiasts around the world. We believe that clothing is more 
                than fabric – it's a celebration of culture, artistry, and identity.
              </p>
              <p className="text-muted-foreground mb-8 leading-relaxed">
                Every piece in our collection tells a story of skilled artisans, time-honored techniques, 
                and the vibrant spirit of Pakistani fashion. From hand-embroidered formal wear to 
                comfortable everyday essentials, we curate pieces that honor our heritage while 
                embracing modern sensibilities.
              </p>
              <Button size="lg" className="bg-primary text-primary-foreground hover:bg-accent hover:text-primary transition-all duration-300">
                Shop Our Story
              </Button>
            </div>
            <div className="order-1 lg:order-2">
              <img
                src={heroModel}
                alt="Pakistani fashion heritage"
                className="w-full h-96 lg:h-[500px] object-cover rounded-2xl shadow-elevated"
              />
            </div>
          </div>
        </section>

        {/* Values */}
        <section className="mb-20">
          <div className="text-center mb-12">
            <h2 className="font-display text-2xl md:text-3xl font-bold text-primary mb-4">
              Our Values
            </h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              The principles that guide everything we do, from design to delivery
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {values.map((value, index) => (
              <Card key={index} className="text-center p-6 shadow-card hover:shadow-elevated transition-all duration-300">
                <CardContent className="p-0">
                  <div className="w-16 h-16 bg-accent rounded-full flex items-center justify-center mx-auto mb-4">
                    <value.icon className="w-8 h-8 text-primary" />
                  </div>
                  <h3 className="font-semibold text-lg text-primary mb-3">
                    {value.title}
                  </h3>
                  <p className="text-muted-foreground text-sm leading-relaxed">
                    {value.description}
                  </p>
                </CardContent>
              </Card>
            ))}
          </div>
        </section>

        {/* Team */}
        <section className="mb-20">
          <div className="text-center mb-12">
            <h2 className="font-display text-2xl md:text-3xl font-bold text-primary mb-4">
              Meet Our Team
            </h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              The passionate individuals behind Threads of Pakistan
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {team.map((member, index) => (
              <Card key={index} className="text-center p-6 shadow-card">
                <CardContent className="p-0">
                  <div className="w-24 h-24 bg-gradient-card rounded-full mx-auto mb-4 flex items-center justify-center">
                    <span className="text-2xl font-bold text-primary">
                      {member.name.split(' ').map(n => n[0]).join('')}
                    </span>
                  </div>
                  <h3 className="font-semibold text-lg text-primary mb-1">
                    {member.name}
                  </h3>
                  <p className="text-accent font-medium text-sm mb-3">
                    {member.role}
                  </p>
                  <p className="text-muted-foreground text-sm leading-relaxed">
                    {member.description}
                  </p>
                </CardContent>
              </Card>
            ))}
          </div>
        </section>

        {/* Vision & Goals */}
        <section className="mb-20">
          <div className="bg-gradient-hero rounded-2xl p-12 text-primary-foreground text-center">
            <h2 className="font-display text-2xl md:text-3xl font-bold mb-6">
              Our Vision for the Future
            </h2>
            <p className="text-lg mb-8 max-w-3xl mx-auto opacity-90 leading-relaxed">
              To become the global leader in authentic Pakistani fashion, connecting 
              cultures through beautiful clothing while supporting local artisan communities 
              and preserving traditional craftsmanship for future generations.
            </p>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
              <div>
                <div className="text-3xl font-bold mb-2">50+</div>
                <div className="opacity-75">Skilled Artisans</div>
              </div>
              <div>
                <div className="text-3xl font-bold mb-2">1000+</div>
                <div className="opacity-75">Happy Customers</div>
              </div>
              <div>
                <div className="text-3xl font-bold mb-2">15+</div>
                <div className="opacity-75">Countries Served</div>
              </div>
            </div>
          </div>
        </section>

        {/* Call to Action */}
        <section className="text-center">
          <div className="bg-soft-beige rounded-2xl p-8">
            <h3 className="font-display text-2xl font-bold text-primary mb-4">
              Join Our Journey
            </h3>
            <p className="text-muted-foreground mb-6 max-w-2xl mx-auto">
              Be part of our mission to celebrate Pakistani fashion heritage. 
              Follow us for updates, behind-the-scenes content, and new arrivals.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button size="lg" className="bg-primary text-primary-foreground hover:bg-accent hover:text-primary transition-all duration-300">
                Follow Our Story
              </Button>
              <Button size="lg" variant="outline" className="hover:bg-primary hover:text-primary-foreground transition-all duration-300">
                Visit Our Workshop
              </Button>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
};

export default About;