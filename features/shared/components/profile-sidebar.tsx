import { Mail, Phone, Calendar, MapPin } from "lucide-react";
import { Github, Linkedin } from "lucide-react";
import { profileData, uiTranslations } from "@/lib/portfolio-data";

interface ProfileSidebarProps {
  data?: any;
  language?: "es" | "en";
}

export function ProfileSidebar({ data, language = "es" }: ProfileSidebarProps) {
  const sidebarData = data || profileData[language];
  const t = uiTranslations[language].sidebar;

  return (
    <aside className="w-full lg:w-80 bg-card rounded-2xl border border-border lg:sticky lg:top-8 h-fit shadow-lg">
      {/* Profile Image */}
      <div className="flex flex-col items-center p-4 md:p-6 bg-secondary rounded-t-2xl shadow-md">
        <div className="relative w-24 h-24 md:w-32 md:h-32 mb-4 md:mb-6">
          <div className="border-3 border-border absolute rounded-full overflow-hidden">
            <img
              src={sidebarData.avatar || "/placeholder.svg"}
              alt={sidebarData.name}
              className="transform -translate-x-09 w-full h-full object-cover rounded-3xl scale-102"
            />
          </div>
        </div>

        <h1 className="text-xl md:text-2xl font-bold text-foreground mb-1 text-center">
          {sidebarData.name}
        </h1>
        <p className="text-xs md:text-sm text-muted-foreground bg-secondary px-3 md:px-4 py-1 rounded-lg">
          {sidebarData.title}
        </p>
      </div>

      {/* Contact Info */}
      <div className="inset-shadow-sm grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-3 md:gap-4 p-4 md:p-6">
        <div className="flex items-start gap-3">
          <div className="w-10 h-10 rounded-lg bg-secondary flex items-center justify-center shrink-0">
            <Mail className="w-5 h-5 text-accent" />
          </div>
          <div className="flex-1 min-w-0">
            <p className="text-xs text-muted-foreground uppercase mb-1">
              {t.email}
            </p>
            <a
              href={`mailto:${sidebarData.email}`}
              className="text-sm text-foreground hover:text-accent transition-colors break-all"
            >
              {sidebarData.email}
            </a>
          </div>
        </div>

        <div className="flex items-start gap-3">
          <div className="w-10 h-10 rounded-lg bg-secondary flex items-center justify-center shrink-0">
            <Phone className="w-5 h-5 text-accent" />
          </div>
          <div className="flex-1">
            <p className="text-xs text-muted-foreground uppercase mb-1">
              {t.phone}
            </p>
            <a
              href={`tel:${sidebarData.phone.replace(/\s/g, "")}`}
              className="text-sm text-foreground hover:text-accent transition-colors"
            >
              {sidebarData.phone}
            </a>
          </div>
        </div>

        <div className="flex items-start gap-3">
          <div className="w-10 h-10 rounded-lg bg-secondary flex items-center justify-center shrink-0">
            <Calendar className="w-5 h-5 text-accent" />
          </div>
          <div className="flex-1">
            <p className="text-xs text-muted-foreground uppercase mb-1">
              {t.birthday}
            </p>
            <p className="text-sm text-foreground">{sidebarData.birthday}</p>
          </div>
        </div>

        <div className="flex items-start gap-3">
          <div className="w-10 h-10 rounded-lg bg-secondary flex items-center justify-center shrink-0">
            <MapPin className="w-5 h-5 text-accent" />
          </div>
          <div className="flex-1">
            <p className="text-xs text-muted-foreground uppercase mb-1">
              {t.location}
            </p>
            <p className="text-sm text-foreground">{sidebarData.location}</p>
          </div>
        </div>
      </div>

      {/* Social Links */}
      <div className="bg-secondary rounded-b-2xl flex items-center justify-center gap-4 mt-4 md:mt-6 pt-4 md:pt-6 border-t border-border p-4 md:p-6">
        <a
          href={sidebarData.social.github}
          target="_blank"
          rel="noopener noreferrer"
          className="border-2 border-border w-10 h-10 rounded-lg bg-secondary hover:bg-accent hover:text-accent-foreground transition-colors flex items-center justify-center"
          aria-label="GitHub"
        >
          <Github className="w-5 h-5" />
        </a>
        <a
          href={sidebarData.social.linkedin}
          target="_blank"
          rel="noopener noreferrer"
          className="border-2 border-border w-10 h-10 rounded-lg bg-secondary hover:bg-accent hover:text-accent-foreground transition-colors flex items-center justify-center"
          aria-label="LinkedIn"
        >
          <Linkedin className="w-5 h-5" />
        </a>
      </div>
    </aside>
  );
}
