import { resumeData, uiTranslations } from "@/lib/portfolio-data";

interface ResumeSectionProps {
  data?: any;
  language?: "es" | "en";
}

export function ResumeSection({ data, language = "es" }: ResumeSectionProps) {
  const contentData = data || resumeData[language];
  const t = uiTranslations[language].resume;

  return (
    <div className="space-y-8 md:space-y-10">
      <div>
        <h2 className="text-2xl md:text-3xl font-bold text-foreground mb-4">
          {t.resume}
        </h2>
        <div className="w-10 h-1 bg-accent rounded-full mb-6" />
      </div>

      {/* Education */}
      <div>
        <div className="flex items-center gap-2 md:gap-3 mb-6">
          <h3 className="md:ml-4 text-xl md:text-2xl font-bold text-foreground">
            {t.education}
          </h3>
        </div>
        <div className="space-y-4">
          {contentData.education.map((item: any, index: number) => (
            <div
              key={index}
              className="bg-secondary p-4 md:p-6 rounded-2xl border-border"
            >
              <h4 className="rounded-2xl text-base md:text-lg font-semibold text-foreground mb-2">
                {item.title}
              </h4>
              <p className="text-xs md:text-sm text-accent mb-2">
                {item.period}
              </p>
              <p className="text-xs md:text-sm text-muted-foreground leading-relaxed">
                {item.description}
              </p>
            </div>
          ))}
        </div>
      </div>

      {/* Skills */}
      <div>
        <h3 className="md:ml-4 text-xl md:text-2xl font-bold text-foreground mb-6">
          {t.mySkills}
        </h3>
        <div className="space-y-5 md:space-y-6">
          {contentData.skills.map((skill: any, index: number) => (
            <div key={index}>
              <div className="flex justify-between mb-2 bg-secondary p-4 rounded-2xl">
                <span className="text-xs md:text-sm font-medium text-foreground">
                  {skill.name}
                </span>
                <span className="text-xs md:text-sm text-muted-foreground">
                  {skill.level}%
                </span>
              </div>
              <div className="h-2 bg-secondary rounded-full overflow-hidden">
                <div
                  className="ml-1 h-full bg-accent rounded-full transition-all duration-1000 ease-out"
                  style={{ width: `${skill.level}%` }}
                />
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
