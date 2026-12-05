import type { Language, LocalizedPortfolioContent } from "./types";

export const uiTranslations = {
  vi: {
    navAbout: "Giới thiệu",
    navExperience: "Kinh nghiệm",
    navWork: "Dự án",
    navArchitecture: "Kiến trúc",
    navContact: "Liên hệ",
    themeToggle: "Đổi giao diện sáng/tối",
    languageToggle: "Switch to English",
    sectionAbout: "Cách tôi làm việc",
    sectionExperience: "Kinh nghiệm",
    sectionWork: "Dự án tiêu biểu",
    sectionArchitecture: "Kiến trúc",
    sectionSkills: "Kỹ năng",
    sectionEducation: "Học vấn",
    sectionContact: "Liên hệ",
    problem: "Bài toán",
    decisions: "Quyết định kỹ thuật",
    repo: "Mã nguồn",
    docs: "Tài liệu",
    happyPath: "Luồng thành công",
    failurePath: "Luồng lỗi & bù trừ",
    next: "Bước tiếp",
    prev: "Quay lại",
    reset: "Làm lại",
    step: "Bước",
    tradeoffs: "Đánh đổi đã cân nhắc",
    contactHeadline: "Đang xây hệ thống cần chạy ổn định khi lớn lên? Nói chuyện nhé.",
    contactBody:
      "Tôi sẵn sàng trao đổi về vị trí Senior/Lead Backend, tư vấn kiến trúc hoặc review hệ thống hiện có.",
    emailMe: "Gửi email",
    copy: "Sao chép",
    copied: "Đã chép",
    footer: "Thiết kế & phát triển bởi Đỗ Quốc Huy.",
  },
  en: {
    navAbout: "About",
    navExperience: "Experience",
    navWork: "Work",
    navArchitecture: "Architecture",
    navContact: "Contact",
    themeToggle: "Toggle light/dark theme",
    languageToggle: "Chuyển sang tiếng Việt",
    sectionAbout: "How I work",
    sectionExperience: "Experience",
    sectionWork: "Selected work",
    sectionArchitecture: "Architecture",
    sectionSkills: "Skills",
    sectionEducation: "Education",
    sectionContact: "Contact",
    problem: "Problem",
    decisions: "Key decisions",
    repo: "Source",
    docs: "Docs",
    happyPath: "Happy path",
    failurePath: "Failure & compensation",
    next: "Next",
    prev: "Back",
    reset: "Restart",
    step: "Step",
    tradeoffs: "Trade-offs considered",
    contactHeadline: "Building a system that has to keep working as it grows? Let's talk.",
    contactBody:
      "Open to Senior/Lead Backend roles, architecture consulting, and reviews of existing systems.",
    emailMe: "Email me",
    copy: "Copy",
    copied: "Copied",
    footer: "Designed & built by Do Quoc Huy.",
  },
} as const;

export type UiKey = keyof typeof uiTranslations.vi;

