// İletişim bölümündeki ve altbilgideki dış bağlantılar.

export interface OutboundLink {
  label: string;
  href: string;
}

export const siteLinks: OutboundLink[] = [{ label: "Neawe Forge", href: "https://neaweforge.com/" }];

export const profileLinks: OutboundLink[] = [
  { label: "LinkedIn", href: "https://linkedin.com/in/saitkaplan" },
  { label: "GitHub", href: "https://github.com/saitkaplan" },
];
