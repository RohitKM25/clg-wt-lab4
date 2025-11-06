import { ExternalLink } from "lucide-react";
import { Button } from "@/components/ui/button";

const Hero = () => {
  return (
    <section
      id="hero"
      className="min-h-[60vh] flex items-center justify-center bg-gradient-to-br from-[hsl(var(--hero-gradient-start))] to-[hsl(var(--hero-gradient-end))] text-white pt-16"
    >
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center py-20 animate-fade-in-up">
        <h1 className="text-5xl md:text-6xl font-bold mb-6">Rohit K Manoj</h1>
        <p className="text-xl md:text-2xl mb-4 text-white/90">
          Web Developer | AI/ML | Compiler Dev
        </p>
        <div className="flex flex-wrap items-center justify-center gap-4 mt-8">
          <Button
            variant="secondary"
            size="lg"
            onClick={() => window.open("https://rohitkm25.github.io", "_blank")}
            className="bg-white/20 backdrop-blur-sm hover:bg-white/30 text-white border-white/30"
          >
            <ExternalLink className="mr-2 h-4 w-4" />
            Visit Portfolio
          </Button>
          <Button
            variant="outline"
            size="lg"
            onClick={() => {
              const element = document.getElementById("contact");
              element?.scrollIntoView({ behavior: "smooth" });
            }}
            className="bg-transparent hover:bg-white/10 text-white border-white/50 hover:border-white"
          >
            Get in Touch
          </Button>
        </div>
      </div>
    </section>
  );
};

export default Hero;
