
import { Building, Calendar, Award, Briefcase } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";

const experiences = [
  {
    title: "Founder & President",
    company: "STTS (Student To The Students)",
    location: "Yangon, Myanmar",
    period: "2023 - Present",
    description: [
      "Founded and led a student-powered educational association that connects university students with middle and high school students.",
      "Designed the initiative to support university students with part-time jobs while offering affordable, relatable tutoring to younger students.",
      "Oversaw recruitment of student tutors, class scheduling, and curriculum development in English, Programming, and University Life awareness.",
      "Managed operations end-to-end including student onboarding, tutor training, salary and fee management, and feedback collection.",
      "Promoted stress-free, peer-to-peer learning to empower students with confidence and practical knowledge.",
    ],
    achievements: [
      "Impacted the lives of over 100+ students within the first year.",
      "Established a sustainable tutoring model that promotes mutual benefit and long-term learning outcomes.",
      "Recognized within the university community for innovative leadership and educational entrepreneurship.",
    ],
  },
  {
    title: "Founder & President",
    company: "Nexus",
    location: "Yangon, Myanmar",
    period: "2024 - Present",
    description: [
      "Founded Nexus, an integrated Waste-to-Value platform that reimagines waste management as a circular supply chain.",
      "Developed a comprehensive SCM-based model that treats waste as a resource, connecting suppliers (waste generators), manufacturers (processors), distributors, and end customers.",
      "Led the transformation of all types of waste into valuable products including energy, materials, and fertilizers.",
      "Designed and implemented scalable, data-driven, and sustainable waste conversion processes across industries and communities.",
      "Established strategic partnerships with waste generators and processing facilities to create a comprehensive circular economy ecosystem.",
    ],
    achievements: [
      "Won the Winner Award at the ASEAN Data Science Explorers 2025 among 200+ teams from Myanmar.",
      "Showcased at the Regional Data Science Explorers 2025 in Kuala Lumpur, Malaysia.",
      "Recoginzed by the University Rector and Minister of Science and Technology of Myanmar.",
    ],
  },
  {
    title: "Part-Time Tutor",
    company: "Freelance",
    location: "Yangon, Myanmar",
    period: "2023 - Present",
    description: [
      "Teach GED Social Studies, CompTIA A+, Programming, Data Structures, and computer basics across different age groups.",
      "Prepare customized lessons and offer mentorship for academic and certification success.",
    ],
    achievements: [
      "Mentored over 50 students with an 80%+ success rate in tech certifications and school exams.",
    ],
  },
];

const ExperienceSection = () => {
  return (
    <section className="py-16 bg-muted/30" id="experience">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">Professional Experience</h2>
          <p className="text-lg text-muted-foreground max-w-3xl mx-auto">
            My journey as a leader and educator in technology.
          </p>
        </div>

        <div className="space-y-8">
          {experiences.map((exp, index) => (
            <Card key={index} className="bg-card/50 hover:shadow-md transition-shadow">
              <CardContent className="p-6">
                <div className="flex flex-wrap items-start gap-6">
                  <div className="bg-primary/10 p-3 rounded-lg h-12 w-12 flex items-center justify-center">
                    {exp.title.includes("Founder") ? (
                      <Building className="h-6 w-6 text-primary" />
                    ) : (
                      <Briefcase className="h-6 w-6 text-primary" />
                    )}
                  </div>
                  <div className="flex-1">
                    <h3 className="text-2xl font-semibold">{exp.title}</h3>
                    <div className="flex flex-wrap items-center gap-x-4 gap-y-2 mt-1 mb-4 text-muted-foreground">
                      <span className="flex items-center">
                        <Building className="mr-1 h-4 w-4" /> {exp.company}
                      </span>
                      <span className="flex items-center">
                        <Calendar className="mr-1 h-4 w-4" /> {exp.period}
                      </span>
                    </div>

                    <div className="mb-4">
                      <ul className="list-disc pl-5 space-y-2">
                        {exp.description.map((item, i) => (
                          <li key={i}>{item}</li>
                        ))}
                      </ul>
                    </div>

                    <div>
                      <h4 className="text-lg font-semibold flex items-center mb-2">
                        <Award className="mr-2 h-5 w-5 text-primary" /> Key Achievements
                      </h4>
                      <ul className="list-disc pl-5 space-y-1">
                        {exp.achievements.map((item, i) => (
                          <li key={i}>{item}</li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ExperienceSection;
