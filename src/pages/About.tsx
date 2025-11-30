
import AboutSection from "@/components/AboutSection";
import SkillsSection from "@/components/SkillsSection";
import SportsSection from "@/components/SportsSection";
import { Button } from "@/components/ui/button";
import { FileText } from "lucide-react";
import { Link } from "react-router-dom";

const About = () => {
  return (
    <div className="pt-24 pb-16"> {/* Adding padding-top to account for fixed navbar */}
      <div className="container mx-auto px-4 mb-16">
        <h1 className="text-4xl md:text-5xl font-bold mb-6">About Me</h1>
        <p className="text-lg text-muted-foreground mb-8 max-w-3xl">
          My journey, my skills, and my vision for the future.
        </p>
        
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div>
            <p className="text-lg mb-4">
              I'm an enthusiastic and proactive Computer Science student at the University of Information Technology, Myanmar (graduating in 2027). I specialize in software development, cybersecurity, and web technologies, with a strong passion for leadership and innovation.
            </p>
            <p className="text-lg mb-4">
              As the founder of STTS (Student To The Students), I've created a platform that connects university students with middle and high school students, providing affordable education while giving university students valuable teaching experience and income.
            </p>
            <p className="text-lg mb-6">
              My ultimate goal is to become a professional software engineer in Singapore and build a startup connecting Singapore and Myanmar, creating technological bridges between these nations.
            </p>
            <Button asChild>
              <Link to="/contact">
                <FileText className="mr-2" size={18} />
                Download Resume
              </Link>
            </Button>
          </div>
          <div className="order-first lg:order-last">
            <div className="relative w-full max-w-md mx-auto">
              <div className="w-full aspect-square rounded-2xl bg-primary/20 absolute -top-5 -right-5"></div>
              <img 
                src="/lovable-uploads/your-new-about-photo.png" 
                alt="Linn Khant Kyaw" 
                className="w-full aspect-square object-cover rounded-2xl relative z-10"
              />
            </div>
          </div>
        </div>
      </div>
      
      <SkillsSection />
      <SportsSection />
    </div>
  );
};

export default About;
