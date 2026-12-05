import { ImageResponse } from "next/og";
import { seoData } from "../portfolio";

export const alt = "Do Quoc Huy — Senior Software Engineer";

export const size = {
  width: 1200,
  height: 630,
};

export const contentType = "image/png";

export default function Image() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          background: "#0c0c0d",
          color: "#ededee",
          padding: "80px",
          fontFamily: "Arial",
        }}
      >
        <div style={{ display: "flex", justifyContent: "space-between", fontSize: 26, color: "#71717a" }}>
          <span>{new URL(seoData.url).hostname}</span>
          <span style={{ color: "#5eead4", letterSpacing: 4 }}>SENIOR SOFTWARE ENGINEER</span>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: 24 }}>
          <h1 style={{ margin: 0, fontSize: 96, lineHeight: 1, fontWeight: 800 }}>Do Quoc Huy</h1>
          <p style={{ margin: 0, maxWidth: 920, fontSize: 38, lineHeight: 1.35, color: "#a1a1aa", fontWeight: 500 }}>
            Backend APIs, microservices, SSO (OAuth2/OIDC/SAML), and database optimization.
          </p>
        </div>

        <div style={{ display: "flex", gap: 18, fontSize: 26, color: "#d4d4d8" }}>
          <span>NestJS · Go</span>
          <span style={{ color: "#3f3f46" }}>/</span>
          <span>gRPC · RabbitMQ</span>
          <span style={{ color: "#3f3f46" }}>/</span>
          <span>PostgreSQL · Redis</span>
        </div>
      </div>
    ),
    size
  );
}
