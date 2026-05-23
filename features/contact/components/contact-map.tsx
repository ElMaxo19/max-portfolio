interface ContactMapProps {
  mapEmbedUrl: string;
  title: string;
}

export function ContactMap({ mapEmbedUrl, title }: ContactMapProps) {
  return (
    <div className="w-full h-64 md:h-80 rounded-xl md:rounded-2xl overflow-hidden border border-border bg-secondary">
      <iframe
        src={mapEmbedUrl}
        width="100%"
        height="100%"
        style={{ border: 0 }}
        allowFullScreen
        loading="lazy"
        referrerPolicy="no-referrer-when-downgrade"
        title={title}
      />
    </div>
  );
}
