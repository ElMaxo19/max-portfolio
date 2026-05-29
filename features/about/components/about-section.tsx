import { PenTool, Code, Gauge, Zap } from "lucide-react";
import { aboutData, uiTranslations } from "@/lib/portfolio-data";
import { TechnologyShowcase } from "@/features/about/components/TechnologyCarousel";

const iconMap = {
  Code,
  Zap,
  Gauge,
  PenTool,
};

interface AboutSectionProps {
  data?: any;
  language?: "es" | "en";
}

export function AboutSection({ data, language = "es" }: AboutSectionProps) {
  const contentData = data || aboutData[language];
  const t = uiTranslations[language].about;

  const formatParagraph = (text: string) => {
    const parts = text.split(/(\*\*.*?\*\*)/g);
    return parts.map((part, index) => {
      if (part.startsWith("**") && part.endsWith("**")) {
        return (
          <strong key={index} className="font-bold text-foreground">
            {part.slice(2, -2)}
          </strong>
        );
      }
      return part;
    });
  };

  return (
    <div className="space-y-8 md:space-y-10">
      {/* About Me */}
      <div>
        <h2 className="text-2xl md:text-3xl font-bold text-foreground mb-4">
          {t.aboutMe}
        </h2>
        <div className="w-10 h-1 bg-accent rounded-full mb-6" />
        <div className="bg-secondary p-4 rounded-2xl space-y-4 text-sm md:text-base text-muted-foreground leading-relaxed">
          {contentData.description.map((paragraph: string, index: number) => (
            <p key={index}>{formatParagraph(paragraph)}</p>
          ))}
        </div>
      </div>

      {/* Mi Technologies*/}
      <div>
        <h2 className="text-2xl md:text-3xl font-bold text-foreground mb-4">
          {t.myTechnologies}
        </h2>
        <TechnologyShowcase title="Stack" autoplayDelay={2100} />
      </div>

      {/* What I'm Doing */}
      <div>
        <h3 className="text-2xl md:text-2xl font-bold text-foreground mb-6">
          {t.whatIDo}
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-3 md:gap-4">
          {contentData.services.map((service: any, index: number) => {
            const IconComponent = iconMap[service.icon as keyof typeof iconMap];
            return (
              <div
                key={index}
                className="flex gap-3 md:gap-4 p-4 md:p-6 bg-secondary rounded-xl md:rounded-2xl border border-border hover:border-accent transition-colors"
              >
                <div className="w-10 h-10 md:w-12 md:h-12 shrink-0">
                  <IconComponent
                    className="w-full h-full text-accent"
                    strokeWidth={1.5}
                  />
                </div>
                <div>
                  <h4 className="text-base md:text-lg font-semibold text-foreground mb-2">
                    {service.title}
                  </h4>
                  <p className="text-xs md:text-sm text-muted-foreground leading-relaxed">
                    {service.description}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
