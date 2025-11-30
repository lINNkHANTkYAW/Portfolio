
import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";

const Hero = () => {
  return (
    <section className="py-16 md:py-24">
      <div className="container mx-auto px-4">
        <div className="flex flex-col items-center">
          {/* Picture centered at top */}
          <div className="mb-8 flex justify-center">
            <div className="relative">
              <div className="w-80 h-80 rounded-full bg-primary/20 absolute -top-4 -left-4"></div>
              <img 
                src="/lovable-uploads/Profile.jpg" 
                alt="Linn Khant Kyaw" 
                className="w-80 h-80 object-cover rounded-full relative z-10 border-4 border-background"
              />
            </div>
          </div>
          
          {/* Text content below picture */}
          <div className="max-w-4xl text-center">
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6">
              Hi, I'm <span className="text-primary">Linn Khant Kyaw</span>
            </h1>
            <h2 className="text-xl md:text-2xl font-medium text-muted-foreground mb-6">
              Founder & CEO of STTS | Computer Science Student | Software Developer
            </h2>
            <p className="text-lg mb-8 leading-relaxed">
              An enthusiastic and proactive Computer Science student at the University of
              Information Technology, Myanmar. I specialize in software development, AI and Machine Learning,
              and web technologies, with a strong passion for leadership and innovation.
            </p>
            <div className="flex flex-wrap gap-4 justify-center">
              <Button asChild size="lg">
                <Link to="/contact">
                  Contact Me <ArrowRight className="ml-2" size={18} />
                </Link>
              </Button>
              <Button variant="outline" size="lg" asChild>
                <Link to="/projects">View My Work</Link>
              </Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
