import type { SeoData, SocialLinks } from "./types";

export const socialLinks: SocialLinks = {
  email: "dohuy8391@gmail.com",
  phone: "0337 998 303",
  linkedin: "https://www.linkedin.com/in/itdqh",
  gitlab: "https://gitlab.com/DQH8391",
};

export const seoData: SeoData = {
  title: "Đỗ Quốc Huy — Senior Software Engineer",
  description:
    "Senior Software Engineer. Làm backend, microservices, SSO (OAuth2/OIDC/SAML) và tối ưu database.",
  author: "Đỗ Quốc Huy",
  jobTitle: "Senior Software Engineer",
  image: "/opengraph-image",
  url: (process.env.NEXT_PUBLIC_SITE_URL || process.env.SITE_URL || "https://info.quochuy.xyz").replace(/\/$/, ""),
  keywords: [
    "Đỗ Quốc Huy",
    "Do Quoc Huy",
    "Senior Software Engineer",
    "Software Engineer",
    "Backend",
    "NestJS",
    "Go",
    "SSO",
  ],
};
