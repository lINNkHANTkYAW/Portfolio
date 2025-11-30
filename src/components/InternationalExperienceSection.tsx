import { MapPin, Calendar, Globe, Users } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";

const internationalExperiences = [
  {
    title: "ROK-MEKONG Youth Group Workshop 2024",
    location: "Korea",
    year: "2024",
    description: "Participated in a regional youth workshop focused on strengthening cooperation between Korea and MEKONG countries, engaging in cross-cultural dialogue and collaborative projects.",
    image: "https://images.unsplash.com/photo-1605810230434-7631ac76ec81?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2340&q=80",
    type: "Youth Leadership"
  },
  {
    title: "Digital Education for Digital Transformation Forum 2025",
    location: "Korea",
    year: "2025",
    description: "Engaged in discussions on digital transformation in education, exploring innovative approaches to technology integration and future learning methodologies.",
    image: "https://images.unsplash.com/photo-1519389950473-47ba0277781c?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2340&q=80",
    type: "Digital Education"
  },
  {
    title: "Regen Asia Summit 2025",
    location: "Singapore",
    year: "2025",
    description: "Participated in Asia's premier regenerative development summit, focusing on sustainable innovation and circular economy solutions across the region.",
    image: "https://images.unsplash.com/photo-1460574283810-2aab119d8511?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2340&q=80",
    type: "Sustainability"
  }
];

const InternationalExperienceSection = () => {
  return (
    <section className="py-16 bg-background" id="international-experience">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold mb-4 flex items-center justify-center gap-3">
            <Globe className="h-8 w-8 text-primary" />
            International Experience
          </h2>
          <p className="text-lg text-muted-foreground max-w-3xl mx-auto">
            Global engagements and cross-cultural collaborations that have shaped my perspective on innovation and leadership.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {internationalExperiences.map((exp, index) => (
            <Card key={index} className="bg-card/50 hover:shadow-lg transition-all duration-300 hover:scale-105 overflow-hidden group">
              <div className="relative h-48 overflow-hidden">
                <img 
                  src={exp.image} 
                  alt={exp.title}
                  className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-110"
                />
                <div className="absolute top-4 right-4 bg-primary/90 text-primary-foreground px-3 py-1 rounded-full text-sm font-medium">
                  {exp.type}
                </div>
              </div>
              <CardContent className="p-6">
                <div className="flex items-center gap-2 text-sm text-muted-foreground mb-3">
                  <Calendar className="h-4 w-4" />
                  <span>{exp.year}</span>
                  <MapPin className="h-4 w-4 ml-2" />
                  <span>{exp.location}</span>
                </div>
                <h3 className="text-xl font-semibold mb-3 group-hover:text-primary transition-colors">
                  {exp.title}
                </h3>
                <p className="text-muted-foreground leading-relaxed">
                  {exp.description}
                </p>
              </CardContent>
            </Card>
          ))}
        </div>

        <div className="mt-12 text-center">
          <div className="inline-flex items-center gap-2 bg-muted/50 px-6 py-3 rounded-full">
            <Users className="h-5 w-5 text-primary" />
            <span className="text-sm font-medium">Building Global Networks & Cross-Cultural Understanding</span>
          </div>
        </div>
      </div>
    </section>
  );
};

export default InternationalExperienceSection;