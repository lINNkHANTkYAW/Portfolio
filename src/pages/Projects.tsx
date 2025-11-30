
import ProjectsSection from "@/components/ProjectsSection";

const Projects = () => {
  return (
    <div className="pt-24 pb-16"> {/* Adding padding-top to account for fixed navbar */}
      <div className="container mx-auto px-4 mb-16">
        <h1 className="text-4xl md:text-5xl font-bold mb-6">Projects</h1>
        <p className="text-lg text-muted-foreground mb-8 max-w-3xl">
          A showcase of my technical projects and creative work.
        </p>
      </div>
      
      <ProjectsSection />
    </div>
  );
};

export default Projects;
