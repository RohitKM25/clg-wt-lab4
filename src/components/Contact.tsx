import { Card } from "@/components/ui/card";
import { Mail, Phone, Globe, Linkedin } from "lucide-react";

const Contact = () => {
  const contactInfo = [
    {
      icon: Phone,
      label: "Phone",
      value: "+91-9840781061",
      link: "tel:+919840781061",
    },
    {
      icon: Mail,
      label: "Email",
      value: "rohitkmanoj@outlook.com",
      link: "mailto:rohitkmanoj@outlook.com",
    },
    {
      icon: Globe,
      label: "Website",
      value: "rohitkm25.github.io",
      link: "https://rohitkm25.github.io",
    },
    {
      icon: Linkedin,
      label: "LinkedIn",
      value: "linkedin.com/in/rohitkm25",
      link: "https://linkedin.com/in/rohitkm25",
    },
  ];

  return (
    <section id="contact" className="py-20 px-4 sm:px-6 lg:px-8 bg-muted/30">
      <div className="max-w-4xl mx-auto">
        <h2 className="text-4xl md:text-5xl font-bold text-primary mb-12 animate-fade-in-up">
          Contact
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {contactInfo.map((info, index) => (
            <a
              key={index}
              href={info.link}
              target={info.link.startsWith("http") ? "_blank" : undefined}
              rel={info.link.startsWith("http") ? "noopener noreferrer" : undefined}
            >
              <Card
                className="p-6 hover:shadow-lg transition-all duration-300 hover:-translate-y-1 bg-card border-2 border-border cursor-pointer animate-fade-in-up group"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <div className="flex items-center gap-4">
                  <div className="p-3 bg-primary/10 rounded-lg group-hover:bg-primary/20 transition-colors">
                    <info.icon className="h-6 w-6 text-primary" />
                  </div>
                  <div>
                    <p className="text-sm text-muted-foreground mb-1">{info.label}</p>
                    <p className="text-card-foreground font-medium group-hover:text-primary transition-colors">
                      {info.value}
                    </p>
                  </div>
                </div>
              </Card>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Contact;
