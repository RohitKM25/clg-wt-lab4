import { Card } from "@/components/ui/card";
import { Code, Wrench, Database, GraduationCap } from "lucide-react";

const Skills = () => {
  const skillCategories = [
    {
      icon: Code,
      title: "Programming",
      items: ["Typescript", "Python", "C/C++", "C#", "Visual Basic", "Java*", "Rust*", "Ruby*"],
    },
    {
      icon: Wrench,
      title: "Tools & Frameworks",
      items: [
        "NextJS",
        "SvelteJS",
        "Firebase",
        "Supabase",
        "React Native",
        "ElectronJS",
        "YOLOv7",
        "PyTorch",
        "Tauri",
        "Capacitor",
        "Mediapipe",
        "Flask",
        "LangChain",
      ],
    },
    {
      icon: Database,
      title: "Databases",
      items: ["PostgreSQL", "MySQL", "MongoDB*"],
    },
    {
      icon: GraduationCap,
      title: "Courses",
      items: ["Modern C++", "Compiler Design", "ML (IIT Madras)", "DSA", "Linear Algebra"],
    },
  ];

  return (
    <section id="skills" className="py-20 px-4 sm:px-6 lg:px-8 bg-muted/30">
      <div className="max-w-6xl mx-auto">
        <h2 className="text-4xl md:text-5xl font-bold text-primary mb-12 animate-fade-in-up">
          Skills
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {skillCategories.map((category, index) => (
            <Card
              key={index}
              className="p-6 bg-card hover:shadow-lg transition-all duration-300 hover:-translate-y-1 border-2 border-border animate-fade-in-up"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <div className="flex items-center gap-3 mb-4">
                <div className="p-2 bg-primary/10 rounded-lg">
                  <category.icon className="h-6 w-6 text-primary" />
                </div>
                <h3 className="text-xl font-semibold text-card-foreground">
                  {category.title}
                </h3>
              </div>
              <div className="flex flex-wrap gap-2">
                {category.items.map((item, itemIndex) => (
                  <span
                    key={itemIndex}
                    className="px-3 py-1 bg-[hsl(var(--skill-bg))] text-secondary-foreground rounded-full text-sm border border-[hsl(var(--skill-border))]"
                  >
                    {item}
                  </span>
                ))}
              </div>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Skills;
