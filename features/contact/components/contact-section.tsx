import { contactData, uiTranslations } from "@/lib/portfolio-data";
import { ContactMap } from "./contact-map";
import { ContactInfoCards } from "./contact-info-cards";
import { ContactForm } from "./contact-form";

interface ContactSectionProps {
  data?: any;
  language?: "es" | "en";
}

export function ContactSection({ data, language = "es" }: ContactSectionProps) {
  const contentData = data || contactData[language];
  const t = uiTranslations[language].contact;

  return (
    <div className="space-y-6 md:space-y-8">
      <div>
        <h2 className="text-2xl md:text-3xl font-bold text-foreground mb-4">
          {t.contact}
        </h2>
        <div className="w-10 h-1 bg-accent rounded-full mb-6" />
      </div>

      <ContactMap mapEmbedUrl={contentData.mapEmbedUrl} title={t.officeLocation} />

      <ContactInfoCards
        email={contentData.email}
        phone={contentData.phone}
        location={contentData.location}
        translations={t}
      />

      <ContactForm translations={t.form} />
    </div>
  );
}