const vi: LocalizedPortfolioContent = {
  profile: {
    name: "Đỗ Quốc Huy",
    role: "Senior Backend Engineer",
    headline: "Tôi thiết kế hệ thống backend vẫn dễ hiểu, dễ vận hành khi quy mô và đội ngũ cùng lớn lên.",
    summary:
      "Tập trung vào hệ thống phân tán, giao tiếp giữa các service, identity (SSO/OIDC/SAML) và tính nhất quán dữ liệu. Hiện tại tôi phụ trách thiết kế và phát triển backend cho hạ tầng xử lý ảnh/video tại Beatcolor.",
    location: "Hà Nội, Việt Nam",
    experienceLabel: "3+ năm kinh nghiệm",
    availability: "Sẵn sàng cho cơ hội Senior / Lead",
  },
  impact: [
    { value: "3+", label: "năm xây dựng backend production" },
    { value: "CQRS · Saga · Outbox", label: "áp dụng trong hệ thống thực tế" },
    { value: "2", label: "hệ thống tự thiết kế end-to-end" },
    { value: "TS · Go · Python · Java", label: "ngôn ngữ backend đã sử dụng" },
  ],
  principles: [
    {
      title: "Contract trước, code sau",
      desc: "Chốt API/proto contract và luồng dữ liệu trước khi viết logic để các team phát triển song song và giảm rework.",
    },
    {
      title: "Thiết kế cho lúc hỏng",
      desc: "Mặc định mạng sẽ lỗi, message sẽ trùng, service sẽ chết. Idempotency, retry có kiểm soát và outbox là yêu cầu, không phải tối ưu.",
    },
    {
      title: "Đo trước khi tối ưu",
      desc: "EXPLAIN ANALYZE, benchmark và metrics đi trước mọi quyết định thêm cache, index hay tách service.",
    },
    {
      title: "Đơn giản là một tính năng",
      desc: "Chọn giải pháp ít thành phần nhất đáp ứng được yêu cầu, và ghi lại lý do để người sau tiếp quản dễ dàng.",
    },
  ],
  experience: [
    {
      role: "Senior Backend Engineer",
      company: "Beatcolor",
      period: "08/2025 — Nay",
      context: "Xử lý ảnh, video, 3D cho khách hàng quốc tế và giải pháp B2B.",
      highlights: [
        "Thiết kế lớp API cho pipeline xử lý media, phân chia rõ REST, GraphQL và WebSocket theo từng kiểu tương tác.",
        "Định hình giao tiếp giữa các service: gRPC cho luồng đồng bộ cần phản hồi ngay, RabbitMQ cho tác vụ nặng và bất đồng bộ.",
        "Áp dụng CQRS, Saga (orchestration) và Transactional Outbox cho các luồng nghiệp vụ trải qua nhiều service, đảm bảo không mất sự kiện.",
        "Xây dựng chiến lược lưu trữ theo loại workload: database, cache và snapshot để giảm tải cho storage chính.",
        "Review thiết kế và code, chuẩn hoá API contract giữa backend và các team liên quan.",
      ],
      stack: ["NestJS", "Go", "gRPC", "RabbitMQ", "PostgreSQL", "Redis", "Docker"],
    },
    {
      role: "Software Engineer",
      company: "LifeteX",
      period: "05/2024 — 06/2025",
      context: "Phần mềm quản trị cho doanh nghiệp và khối Chính phủ.",
      highlights: [
        "Xây dựng REST và GraphQL API cho các module quản trị doanh nghiệp có dữ liệu tăng trưởng liên tục.",
        "Tối ưu truy vấn trên PostgreSQL, MySQL và MongoDB; thiết lập tách đọc/ghi với replica cho workload báo cáo.",
        "Tích hợp authentication, authorization và mã hoá dữ liệu cho các luồng nghiệp vụ nhạy cảm.",
        "Phát triển service bằng Node.js (NestJS/Express), Python và Java tuỳ theo bài toán.",
      ],
      stack: ["NestJS", "Express", "PostgreSQL", "MySQL", "MongoDB", "Redis", "Python"],
    },
    {
      role: "Game Developer Intern",
      company: "GSS",
      period: "07/2023 — 10/2023",
      context: "Studio lập trình game tại Huế.",
      highlights: ["Phát triển gameplay với Unity/C#, làm quen quy trình làm việc nhóm và version control."],
      stack: ["Unity", "C#"],
    },
  ],
  projects: [
    {
      name: "Hydra Tunnel",
      summary: "Reverse tunnel viết bằng Go để expose dịch vụ local ra internet một cách an toàn, hỗ trợ multi-tenant.",
      problem:
        "Cần một giải pháp tự host thay cho ngrok: nhiều tenant dùng chung hạ tầng, phải cô lập tài nguyên, có giới hạn và quan sát được.",
      decisions: [
        "Stream multiplexing trên một kết nối duy nhất giữa agent và core để giảm chi phí bắt tay và số kết nối mở.",
        "TLS end-to-end cùng xác thực bằng token cho mọi kết nối agent ↔ core.",
        "Quota manager và rate limiting theo tenant được enforce tại core, trước khi forward traffic.",
        "Prometheus metrics, health check và dashboard ngay từ đầu — vận hành được mới là xong.",
      ],
      stack: ["Go", "TLS", "Prometheus", "Docker"],
      repo: "https://gitlab.com/DQH8391/hydra-tunnel",
      docs: "https://hydragon2m.github.io/docs-tunnel",
    },
    {
      name: "SSO Identity Server",
      summary: "Identity server tập trung hỗ trợ OAuth 2.0, OpenID Connect và SAML 2.0, kèm MFA và WebAuthn.",
      problem:
        "Nhiều ứng dụng nội bộ mỗi nơi một cơ chế đăng nhập. Cần một nguồn định danh duy nhất với SSO/SLO và hỗ trợ cả hệ thống cũ dùng SAML.",
      decisions: [
        "Authorization Code + PKCE cho SPA để tránh lộ mã xác thực trên trình duyệt.",
        "Session và refresh token lưu trên Redis với TTL, cho phép thu hồi tức thì và Single Logout.",
        "Hỗ trợ song song OIDC và SAML 2.0 để tích hợp được cả hệ thống mới lẫn cũ.",
        "MFA (TOTP), social login và FIDO2/WebAuthn cho hướng xác thực không mật khẩu.",
      ],
      stack: ["NestJS", "MySQL", "Redis", "OIDC", "SAML 2.0", "WebAuthn"],
      repo: "https://gitlab.com/DQH8391/sso-identity-server",
    },
  ],
  skills: [
    { group: "Ngôn ngữ & Framework", items: ["TypeScript / NestJS", "Go", "Python / FastAPI", "Java", "Express"] },
    { group: "Hệ thống phân tán", items: ["gRPC / Protobuf", "RabbitMQ", "CQRS", "Saga", "Transactional Outbox", "Idempotency"] },
    { group: "Dữ liệu", items: ["PostgreSQL", "MySQL", "MongoDB", "Redis", "Replication", "Query tuning"] },
    { group: "Bảo mật & Identity", items: ["OAuth 2.0 / OIDC", "SAML 2.0", "MFA", "WebAuthn / FIDO2", "Encryption"] },
    { group: "Hạ tầng & Vận hành", items: ["Docker", "GitLab CI/CD", "AWS EC2", "Prometheus", "Linux"] },
  ],
  education: [{ school: "Trường Đại học Phú Xuân, Huế", degree: "Cử nhân Công nghệ Thông tin", period: "2020 — 2024" }],
  architecture: {
    title: "Giao dịch phân tán với Outbox + Saga",
    intro:
      "Một luồng tôi áp dụng thực tế: tạo đơn hàng đi qua nhiều service mà không dùng 2-phase commit, và không mất sự kiện khi broker hay mạng gặp sự cố.",
    happyPath: [
      { nodes: ["client", "order"], edges: ["client-order"], text: "Client gọi POST /orders tới Order Service." },
      {
        nodes: ["order", "db"],
        edges: ["order-db"],
        text: "Trong cùng một transaction: ghi đơn hàng trạng thái PENDING và ghi sự kiện OrderCreated vào bảng outbox. Hoặc cả hai, hoặc không gì cả.",
      },
      {
        nodes: ["db", "relay"],
        edges: ["db-relay"],
        text: "Outbox relay đọc các bản ghi chưa publish (polling hoặc đọc WAL).",
      },
      {
        nodes: ["relay", "broker"],
        edges: ["relay-broker"],
        text: "Publish lên RabbitMQ với publisher confirms. Chỉ đánh dấu đã gửi sau khi broker xác nhận → at-least-once.",
      },
      {
        nodes: ["broker", "saga"],
        edges: ["broker-saga"],
        text: "Saga orchestrator nhận sự kiện và khử trùng lặp theo event id — consumer phải idempotent.",
      },
      {
        nodes: ["saga", "inventory", "payment"],
        edges: ["saga-inventory", "saga-payment"],
        text: "Orchestrator gọi giữ kho và thanh toán; trạng thái saga được lưu lại sau mỗi bước.",
      },
      { nodes: ["saga", "order"], edges: [], text: "Cả hai bước thành công → đơn hàng chuyển sang COMPLETED." },
    ],
    failurePath: [
      { nodes: ["client", "order"], edges: ["client-order"], text: "Client gọi POST /orders tới Order Service." },
      {
        nodes: ["order", "db"],
        edges: ["order-db"],
        text: "Ghi đơn hàng PENDING và sự kiện outbox trong cùng một transaction.",
      },
      {
        nodes: ["db", "relay", "broker"],
        edges: ["db-relay", "relay-broker"],
        text: "Relay publish sự kiện. Nếu broker sập, bản ghi vẫn nằm trong outbox và được gửi lại sau.",
      },
      { nodes: ["broker", "saga"], edges: ["broker-saga"], text: "Saga orchestrator nhận OrderCreated." },
      {
        nodes: ["saga", "inventory"],
        edges: ["saga-inventory"],
        text: "Giữ kho thành công.",
      },
      {
        nodes: ["saga", "payment"],
        edges: ["saga-payment"],
        text: "Thanh toán thất bại (số dư không đủ).",
        failure: true,
      },
      {
        nodes: ["saga", "inventory"],
        edges: ["saga-inventory"],
        text: "Orchestrator phát lệnh bù trừ: giải phóng kho đã giữ. Đơn hàng chuyển sang FAILED — dữ liệu nhất quán mà không cần khoá phân tán.",
        failure: true,
      },
    ],
    tradeoffs: [
      "At-least-once nghĩa là message có thể trùng → mọi consumer phải idempotent.",
      "Orchestration dễ theo dõi và debug hơn choreography, đổi lại orchestrator là một thành phần cần vận hành tốt.",
      "Polling outbox đơn giản nhưng thêm độ trễ; CDC/WAL nhanh hơn nhưng phức tạp hơn về hạ tầng.",
    ],
  },
};

