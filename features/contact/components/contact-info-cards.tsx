import { Mail, Phone, MapPin } from "lucide-react";

interface ContactInfoCardsProps {
  email: string;
  phone: string;
  location: string;
  translations: {
    email: string;
    phone: string;
    location: string;
  };
}

export function ContactInfoCards({
  email,
  phone,
  location,
  translations,
}: ContactInfoCardsProps) {
  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-3 md:gap-4">
      {/* Email Card */}
      <div className="flex items-center gap-3 md:gap-4 p-4 md:p-5 bg-secondary rounded-xl md:rounded-2xl border border-border hover:border-accent transition-colors group">
        <div className="w-12 h-12 md:w-14 md:h-14 bg-accent/10 rounded-xl flex items-center justify-center shrink-0 group-hover:bg-accent/20 transition-colors">
          <Mail className="w-5 h-5 md:w-6 md:h-6 text-accent" />
        </div>
        <div className="min-w-0 flex-1">
          <h3 className="text-xs md:text-sm font-medium text-muted-foreground mb-1">
            {translations.email}
          </h3>
          <a
            href={`mailto:${email}`}
            className="text-sm md:text-base text-foreground hover:text-accent transition-colors font-medium truncate block"
          >
            {email}
          </a>
        </div>
      </div>

      {/* Phone Card */}
      <div className="flex items-center gap-3 md:gap-4 p-4 md:p-5 bg-secondary rounded-xl md:rounded-2xl border border-border hover:border-accent transition-colors group">
        <div className="w-12 h-12 md:w-14 md:h-14 bg-accent/10 rounded-xl flex items-center justify-center shrink-0 group-hover:bg-accent/20 transition-colors">
          <Phone className="w-5 h-5 md:w-6 md:h-6 text-accent" />
        </div>
        <div className="min-w-0 flex-1">
          <h3 className="text-xs md:text-sm font-medium text-muted-foreground mb-1">
            {translations.phone}
          </h3>
          <a
            href={`tel:${phone.replace(/\s/g, "")}`}
            className="text-sm md:text-base text-foreground hover:text-accent transition-colors font-medium truncate block"
          >
            {phone}
          </a>
        </div>
      </div>

      {/* Location Card */}
      <div className="flex items-center gap-3 md:gap-4 p-4 md:p-5 bg-secondary rounded-xl md:rounded-2xl border border-border hover:border-accent transition-colors group">
        <div className="w-12 h-12 md:w-14 md:h-14 bg-accent/10 rounded-xl flex items-center justify-center shrink-0 group-hover:bg-accent/20 transition-colors">
          <MapPin className="w-5 h-5 md:w-6 md:h-6 text-accent" />
        </div>
        <div className="min-w-0 flex-1">
          <h3 className="text-xs md:text-sm font-medium text-muted-foreground mb-1">
            {translations.location}
          </h3>
          <p className="text-sm md:text-base text-foreground font-medium truncate">
            {location}
          </p>
        </div>
      </div>
    </div>
  );
}
