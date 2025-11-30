import { X, Github, ExternalLink } from "lucide-react";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";

interface Project {
  title: string;
  role: string;
  tech: string;
  description: string;
  detailedOverview: string;
  technologies: string[];
  screenshots: string[];
  githubUrl?: string;
  liveUrl?: string;
  tags: string[];
  icon: React.ReactNode;
}

interface ProjectDetailModalProps {
  project: Project | null;
  isOpen: boolean;
  onClose: () => void;
}

const ProjectDetailModal = ({ project, isOpen, onClose }: ProjectDetailModalProps) => {
  if (!project) return null;

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle className="flex items-center justify-between">
            <div className="flex items-center space-x-3">
              <div className="bg-primary/10 p-2 rounded-full">{project.icon}</div>
              <div>
                <h2 className="text-2xl font-bold">{project.title}</h2>
                <p className="text-muted-foreground">{project.role}</p>
              </div>
            </div>
            <Button variant="ghost" size="icon" onClick={onClose}>
              <X className="h-4 w-4" />
            </Button>
          </DialogTitle>
        </DialogHeader>

        <div className="mt-6 space-y-6">
          {/* Short Description */}
          <div>
            <h3 className="text-lg font-semibold mb-2">Project Summary</h3>
            <p className="text-muted-foreground">{project.description}</p>
          </div>

          {/* Detailed Overview */}
          <div>
            <h3 className="text-lg font-semibold mb-2">Detailed Overview</h3>
            <p className="leading-relaxed">{project.detailedOverview}</p>
          </div>

          {/* Screenshots */}
          {project.screenshots.length > 0 && (
            <div>
              <h3 className="text-lg font-semibold mb-2">Screenshots</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {project.screenshots.map((screenshot, index) => (
                  <img
                    key={index}
                    src={screenshot}
                    alt={`${project.title} screenshot ${index + 1}`}
                    className="rounded-lg border shadow-md w-full h-48 object-cover"
                  />
                ))}
              </div>
            </div>
          )}

          {/* Technologies */}
          <div>
            <h3 className="text-lg font-semibold mb-2">Tools & Technologies</h3>
            <div className="flex flex-wrap gap-2">
              {project.technologies.map((tech, index) => (
                <Badge key={index} variant="secondary" className="px-3 py-1">
                  {tech}
                </Badge>
              ))}
            </div>
          </div>

          {/* Tags */}
          {project.tags.length > 0 && (
            <div>
              <h3 className="text-lg font-semibold mb-2">Project Tags</h3>
              <div className="flex flex-wrap gap-2">
                {project.tags.map((tag, index) => (
                  <Badge key={index} variant="outline" className="px-3 py-1">
                    {tag}
                  </Badge>
                ))}
              </div>
            </div>
          )}

          {/* Call to Action Buttons */}
          <div className="flex gap-4 pt-4">
            {project.githubUrl && (
              <Button asChild>
                <a
                  href={project.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2"
                >
                  <Github className="h-4 w-4" />
                  View on GitHub
                </a>
              </Button>
            )}
            {project.liveUrl && (
              <Button variant="outline" asChild>
                <a
                  href={project.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2"
                >
                  <ExternalLink className="h-4 w-4" />
                  Live Demo
                </a>
              </Button>
            )}
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
};

export default ProjectDetailModal;