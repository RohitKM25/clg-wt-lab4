import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Folder } from "lucide-react";

const Projects = () => {
  const projects = [
    {
      title: "Lingua - Indian Sign Language Translator",
      description:
        "Real-time ISL-to-text/speech using Python, OpenCV, TensorFlow, MediaPipe, and gTTS. Web app in React.js with Node.js backend.",
    },
    {
      title: "GeoSense - Landslide Prediction & Relief",
      description:
        "Built with Python, Node.js, PostgreSQL. Real-time data via MQTT/HTTP, ML risk models, med-bot triage using spaCy, Twilio.",
    },
    {
      title: "Uzhavar's Connect - Smart Agriculture App",
      description:
        "React/Node app for crop health monitoring, pest detection using YOLOv7/YOLOv8, multilingual chatbot with NLP.",
    },
    {
      title: "Kuel - Scripting Language Compiler",
      description:
        "Lightweight compiler in C++ for spreadsheet app, supporting dynamic formulas and custom functions.",
    },
    {
      title: "Other Projects",
      description:
        "Human Fall Detection, Face Recognition Attendance, Tax App in C# UWP, and more.",
    },
  ];

  return (
    <section id="projects" className="py-20 px-4 sm:px-6 lg:px-8 bg-background">
      <div className="max-w-6xl mx-auto">
        <h2 className="text-4xl md:text-5xl font-bold text-primary mb-12 animate-fade-in-up">
          Projects
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {projects.map((project, index) => (
            <Card
              key={index}
              className="group hover:shadow-xl transition-all duration-300 hover:-translate-y-2 border-2 border-border bg-card animate-fade-in-up cursor-pointer"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <CardHeader>
                <div className="flex items-start gap-3">
                  <div className="p-2 bg-primary/10 rounded-lg group-hover:bg-primary/20 transition-colors">
                    <Folder className="h-5 w-5 text-primary" />
                  </div>
                  <CardTitle className="text-lg group-hover:text-primary transition-colors">
                    {project.title}
                  </CardTitle>
                </div>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  {project.description}
                </p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;
