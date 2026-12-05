import type { SeoData, SocialLinks } from "./types";

export const socialLinks: SocialLinks = {
  email: "dohuy8391@gmail.com",
  phone: "0337 998 303",
  linkedin: "https://www.linkedin.com/in/itdqh",
  gitlab: "https://gitlab.com/DQH8391",
};

export const seoData: SeoData = {
  title: "Đỗ Quốc Huy — Senior Backend Engineer",
  description:
    "Senior Backend Engineer tập trung vào hệ thống phân tán, microservices, identity (SSO/OIDC/SAML) và độ tin cậy của dữ liệu.",
  author: "Đỗ Quốc Huy",
  jobTitle: "Senior Backend Engineer",
  image: "/opengraph-image",
  url: (process.env.NEXT_PUBLIC_SITE_URL || process.env.SITE_URL || "https://info.quochuy.xyz").replace(/\/$/, ""),
  keywords: [
    "Đỗ Quốc Huy",
    "Do Quoc Huy",
    "Senior Backend Engineer",
    "Distributed Systems",
    "Microservices",
    "NestJS",
    "Go",
    "Single Sign-On SSO",
  ],
};
