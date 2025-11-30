
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel";
import { Card, CardContent } from "@/components/ui/card";
import { QuoteIcon } from "lucide-react";

const testimonials = [
  {
    quote:
      "Learning with STTS helped me improve my programming skills so much! Our tutor was just a few years older than us and made everything easier to understand.",
    author: "High School Student",
    role: "STTS Program",
  },
  {
    quote:
      "As a university student, teaching in STTS gave me both income and confidence. It's not just a job—it's a community.",
    author: "University Tutor",
    role: "STTS",
  },
  {
    quote:
      "I was impressed by how well-organized the program is. From tutor recruitment to class scheduling, everything ran smoothly. Truly a visionary student-led initiative.",
    author: "Faculty Member",
    role: "UIT",
  },
  {
    quote:
      "One of the best learning experiences I've had. The approach of students teaching students created a stress-free environment where we could ask anything.",
    author: "Middle School Student",
    role: "STTS",
  },
];

const TestimonialsSection = () => {
  return (
    <section className="py-16 bg-muted/30" id="testimonials">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">Testimonials</h2>
          <p className="text-lg text-muted-foreground max-w-3xl mx-auto">
            What others say about working with me and my initiatives.
          </p>
        </div>

        <Carousel className="w-full max-w-4xl mx-auto">
          <CarouselContent>
            {testimonials.map((testimonial, index) => (
              <CarouselItem key={index} className="md:basis-1/1">
                <div className="p-1">
                  <Card className="bg-card/50 border-primary/10">
                    <CardContent className="p-6">
                      <QuoteIcon className="h-8 w-8 text-primary/30 mb-4" />
                      <blockquote className="text-lg mb-6 italic">
                        "{testimonial.quote}"
                      </blockquote>
                      <div className="flex items-center gap-2">
                        <div>
                          <div className="font-semibold">{testimonial.author}</div>
                          <div className="text-sm text-muted-foreground">
                            {testimonial.role}
                          </div>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                </div>
              </CarouselItem>
            ))}
          </CarouselContent>
          <div className="flex justify-center mt-6">
            <CarouselPrevious className="relative static translate-y-0" />
            <CarouselNext className="relative static translate-y-0" />
          </div>
        </Carousel>
      </div>
    </section>
  );
};

export default TestimonialsSection;
