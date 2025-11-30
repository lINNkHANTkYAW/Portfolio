
import { Card, CardContent } from "@/components/ui/card";
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from "@/components/ui/collapsible";
import { ChevronDown, ChevronUp } from "lucide-react";
import { useState } from "react";

const technicalSkills = {
  webDevelopment: [
    "HTML, CSS, JavaScript, React",
    "PHP, JavaEE",
    "Web Design"
  ],
  programmingLanguages: [
    "Java, Python, C++, PHP, JavaScript"
  ],
  toolsTechnologies: [
    "Git, Docker",
    "Databases (MySQL / others)",
    "Cloud Technologies"
  ]
};

const skills = {
  soft: [
    "Leadership & Team Management",
    "Public Speaking & Communication",
    "Problem-Solving & Analytical Thinking",
    "Teaching & Mentoring",
    "Time Management",
    "Project Management",
    "Strategic Planning & Vision Setting",
    "Conflict Resolution",
    "Cross-Cultural Communication",
    "Adaptability & Flexibility",
    "Creative Thinking & Innovation",
    "Customer Service & Relationship Building",
    "Negotiation & Persuasion",
    "Event Planning & Organization",
    "Critical Thinking & Decision Making",
  ],
  languages: [
    { name: "English", level: "Advanced" },
    { name: "Myanmar", level: "Native" },
    { name: "Japanese", level: "Intermediate" },
    { name: "Korean", level: "Beginner" },
    { name: "Thai", level: "Beginner" },
  ],
};

const SkillsSection = () => {
  const [softOpen, setSoftOpen] = useState(false);

  return (
    <section className="py-16" id="skills">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">My Skills</h2>
          <p className="text-lg text-muted-foreground max-w-3xl mx-auto">
            Technical skills, soft skills, and language proficiencies I've developed.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <Card className="bg-card/50 hover:shadow-md transition-shadow">
            <CardContent className="p-6">
              <h3 className="text-xl font-semibold mb-6">Technical Skills</h3>
              <div className="space-y-6">
                {/* Web Development */}
                <div>
                  <h4 className="font-semibold mb-3">Web Development</h4>
                  <ul className="space-y-2">
                    {technicalSkills.webDevelopment.map((item, index) => (
                      <li key={index} className="flex items-start">
                        <span className="mr-2">•</span>
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Programming Languages */}
                <div>
                  <h4 className="font-semibold mb-3">Programming Languages</h4>
                  <ul className="space-y-2">
                    {technicalSkills.programmingLanguages.map((item, index) => (
                      <li key={index} className="flex items-start">
                        <span className="mr-2">•</span>
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Tools & Technologies */}
                <div>
                  <h4 className="font-semibold mb-3">Tools & Technologies</h4>
                  <ul className="space-y-2">
                    {technicalSkills.toolsTechnologies.map((item, index) => (
                      <li key={index} className="flex items-start">
                        <span className="mr-2">•</span>
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="bg-card/50 hover:shadow-md transition-shadow">
            <CardContent className="p-6">
              <h3 className="text-xl font-semibold mb-6">Soft Skills</h3>
              <ul className="space-y-4">
                {skills.soft.slice(0, 5).map((skill) => (
                  <li key={skill} className="flex items-start">
                    <div className="mr-3 mt-1 min-w-3 h-3 w-3 rounded-full bg-primary"></div>
                    <span>{skill}</span>
                  </li>
                ))}
                
                <Collapsible open={softOpen} onOpenChange={setSoftOpen}>
                  <CollapsibleContent className="space-y-4">
                    {skills.soft.slice(5).map((skill) => (
                      <li key={skill} className="flex items-start">
                        <div className="mr-3 mt-1 min-w-3 h-3 w-3 rounded-full bg-primary"></div>
                        <span>{skill}</span>
                      </li>
                    ))}
                  </CollapsibleContent>
                  <CollapsibleTrigger className="flex items-center justify-center w-full mt-4 p-2 text-sm text-muted-foreground hover:text-foreground transition-colors">
                    {softOpen ? (
                      <>
                        <span>Show less</span>
                        <ChevronUp className="ml-2 h-4 w-4" />
                      </>
                    ) : (
                      <>
                        <span>Show more ({skills.soft.length - 5} more)</span>
                        <ChevronDown className="ml-2 h-4 w-4" />
                      </>
                    )}
                  </CollapsibleTrigger>
                </Collapsible>
              </ul>
            </CardContent>
          </Card>

          <Card className="bg-card/50 hover:shadow-md transition-shadow">
            <CardContent className="p-6">
              <h3 className="text-xl font-semibold mb-6">Language Proficiency</h3>
              {skills.languages.map((language) => (
                <div key={language.name} className="mb-6 last:mb-0">
                  <div className="flex justify-between mb-2">
                    <span className="font-medium">{language.name}</span>
                    <span className="text-muted-foreground">{language.level}</span>
                  </div>
                  <div className="flex items-center space-x-1">
                    {Array.from({ length: getLevelNumber(language.level) }).map((_, i) => (
                      <div key={i} className="h-2 w-full bg-primary rounded-full"></div>
                    ))}
                    {Array.from({ length: 5 - getLevelNumber(language.level) }).map((_, i) => (
                      <div key={i} className="h-2 w-full bg-muted rounded-full"></div>
                    ))}
                  </div>
                </div>
              ))}
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  );
};

// Helper function to convert level strings to numbers for the visual indicators
function getLevelNumber(level: string): number {
  switch (level.toLowerCase()) {
    case "native":
      return 5;
    case "advanced":
      return 4;
    case "intermediate":
      return 3;
    case "beginner":
      return 1;
    default:
      return 0;
  }
}

export default SkillsSection;
