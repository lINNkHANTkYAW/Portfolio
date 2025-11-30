import { Trophy, Medal, Award } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";

const sportsAchievements = [
  {
    title: "Champion - University Futsal Tournament",
    year: "2024",
    description: "Led the team to victory in the annual university futsal championship",
    icon: Trophy,
    type: "Champion"
  },
  {
    title: "Runner-up - Inter-Department Basketball",
    year: "2023",
    description: "Secured second place in the inter-department basketball competition",
    icon: Medal,
    type: "Runner-up"
  },
  {
    title: "Best Player Award - Football League",
    year: "2023",
    description: "Recognized as the best player in the university football league",
    icon: Award,
    type: "Best Player"
  },
  {
    title: "Team Captain - Volleyball Championship",
    year: "2022",
    description: "Led the volleyball team as captain in the regional championship",
    icon: Trophy,
    type: "Captain"
  }
];

const SportsSection = () => {
  return (
    <section className="py-16 bg-muted/30" id="sports">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">Sports Achievements</h2>
          <p className="text-lg text-muted-foreground max-w-3xl mx-auto">
            Athletic accomplishments and leadership roles in various sports competitions.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-4xl mx-auto">
          {sportsAchievements.map((achievement, index) => {
            const IconComponent = achievement.icon;
            return (
              <Card key={index} className="bg-card/50 hover:shadow-md transition-all duration-300 hover:scale-105">
                <CardContent className="p-6">
                  <div className="flex items-start gap-4">
                    <div className="flex-shrink-0">
                      <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center">
                        <IconComponent className="h-6 w-6 text-primary" />
                      </div>
                    </div>
                    <div className="flex-1">
                      <div className="flex items-center gap-2 mb-2">
                        <h3 className="font-semibold text-lg">{achievement.title}</h3>
                        <span className="px-2 py-1 text-xs font-medium bg-primary/10 text-primary rounded-full">
                          {achievement.type}
                        </span>
                      </div>
                      <p className="text-muted-foreground text-sm mb-2">{achievement.description}</p>
                      <span className="text-sm font-medium text-primary">{achievement.year}</span>
                    </div>
                  </div>
                </CardContent>
              </Card>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default SportsSection;