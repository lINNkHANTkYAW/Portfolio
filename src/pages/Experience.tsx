
import ExperienceSection from "@/components/ExperienceSection";
import InternationalExperienceSection from "@/components/InternationalExperienceSection";

const Experience = () => {
  return (
    <div className="pt-24 pb-16"> {/* Adding padding-top to account for fixed navbar */}
      <div className="container mx-auto px-4 mb-16">
        <h1 className="text-4xl md:text-5xl font-bold mb-6">Experience</h1>
        <p className="text-lg text-muted-foreground mb-8 max-w-3xl">
          My professional journey and international engagements that have shaped my career.
        </p>
      </div>
      
      <ExperienceSection />
      <InternationalExperienceSection />
    </div>
  );
};

export default Experience;