const en: LocalizedPortfolioContent = {
  profile: {
    name: "Do Quoc Huy",
    role: "Senior Backend Engineer",
    headline: "I design backend systems that stay understandable and operable as both scale and team grow.",
    summary:
      "Focused on distributed systems, service-to-service communication, identity (SSO/OIDC/SAML), and data consistency. I currently own backend design and development for the image/video processing platform at Beatcolor.",
    location: "Hanoi, Vietnam",
    experienceLabel: "3+ years of experience",
    availability: "Open to Senior / Lead roles",
  },
  impact: [
    { value: "3+", label: "years building production backends" },
    { value: "CQRS · Saga · Outbox", label: "applied in real systems" },
    { value: "2", label: "systems designed end-to-end" },
    { value: "TS · Go · Python · Java", label: "backend languages used" },
  ],
  principles: [
    {
      title: "Contract first, code second",
      desc: "Agree on API/proto contracts and data flow before writing logic, so teams can work in parallel with less rework.",
    },
    {
      title: "Design for failure",
      desc: "Assume the network fails, messages duplicate, and services die. Idempotency, bounded retries, and outboxes are requirements, not optimizations.",
    },
    {
      title: "Measure before optimizing",
      desc: "EXPLAIN ANALYZE, benchmarks, and metrics come before any decision to add a cache, an index, or a new service.",
    },
    {
      title: "Simplicity is a feature",
      desc: "Pick the solution with the fewest moving parts that meets the requirements — and write down why, for whoever comes next.",
    },
  ],
  experience: [
    {
      role: "Senior Backend Engineer",
      company: "Beatcolor",
      period: "08/2025 — Present",
      context: "Image, video, and 3D processing for international clients and B2B solutions.",
      highlights: [
        "Designed the API layer for the media pipeline, splitting REST, GraphQL, and WebSocket by interaction type.",
        "Shaped inter-service communication: gRPC for synchronous request/response, RabbitMQ for heavy asynchronous work.",
        "Applied CQRS, orchestrated Sagas, and the Transactional Outbox to multi-service workflows so no event is lost.",
        "Built a workload-aware storage strategy across database, cache, and snapshots to offload primary storage.",
        "Review designs and code, and standardize API contracts between backend and partner teams.",
      ],
      stack: ["NestJS", "Go", "gRPC", "RabbitMQ", "PostgreSQL", "Redis", "Docker"],
    },
    {
      role: "Software Engineer",
      company: "LifeteX",
      period: "05/2024 — 06/2025",
      context: "Management software for enterprises and government organizations.",
      highlights: [
        "Built REST and GraphQL APIs for enterprise modules with continuously growing data.",
        "Tuned queries across PostgreSQL, MySQL, and MongoDB; set up read/write splitting with replicas for reporting workloads.",
        "Integrated authentication, authorization, and data encryption into sensitive business flows.",
        "Developed services in Node.js (NestJS/Express), Python, and Java depending on the problem.",
      ],
      stack: ["NestJS", "Express", "PostgreSQL", "MySQL", "MongoDB", "Redis", "Python"],
    },
    {
      role: "Game Developer Intern",
      company: "GSS",
      period: "07/2023 — 10/2023",
      context: "Game development studio in Hue.",
      highlights: ["Built gameplay features in Unity/C# and learned team workflows and version control."],
      stack: ["Unity", "C#"],
    },
  ],
  projects: [
    {
      name: "Hydra Tunnel",
      summary: "A Go reverse tunnel that securely exposes local services to the internet, with multi-tenant support.",
      problem:
        "A self-hosted alternative to ngrok: many tenants sharing infrastructure, with resource isolation, limits, and observability.",
      decisions: [
        "Stream multiplexing over a single agent ↔ core connection to cut handshake cost and open connections.",
        "End-to-end TLS with token-based authentication on every agent ↔ core link.",
        "Per-tenant quotas and rate limits enforced at the core, before traffic is forwarded.",
        "Prometheus metrics, health checks, and a dashboard from day one — it's done when it's operable.",
      ],
      stack: ["Go", "TLS", "Prometheus", "Docker"],
      repo: "https://gitlab.com/DQH8391/hydra-tunnel",
      docs: "https://hydragon2m.github.io/docs-tunnel",
    },
    {
      name: "SSO Identity Server",
      summary: "A centralized identity server supporting OAuth 2.0, OpenID Connect, and SAML 2.0, with MFA and WebAuthn.",
      problem:
        "Internal apps each had their own login. They needed a single source of identity with SSO/SLO that also supports legacy SAML systems.",
      decisions: [
        "Authorization Code + PKCE for SPAs to avoid leaking auth codes in the browser.",
        "Sessions and refresh tokens in Redis with TTLs, enabling instant revocation and Single Logout.",
        "OIDC and SAML 2.0 side by side to integrate both modern and legacy systems.",
        "MFA (TOTP), social login, and FIDO2/WebAuthn toward passwordless authentication.",
      ],
      stack: ["NestJS", "MySQL", "Redis", "OIDC", "SAML 2.0", "WebAuthn"],
      repo: "https://gitlab.com/DQH8391/sso-identity-server",
    },
  ],
  skills: [
    { group: "Languages & Frameworks", items: ["TypeScript / NestJS", "Go", "Python / FastAPI", "Java", "Express"] },
    { group: "Distributed systems", items: ["gRPC / Protobuf", "RabbitMQ", "CQRS", "Saga", "Transactional Outbox", "Idempotency"] },
    { group: "Data", items: ["PostgreSQL", "MySQL", "MongoDB", "Redis", "Replication", "Query tuning"] },
    { group: "Security & Identity", items: ["OAuth 2.0 / OIDC", "SAML 2.0", "MFA", "WebAuthn / FIDO2", "Encryption"] },
    { group: "Infrastructure & Ops", items: ["Docker", "GitLab CI/CD", "AWS EC2", "Prometheus", "Linux"] },
  ],
  education: [{ school: "Phu Xuan University, Hue", degree: "B.Sc. in Information Technology", period: "2020 — 2024" }],
  architecture: {
    title: "Distributed transactions with Outbox + Saga",
    intro:
      "A flow I use in practice: creating an order across several services without two-phase commit, and without losing events when the broker or network misbehaves.",
    happyPath: [
      { nodes: ["client", "order"], edges: ["client-order"], text: "The client calls POST /orders on the Order Service." },
      {
        nodes: ["order", "db"],
        edges: ["order-db"],
        text: "In one transaction: insert the order as PENDING and write an OrderCreated event to the outbox table. Both or neither.",
      },
      {
        nodes: ["db", "relay"],
        edges: ["db-relay"],
        text: "The outbox relay picks up unpublished rows (polling or WAL tailing).",
      },
      {
        nodes: ["relay", "broker"],
        edges: ["relay-broker"],
        text: "Publish to RabbitMQ with publisher confirms. Rows are marked sent only after the broker acks → at-least-once.",
      },
      {
        nodes: ["broker", "saga"],
        edges: ["broker-saga"],
        text: "The saga orchestrator consumes the event and de-duplicates by event id — consumers must be idempotent.",
      },
      {
        nodes: ["saga", "inventory", "payment"],
        edges: ["saga-inventory", "saga-payment"],
        text: "The orchestrator reserves stock and charges payment, persisting saga state after each step.",
      },
      { nodes: ["saga", "order"], edges: [], text: "Both steps succeed → the order moves to COMPLETED." },
    ],
    failurePath: [
      { nodes: ["client", "order"], edges: ["client-order"], text: "The client calls POST /orders on the Order Service." },
      {
        nodes: ["order", "db"],
        edges: ["order-db"],
        text: "Insert the PENDING order and the outbox event in the same transaction.",
      },
      {
        nodes: ["db", "relay", "broker"],
        edges: ["db-relay", "relay-broker"],
        text: "The relay publishes the event. If the broker is down, the row stays in the outbox and is retried later.",
      },
      { nodes: ["broker", "saga"], edges: ["broker-saga"], text: "The saga orchestrator receives OrderCreated." },
      { nodes: ["saga", "inventory"], edges: ["saga-inventory"], text: "Stock reservation succeeds." },
      {
        nodes: ["saga", "payment"],
        edges: ["saga-payment"],
        text: "Payment fails (insufficient funds).",
        failure: true,
      },
      {
        nodes: ["saga", "inventory"],
        edges: ["saga-inventory"],
        text: "The orchestrator issues a compensating action to release the reserved stock. The order moves to FAILED — consistent, with no distributed locks.",
        failure: true,
      },
    ],
    tradeoffs: [
      "At-least-once delivery means duplicates are possible → every consumer must be idempotent.",
      "Orchestration is easier to trace and debug than choreography, at the cost of an orchestrator that must be operated well.",
      "Polling the outbox is simple but adds latency; CDC/WAL tailing is faster but heavier on infrastructure.",
    ],
  },
};

export const localizedPortfolio: Record<Language, LocalizedPortfolioContent> = { vi, en };
