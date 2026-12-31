// VI: Dữ liệu nội dung cho trang tài liệu kiến trúc (/architecture-documentation), trích toàn bộ từ file Word
//     cv-vovantung-03_2026.docx: 11 mục lớn đánh số theo tài liệu gốc, mỗi mục gồm các mục con; toàn bộ
//     văn bản và 22 hình trong file Word được đưa lên nguyên vẹn theo đúng thứ tự, hình được trích sang
//     public/images/tailieu-kien-truc/ và đặt trong đúng mục con của hình đó.
// EN: Content data for the architecture documentation page (/architecture-documentation), extracted in full from
//     the Word file cv-vovantung-03_2026.docx: 11 top-level numbered sections, each with its subsections;
//     all text and all 22 images from the Word file are carried over verbatim in order, images extracted to
//     public/images/tailieu-kien-truc/ and placed in their own subsection.

export type ArchBlock =
  | { type: 'paragraph'; text: string }
  | { type: 'list'; items: string[] }
  | { type: 'heading'; text: string }
  | { type: 'image'; src: string; alt: string; caption?: string }
  | { type: 'code'; text: string }

export type ArchSubsection = {
  id: string
  heading: string
  depth?: number
  blocks: ArchBlock[]
}

export type ArchSection = {
  id: string
  number: number
  title: string
  intro: ArchBlock[]
  subsections: ArchSubsection[]
}

export const ARCH_SECTIONS: ArchSection[] = [
  {
    "id": "muc-1-tong-quan-he-thong",
    "number": 1,
    "title": "TỔNG QUAN HỆ THỐNG",
    "subsections": [],
    "intro": [
      {
        "type": "paragraph",
        "text": "Tài liệu này mô tả một hệ thống Cloud Native On-Premise hoàn chỉnh được thiết kế theo kiến trúc microservices, đảm bảo các tiêu chí:"
      },
      {
        "type": "list",
        "items": [
          "Khả năng mở rộng (Scalability)",
          "Tính sẵn sàng cao (High Availability)",
          "Tính nhất quán dữ liệu (Data Consistency)",
          "Bảo mật (Security)",
          "Tự động hóa (Automation - CI/CD)",
          "Quan sát hệ thống (Observability)",
          "Hệ thống được triển khai hoàn toàn on-premise, sử dụng kubernetes làm nền tảng điều phối container, kết hợp với nhiều thành phần khác để tạo thành một hệ sinh thái hoàn chỉnh."
        ]
      }
    ]
  },
  {
    "id": "muc-2-kien-truc-tong-the",
    "number": 2,
    "title": "KIẾN TRÚC TỔNG THỂ",
    "subsections": [
      {
        "id": "muc-2-1-infrastructure-layer",
        "heading": "Infrastructure layer",
        "blocks": [
          {
            "type": "paragraph",
            "text": "Kubernetes cluster (01 control-plane, 03 worker nodes), Ceph storage cluster (03 nodes), Oracle RAC (database cluster 02 nodes)."
          }
        ]
      },
      {
        "id": "muc-2-2-platform-layer",
        "heading": "Platform Layer",
        "blocks": [
          {
            "type": "paragraph",
            "text": "Nginx (load balancer), Cert-manager (SSL/TLS), Istio service mesh, Keycloak (IAM), ActiveMQ (message broker), Redis (caching)."
          }
        ]
      },
      {
        "id": "muc-2-3-devops-layer",
        "heading": "DevOps layer",
        "blocks": [
          {
            "type": "paragraph",
            "text": "Jenkins (CI/CD), Nexus (artifact repository)."
          }
        ]
      },
      {
        "id": "muc-2-4-observability-layer",
        "heading": "Observability layer",
        "blocks": [
          {
            "type": "paragraph",
            "text": "Prometheus (metrics), Grafana (visualization), Loki (log aggregation), Promtail (Log collector)"
          }
        ]
      },
      {
        "id": "muc-2-5-application-layer",
        "heading": "Application layer",
        "blocks": [
          {
            "type": "paragraph",
            "text": "Microservices backend (spring boot), Frontend (next.js)."
          }
        ]
      }
    ],
    "intro": [
      {
        "type": "list",
        "items": [
          "Hệ thống được chia thành các lớp chính:"
        ]
      }
    ]
  },
  {
    "id": "muc-3-infrastructure-layer",
    "number": 3,
    "title": "INFRASTRUCTURE LAYER",
    "subsections": [
      {
        "id": "muc-3-1-kubernetes-cluster",
        "heading": "Kubernetes cluster",
        "blocks": [
          {
            "type": "paragraph",
            "text": "Hệ thống sử dụng kubernetes làm nền tảng điều phối container với cấu hình: 01 control plane node quản lý cluster, 03 worker nodes chạy workload. Thưc hiện vai trò orchestration container, auto-scaling, self-healing, service discovery. Kubernetes là nền tảng cốt lõi giúp hệ thống đạt được khả năng mở rộng và vận hành tự động."
          }
        ]
      },
      {
        "id": "muc-3-2-ceph-storage-cluster",
        "heading": "Ceph storage cluster",
        "blocks": [
          {
            "type": "paragraph",
            "text": "Ceph được triển khai với 03 nodes để cung cấp storage phân tán. Chức năng lưu trữ dữ liệu persistent cho kubernetes (PV/PVC), Lưu trữ file (document, image, video), backend storage cho các hệ thống như jenkins, nexus. Ceph storage cluster mang lại lợi ích là: Distributed storage, fault tolerance, high availability."
          }
        ]
      },
      {
        "id": "muc-3-3-oracle-rac",
        "heading": "Oracle RAC",
        "blocks": [
          {
            "type": "paragraph",
            "text": "Oracle RAC được sử dụng làm hệ quản trị cơ sở dữ liệu chính. Đảm bảo tính nhất quán dữ liệu, high availability cho database, phân tán tải truy vấn."
          }
        ]
      }
    ],
    "intro": []
  },
  {
    "id": "muc-4-platform-layer",
    "number": 4,
    "title": "PLATFORM LAYER",
    "subsections": [
      {
        "id": "muc-4-1-nginx-cert-manager",
        "heading": "Nginx + cert-manager",
        "blocks": [
          {
            "type": "paragraph",
            "text": "Nginx là entry point của hệ thống, load balancing; cert-manager tự động cấp và gia hạn SSL/TLS. Đảm bảo truy cập an toàn qua HTTPS."
          }
        ]
      },
      {
        "id": "muc-4-2-istio-service-mesh",
        "heading": "Istio service mesh",
        "blocks": [
          {
            "type": "paragraph",
            "text": "Istio đóng vai trò là API Gateway và service mesh. Xác thực JWT (RS512), phân quyền truy cập (AuthorizationPolicy), routing traffic, observability (tracing, metrics). Tách biệt logic bảo mật ra khỏi ứng dụng."
          }
        ]
      },
      {
        "id": "muc-4-3-keycloak-iam",
        "heading": "Keycloak (IAM)",
        "blocks": [
          {
            "type": "paragraph",
            "text": "Authentication (OIDC), authorization (role-based), cấp JWT token (RS512). Keycloak chỉ quản lý IAM, không quản lý nghiệp vụ user."
          }
        ]
      },
      {
        "id": "muc-4-4-activemq",
        "heading": "ActiveMQ",
        "blocks": [
          {
            "type": "paragraph",
            "text": "Giao tiếp bất đồng bộ giữa các microservices, triển khai Saga pattern. Đồng bộ dữ liệu user giữa Keycloak và Backend."
          }
        ]
      },
      {
        "id": "muc-4-5-redis",
        "heading": "Redis",
        "blocks": [
          {
            "type": "paragraph",
            "text": "Cache dữ liệu,…"
          }
        ]
      }
    ],
    "intro": []
  },
  {
    "id": "muc-5-devops-layer",
    "number": 5,
    "title": "DEVOPS LAYER",
    "subsections": [
      {
        "id": "muc-5-1-jenkins",
        "heading": "Jenkins",
        "blocks": [
          {
            "type": "paragraph",
            "text": "Thực hiện quy trình CI/CD pipeline, build, test, deploy microservices, tích hợp Kubernetes, Docker (kaniko)."
          }
        ]
      },
      {
        "id": "muc-5-2-nexus",
        "heading": "Nexus",
        "blocks": [
          {
            "type": "paragraph",
            "text": "Lưu trữ artifact."
          }
        ]
      }
    ],
    "intro": []
  },
  {
    "id": "muc-6-observability-layer",
    "number": 6,
    "title": "Observability Layer",
    "subsections": [],
    "intro": [
      {
        "type": "paragraph",
        "text": "Prometheus (Thu thập metrics), Grafana (Visualization dashboard), Loki + Promtail (Thu thập và lưu trữ logs)."
      }
    ]
  },
  {
    "id": "muc-7-application-layer",
    "number": 7,
    "title": "APPLICATION LAYER",
    "subsections": [
      {
        "id": "muc-7-1-backend-microservices",
        "heading": "Backend (microservices)",
        "blocks": [
          {
            "type": "paragraph",
            "text": "Phát triển dựa trên Spring framework (sử dụng Spring boot), giao tiếp qua REST, gRPC + Message queue (ActiveMQ), chức năng quản lý báo cáo, phân quyền theo role,…"
          }
        ]
      },
      {
        "id": "muc-7-2-frontend",
        "heading": "Frontend",
        "blocks": [
          {
            "type": "paragraph",
            "text": "Phát triển dựa trên framework next.js, chức năng: Giao diện người dùng, tích hợp với Keycloak."
          }
        ]
      }
    ],
    "intro": []
  },
  {
    "id": "muc-8-bao-mat-he-thong",
    "number": 8,
    "title": "Bảo mật hệ thống",
    "subsections": [],
    "intro": [
      {
        "type": "paragraph",
        "text": "Keycloak (OIDC), xác thực token: Istio (JWT RS512), phân quyền: role-based access control, https: cert-manage."
      }
    ]
  },
  {
    "id": "muc-9-flows-diagram",
    "number": 9,
    "title": "FLOWS DIAGRAM",
    "subsections": [
      {
        "id": "muc-9-1-system-overview-diagram",
        "heading": "System overview diagram",
        "blocks": [
          {
            "type": "image",
            "src": "/images/tailieu-kien-truc/image1.png",
            "alt": "System overview diagram, hình image1.png"
          }
        ]
      },
      {
        "id": "muc-9-2-authentication-flow-oidc-login-voi-keycloak",
        "heading": "Authentication Flow, OIDC Login với Keycloak",
        "blocks": [
          {
            "type": "image",
            "src": "/images/tailieu-kien-truc/image2.png",
            "alt": "Authentication Flow, OIDC Login với Keycloak, hình image2.png"
          },
          {
            "type": "image",
            "src": "/images/tailieu-kien-truc/image3.png",
            "alt": "Authentication Flow, OIDC Login với Keycloak, hình image3.png"
          },
          {
            "type": "list",
            "items": [
              "Luồng xác thực người dùng được xây dựng dựa trên chuẩn OpenID Connect (OIDC), trong đó Keycloak đóng vai trò là Identity Provider (IdP), chịu trách nhiệm xác thực người dùng và cấp token truy cập cho hệ thống.",
              "Client khởi tạo quá trình đăng nhập: Người dùng truy cập ứng dụng frontend (next.js). Khi cần xác thực, Client (browser) thực hiện redirect đến Keycloak theo chuẩn OIDC authorization code flow, request này được gọi là OIDC Login request.",
              "Keycloak, Identity Provider (IdP): Keycloak được triển khai bên trong Kubernetes cluster, đóng vai trò quản lý danh tính người dùng (users, roles, groups), xác thực (authentication), cấp phát token (authorization).",
              "Xác thực người dùng: Keycloak thực hiện validate thông tin người dùng, áp dụng các chính sách bảo mật (password policy, MFA nếu có).",
              "Cấp phát Token (OIDC Standard): Sau khi xác thực thành công, Keycloak trả về cho Client access token (JWT, RS512) dùng để gọi API backend, refresh token  dùng để làm mới access token khi hết hạn.",
              "Client nhận token và sử dụng: Client lưu trữ token (thường ở memory hoặc secure storage). Từ thời điểm này, mọi request API đến backend sẽ kèm theo: Authorization: Bearer <Access Token>"
            ]
          }
        ]
      },
      {
        "id": "muc-9-3-api-request-flow",
        "heading": "API Request Flow",
        "blocks": [
          {
            "type": "image",
            "src": "/images/tailieu-kien-truc/image4.png",
            "alt": "API Request Flow, hình image4.png"
          },
          {
            "type": "list",
            "items": [
              "Luồng xử lý request từ phía client vào hệ thống backend được thiết kế theo mô hình Zero Trust Security, trong đó mọi request đều phải được xác thực (authentication) và phân quyền (authorization) ngay tại lớp gateway trước khi truy cập vào các service nội bộ.",
              "Client gửi request kèm Access Token: Người dùng Public Clien thực hiện đăng nhập thông qua hệ thống IAM (Keycloak), nhận được access token (JWT, ký bằng RS512) và refresh token. Khi gọi API, client gửi HTTP request kèm theo header.",
              "Nginx - Entry Point & TLS Termination: Request đầu tiên đi vào hệ thống thông qua Nginx Ingress Controller (entry point của Cluster Kubernetes). Tại đây thực hiện TLS termination (giải mã HTTPS → HTTP nội bộ), định tuyến request đến Istio Ingress Gateway phía sau. Nginx đóng vai trò Gateway layer bên ngoài và bảo vệ lớp đầu (edge layer)."
            ]
          },
          {
            "type": "image",
            "src": "/images/tailieu-kien-truc/image5.png",
            "alt": "API Request Flow, hình image5.png"
          },
          {
            "type": "list",
            "items": [
              "Istio Ingress Gateway, Security Enforcement Point: Sau khi đi qua Nginx, request được chuyển đến Istio Ingress Gateway, tại đây  Istio verify chữ ký JWT (RS512, public key từ Keycloak), kiểm tra signature, exp, Issuer (iss). Nếu JWT không hợp lệ, request sẽ bị reject ngay tại gateway (HTTP 401 Unauthorized).",
              "Authorization (RBAC): Sau khi xác thực thành công, Istio áp dụng AuthorizationPolicy (RBAC) để kiểm tra roles/claims trong JWT, so sánh với policy đã cấu hình (theo path, method, service), nếu không đủ quyền thì request bị từ chối (HTTP 403 Forbidden).",
              "Routing: Nếu request hợp lệ và được phân quyền, Istio thực hiện route request đến backend service tương ứng.",
              "Backend Service xử lý nghiệp vụ: Backend service (stateless, scale bằng HPA) nhận request, không cần xử lý lại authentication/authorization (đã được enforce tại gateway). Service thực hiện xử lý business logic  và truy vấn dữ liệu từ hệ thống database (Oracle RAC, đảm bảo strong consistency)."
            ]
          },
          {
            "type": "image",
            "src": "/images/tailieu-kien-truc/image6.png",
            "alt": "API Request Flow, hình image6.png"
          }
        ]
      },
      {
        "id": "muc-9-4-response-tra-ve-client",
        "heading": "Response trả về Client",
        "blocks": [
          {
            "type": "list",
            "items": [
              "Kết quả được trả ngược lại theo luồng: Backend → Istio → NGINX → Client. Response được mã hóa lại qua HTTPS tại NGINX trước khi gửi ra ngoài."
            ]
          },
          {
            "type": "image",
            "src": "/images/tailieu-kien-truc/image7.png",
            "alt": "Response trả về Client, hình image7.png"
          }
        ]
      },
      {
        "id": "muc-9-5-ci-cd-pipeline-containerized-kubernetes-native",
        "heading": "CI/CD Pipeline (Containerized & Kubernetes-native)",
        "blocks": [
          {
            "type": "image",
            "src": "/images/tailieu-kien-truc/image8.png",
            "alt": "CI/CD Pipeline (Containerized & Kubernetes-native), hình image8.png"
          },
          {
            "type": "list",
            "items": [
              "Quy trình CI/CD được thiết kế theo mô hình cloud-native, containerized pipeline, toàn bộ quá trình build và deploy được thực thi bên trong Kubernetes, đảm bảo tính tự động hóa, mở rộng và cô lập môi trường build.",
              "Trigger, Phát hiện thay đổi source code: Lập trình viên thực hiện push code lên GitHub, Jenkins Controller (chạy trong Kubernetes) sử dụng cơ chế Polling (multibranch pipeline, scan repository định kỳ). Khi phát hiện thay đổi, Jenkins tự động trigger pipeline tương ứng với từng service."
            ]
          },
          {
            "type": "heading",
            "text": "Orchestration, Jenkins Controller & Agent"
          },
          {
            "type": "list",
            "items": [
              "Jenkins Controller điều phối pipeline, phân công công việc cho Jenkins Agent, nhận và tổng hợp kết quả từ các stage.",
              "Jenkins Agent được tạo động dưới dạng Kubernetes Pod, mỗi pipeline chạy trong một pod riêng biệt, gồm nhiều container chuyên biệt: jnlp (kết nối với controller), maven (build), kaniko (build image), kubectl/helm (deploy).",
              "Build & Test, Xử lý mã nguồn: Trong Jenkins Agent, pipeline thực hiện các bước: Agent clone code từ GitHub; Build & Test (Maven) thực hiện compile code, unit test. Trong quá trình này, Agent pull dependencies từ Sonatype Nexus Repository giúp tăng tốc build, kiểm soát version thư viện nội bộ.",
              "Build Container Image (Kaniko): Sử dụng Kaniko để build Docker image, không cần Docker daemon (phù hợp môi trường Kubernetes), image được build trực tiếp từ source code + Dockerfile.",
              "Push Image, Container Registry: Sau khi build, Jenkins Agent push image lên Amazon Elastic Container Registry (ECR), image được gắn tag theo commit SHA (immutable), đảm bảo raceability, rollback dễ dàng.",
              "Deploy, Kubernetes: Jenkins Agent thực hiện deploy bằng kubectl apply hoặc helm upgrade. Kubernetes sẽ pull image từ ECR, cập nhật Deployment, thực hiện rolling update.",
              "Storage, Shared Workspace (Ceph): Jenkins Agent sử dụng Persistent Volume (PV) từ Ceph để lưu workspace, chia sẻ dữ liệu giữa các container trong cùng pod (maven, kaniko, kubectl…). Đảm bảo data consistency trong pipeline, không phụ thuộc local storage của container."
            ]
          }
        ]
      }
    ],
    "intro": []
  },
  {
    "id": "muc-10-distributed-transaction-management",
    "number": 10,
    "title": "DISTRIBUTED TRANSACTION MANAGEMENT",
    "subsections": [
      {
        "id": "muc-10-1-muc-tieu-bai-toan",
        "heading": "Mục tiêu & bài toán",
        "blocks": [
          {
            "type": "list",
            "items": [
              "Hệ thống hiện tại đang sử dụng hai service Keycloak (IAM, authentication/authorization) và Report (business domain, thông tin nội bộ). Đây là hai service độc lập, có CSDL riêng, do đó để đồng bộ dữ liệu (về User) giữa hai service này, tôi cần một giải pháp xử lý giao dịch phân tán cho hệ thống hiện tại, và Saga pattern (Orchestration-based) là một lựa chọn thích hợp trong trường hợp này.",
              "Tôi chọn Saga pattern (Orchestration-based) thay vì Choreography vì Orchestration thiết kế cho phép Saga là trung tâm điều phối và kiểm soát hoàn toàn flow của transaction, khác với Orchestration thì Choreography thiết kế cho phép các Service publish và subcribe event lẫn nhau, việc này dễ gây phân tán fow, khó kiểm soát và debug khi hệ thống phức tạp."
            ]
          }
        ]
      },
      {
        "id": "muc-10-2-tong-quan-kien-truc",
        "heading": "Tổng quan kiến trúc",
        "blocks": [
          {
            "type": "heading",
            "text": "Thành phần chính"
          }
        ]
      },
      {
        "id": "muc-10-2-1-saga-service-orchestrator",
        "heading": "Saga Service (Orchestrator)",
        "blocks": [
          {
            "type": "paragraph",
            "text": "Điều phối toàn bộ flow, lưu trạng thái Saga, xử lý timeout,  retry, compensation."
          }
        ],
        "depth": 1
      },
      {
        "id": "muc-10-2-2-worker-services",
        "heading": "Worker Services",
        "blocks": [
          {
            "type": "list",
            "items": [
              "KeycloakProxy: Create User, delete User (compensation) trên Keycloak",
              "Report: Quản lý user trong hệ thống nghiệp vụ; thực hiện create User, delete User."
            ]
          }
        ],
        "depth": 1
      },
      {
        "id": "muc-10-2-3-message-broker",
        "heading": "Message Broker",
        "blocks": [
          {
            "type": "paragraph",
            "text": "Apache ActiveMQ, là thành phần giao tiếp async giữa Saga ↔ Worker"
          }
        ],
        "depth": 1
      },
      {
        "id": "muc-10-2-4-database",
        "heading": "Database",
        "blocks": [
          {
            "type": "paragraph",
            "text": "Saga DB (state machine), Worker DB (business + outbox)."
          }
        ],
        "depth": 1
      },
      {
        "id": "muc-10-3-luong-xu-ly-chinh-create-user",
        "heading": "Luồng xử lý chính (create User)",
        "blocks": [
          {
            "type": "heading",
            "text": "Success Flow"
          },
          {
            "type": "paragraph",
            "text": "1. Client → SagaService (create User)2. Saga → CreateKeycloakUserCommand → ActiveMQ3. KeycloakProxy → tạo user → emit success event4. Saga → CreateUserCommand → ActiveMQ5. UserService → tạo user DB → emit success event6. Saga → SUCCESS"
          },
          {
            "type": "heading",
            "text": "Failure + Compensation"
          },
          {
            "type": "paragraph",
            "text": "1. Step 1 thành công (Keycloak)2. Step 2 thất bại (UserService)→ Saga trigger compensation:3. Saga → DeleteKeycloakUserCommand4. KeycloakProxy → xóa user5. Saga → COMPENSATED"
          }
        ]
      },
      {
        "id": "muc-10-4-saga-state-machine",
        "heading": "Saga State Machine",
        "blocks": [
          {
            "type": "list",
            "items": [
              "Trạng thái chính: STARTED, RUNNING, SUCCESS, FAILED, COMPENSATING, COMPENSATED.",
              "Đặc điểm: Stateful, persisted in database, resume được sau restart."
            ]
          }
        ]
      },
      {
        "id": "muc-10-5-dam-bao-tinh-nhat-quan-consistency",
        "heading": "Đảm bảo tính nhất quán (Consistency)",
        "blocks": [
          {
            "type": "list",
            "items": [
              "Outbox Pattern (Worker): Worker không publish event trực tiếp, mà sẽ đặt “business data” và “outbox event” trong một transaction và commit đến database. Outbox Processor sẽ publish event → ActiveMQ. Thiết kế này đảm bảo không mất event nếu business data được lưu database."
            ]
          }
        ]
      },
      {
        "id": "muc-10-6-timeout-handling",
        "heading": "Timeout Handling",
        "blocks": [
          {
            "type": "list",
            "items": [
              "Saga không chờ event để detect timeout, mà Scheduler timeout sẽ chủ động scan database theo interval, tìm transaction có step quá timeout, mark FAILED và trigger compensation. Ngoài ra, Saga xử lý event đến muộn bằng cách Ignore."
            ]
          }
        ]
      },
      {
        "id": "muc-10-7-retry-idempotency",
        "heading": "Retry & Idempotency",
        "blocks": [
          {
            "type": "list",
            "items": [
              "Retry step nếu transient error, việc này giúp tăng xác suất hoàn thành transaction khi xảy ra lỗi thoáng qua do độ trễ mạng hoặc lý do khác. Việc retry có thể dùng các forward step và conpensation, tuy nhiên việc áp dụng cho hai trường hợp này sẽ khác nhau ở mức độ, retry ở forward giúp tăng xác xuất thành công transaction nhưng phải đảm bảo độ trễ về phía Client nên mức độ retry chỉ đặt ở mức thấp, với conpensation thì retrry để đạt được sự nhất quán cuối cùng nên retry sẽ nặng hơn.",
              "Worker phải đảm bảo xử lý trùng lặp, không tạo dữ liệu trùng."
            ]
          }
        ]
      }
    ],
    "intro": []
  },
  {
    "id": "muc-11-kiem-tra-nhanh-mot-so-chuc-nang-he-thong",
    "number": 11,
    "title": "Kiểm tra nhanh một số chức năng hệ thống",
    "subsections": [
      {
        "id": "muc-11-1-kiem-tra-authentication-authorization",
        "heading": "Kiểm tra authentication, authorization",
        "blocks": [
          {
            "type": "paragraph",
            "text": "Để kiểm tra nhanh các chức năng xác thực và phân quyền, vui lòng sử dụng những tài khoản sau đây:"
          },
          {
            "type": "list",
            "items": [
              "Dùng cho be-admin role:",
              "username: admin1",
              "password: Admin1#111",
              "Dùng cho be-user role",
              "username: user1",
              "password: User1#111"
            ]
          }
        ]
      },
      {
        "id": "muc-11-1-1-authentication",
        "heading": "Authentication",
        "blocks": [
          {
            "type": "list",
            "items": [
              "Client login sau đó nhận authorization code và đổi lấy access token và refresh token. Access token được dùng để gọi API, còn refresh token dùng để gia hạn khi token hết hạn mà không cần đăng nhập lại."
            ]
          },
          {
            "type": "code",
            "text": "API (POST): https://backend.txuyen.com/auth/authenticate"
          },
          {
            "type": "code",
            "text": "request json: {\n\"username\":\"admin1\",\n\"password\": \"Admin1#111\"\n}"
          },
          {
            "type": "code",
            "text": "Response json: {\n\"access_token\": \"eyJhbGciOiJSUzUxMiIsInR5cCIgOiAiSldUIiwia2lkIiA6ICJsMllDejdLcUtCZVNDNUxEWV9XMG0ySkhsMmVTM2xPZ3ZiaF9BSTRrd2EwIn0.eyJleHAiOjE3NzQ3NTcxMTUsImlhdCI6MTc3NDc1NTMxNSwianRpIjoiZTM2ZWNjOWItNmJkNS00MjdmLWFmYTgtNTBkZjZiMmViZjVjIiwiaXNzIjoiaHR0cHM6Ly9rZXljbG9hay50eHV5ZW4uY29tL3JlYWxtcy9tYXN0ZXIiLCJhdWQiOiJhY2NvdW50Iiwic3ViIjoiYWRtaW4xIiwidHlwIjoiQmVhcmVyIiwiYXpwIjoidHh1eWVuLmNvbSIsInNlc3Npb25fc3RhdGUiOiJlMDU3YWE3ZS1jNmE2LTQyMzMtYWJmNS1iM2FkNDM5MTZiYmEiLCJhY3IiOiIxIiwiYWxsb3dlZC1vcmlnaW5zIjpbIi8qIl0sInJlYWxtX2FjY2VzcyI6eyJyb2xlcyI6WyJkZWZhdWx0LXJvbGVzLW1hc3RlciIsIm9mZmxpbmVfYWNjZXNzIiwidW1hX2F1dGhvcml6YXRpb24iLCJiZS1hZG1pbiJdfSwicmVzb3VyY2VfYWNjZXNzIjp7ImFjY291bnQiOnsicm9sZXMiOlsibWFuYWdlLWFjY291bnQiLCJtYW5hZ2UtYWNjb3VudC1saW5rcyIsInZpZXctcHJvZmlsZSJdfX0sInNjb3BlIjoiZW1haWwgcHJvZmlsZSIsInNpZCI6ImUwNTdhYTdlLWM2YTYtNDIzMy1hYmY1LWIzYWQ0MzkxNmJiYSIsImVtYWlsX3ZlcmlmaWVkIjpmYWxzZSwibmFtZSI6Ik5ndXllbiBWYW4gQWRtaW4xIiwicHJlZmVycmVkX3VzZXJuYW1lIjoiYWRtaW4xIiwiZ2l2ZW5fbmFtZSI6Ik5ndXllbiBWYW4iLCJmYW1pbHlfbmFtZSI6IkFkbWluMSIsImVtYWlsIjoiYWRtaW4xQGdtYWlsLmNvbSJ9.GaRNsr6T-Vz1M6YGuLjQPnKtkX9AvXsG7uCAML6JIj5r0rT30ImFbGttondFsQLDKcuc_qyGdQ5FkYVWVJBmL2JhnHVEv0CzxPZe25LxWKshNEeRih3ZL5rrSV3zEeQ2oOwajhJpeLaJvBullT_588IhTQLtjbIc8L-PJov_VMFtM5Wy6I_T07k9RkYyFVkgKf5ishnFQBeWV4fmd1seqflFiWXtp6sKd2TY2qlAt1tZQ31ZJeGN2bXTP8v8q0nUdpvo5yLqLFdlHKg4X0SCo-Ks0lIpyFyRDAkK68RfdIN7pDTD-e5D4OGZaz52EiZDnMkKSrmoT395tnin_kAY6iPE7ZGsI25LHP8qp95PeENpVoNj1PHYN5xjIcV0tD2Q4X1KvBaAWtF7n-IBWV6TdRFBn2O1KNncBbF5MZ6w7KIJe3K62AxedAAIxkZHIdo-ZrWmAb3ifn5fI7dctZ-E2qIlWQ2qjJ14mK5LGQgpXT_e1hNF8csU1BAPRYXz_C0Zt22pCCYNF0UGS2ZV4ySGiFvjvcbzL1UhHwb_QheN7E-7CzetNdTY8X7Frf02hGGd4Zja9NP4UaYObQ2o8D4RORPUn1KZKY2yJNtB5KZj7YyhlDNt6yTZtALr5JIOAugE90tR3NmxgS1yYpDjV43ZVUnV_sgwbMIo-wDYwyICP3I\",\n\"expires_in\": 1800,\n\"refresh_expires_in\": 7200,\n\"refresh_token\": \"eyJhbGciOiJIUzUxMiIsInR5cCIgOiAiSldUIiwia2lkIiA6ICI5NzBlZWU5YS04ODc1LTQwNGItOGM1Ni04MTA4MTU4MTg4Y2EifQ.eyJleHAiOjE3NzQ3NjI1MTUsImlhdCI6MTc3NDc1NTMxNSwianRpIjoiMTZkMjE2ZjItZjA1ZS00NDZlLWE5MDAtZmM4NjhkM2Q4NGVhIiwiaXNzIjoiaHR0cHM6Ly9rZXljbG9hay50eHV5ZW4uY29tL3JlYWxtcy9tYXN0ZXIiLCJhdWQiOiJodHRwczovL2tleWNsb2FrLnR4dXllbi5jb20vcmVhbG1zL21hc3RlciIsInN1YiI6ImFkbWluMSIsInR5cCI6IlJlZnJlc2giLCJhenAiOiJ0eHV5ZW4uY29tIiwic2Vzc2lvbl9zdGF0ZSI6ImUwNTdhYTdlLWM2YTYtNDIzMy1hYmY1LWIzYWQ0MzkxNmJiYSIsInNjb3BlIjoiZW1haWwgcHJvZmlsZSIsInNpZCI6ImUwNTdhYTdlLWM2YTYtNDIzMy1hYmY1LWIzYWQ0MzkxNmJiYSJ9._Ent_tVM5G68QeICQw1uLHrEw9BU3qBlbpk3ONpRzinFtUcOrA0ih1EBkix5TTQetVJnETt6PjJzafZHMVa9yw\",\n\"token_type\": \"Bearer\",\n\"not-before-policy\": 0,\n\"session_state\": \"e057aa7e-c6a6-4233-abf5-b3ad43916bba\",\n\"scope\": \"email profile\" }\n11.1.2. Refresh token\n- Keycloak sử dụng cơ chế “access token” và “refresh token” để đảm bảo bảo mật. Access token có thời gian sống ngắn và được dùng để gọi API, giúp giảm thiểu rủi ro nếu bị lộ. Refresh token được dùng để xin “access token” mới mà không cần login lại. Keycloak sử dụng cơ chế refresh token rotation, nghĩa là mỗi lần refresh sẽ cấp token mới và invalidate token cũ. Ngoài ra, nếu phát hiện reuse refresh token, Keycloak sẽ revoke toàn bộ session, giúp ngăn chặn replay attack, nhờ đó hệ thống vừa đảm bảo UX tốt, vừa tăng cường bảo mật.\nAPI (POST): https://backend.txuyen.com/auth/refresh-token\nRequest json: {\n\"refresh_token\":\" eyJhbGciOiJIUzUxMiIsInR5cCIgOiAiSldUIiwia2lkIiA6ICI5NzBlZWU5YS04ODc1LTQwNGItOGM1Ni04MTA4MTU4MTg4Y2EifQ.eyJleHAiOjE3NzQ3NjI1MTUsImlhdCI6MTc3NDc1NTMxNSwianRpIjoiMTZkMjE2ZjItZjA1ZS00NDZlLWE5MDAtZmM4NjhkM2Q4NGVhIiwiaXNzIjoiaHR0cHM6Ly9rZXljbG9hay50eHV5ZW4uY29tL3JlYWxtcy9tYXN0ZXIiLCJhdWQiOiJodHRwczovL2tleWNsb2FrLnR4dXllbi5jb20vcmVhbG1zL21hc3RlciIsInN1YiI6ImFkbWluMSIsInR5cCI6IlJlZnJlc2giLCJhenAiOiJ0eHV5ZW4uY29tIiwic2Vzc2lvbl9zdGF0ZSI6ImUwNTdhYTdlLWM2YTYtNDIzMy1hYmY1LWIzYWQ0MzkxNmJiYSIsInNjb3BlIjoiZW1haWwgcHJvZmlsZSIsInNpZCI6ImUwNTdhYTdlLWM2YTYtNDIzMy1hYmY1LWIzYWQ0MzkxNmJiYSJ9._Ent_tVM5G68QeICQw1uLHrEw9BU3qBlbpk3ONpRzinFtUcOrA0ih1EBkix5TTQetVJnETt6PjJzafZHMVa9yw\"\n}"
          },
          {
            "type": "code",
            "text": "Response json: {\n\"access_token\": \"eyJhbGciOiJSUzUxMiIsInR5cCIgOiAiSldUIiwia2lkIiA6ICJsMllDejdLcUtCZVNDNUxEWV9XMG0ySkhsMmVTM2xPZ3ZiaF9BSTRrd2EwIn0.eyJleHAiOjE3NzQ3NTcyNjAsImlhdCI6MTc3NDc1NTQ2MCwianRpIjoiOTBmZDdkODktZGQxMy00Mjg4LWIyNWYtMmNiYzJjYjAyMTMzIiwiaXNzIjoiaHR0cHM6Ly9rZXljbG9hay50eHV5ZW4uY29tL3JlYWxtcy9tYXN0ZXIiLCJhdWQiOiJhY2NvdW50Iiwic3ViIjoiYWRtaW4xIiwidHlwIjoiQmVhcmVyIiwiYXpwIjoidHh1eWVuLmNvbSIsInNlc3Npb25fc3RhdGUiOiJlMDU3YWE3ZS1jNmE2LTQyMzMtYWJmNS1iM2FkNDM5MTZiYmEiLCJhY3IiOiIxIiwiYWxsb3dlZC1vcmlnaW5zIjpbIi8qIl0sInJlYWxtX2FjY2VzcyI6eyJyb2xlcyI6WyJkZWZhdWx0LXJvbGVzLW1hc3RlciIsIm9mZmxpbmVfYWNjZXNzIiwidW1hX2F1dGhvcml6YXRpb24iLCJiZS1hZG1pbiJdfSwicmVzb3VyY2VfYWNjZXNzIjp7ImFjY291bnQiOnsicm9sZXMiOlsibWFuYWdlLWFjY291bnQiLCJtYW5hZ2UtYWNjb3VudC1saW5rcyIsInZpZXctcHJvZmlsZSJdfX0sInNjb3BlIjoiZW1haWwgcHJvZmlsZSIsInNpZCI6ImUwNTdhYTdlLWM2YTYtNDIzMy1hYmY1LWIzYWQ0MzkxNmJiYSIsImVtYWlsX3ZlcmlmaWVkIjpmYWxzZSwibmFtZSI6Ik5ndXllbiBWYW4gQWRtaW4xIiwicHJlZmVycmVkX3VzZXJuYW1lIjoiYWRtaW4xIiwiZ2l2ZW5fbmFtZSI6Ik5ndXllbiBWYW4iLCJmYW1pbHlfbmFtZSI6IkFkbWluMSIsImVtYWlsIjoiYWRtaW4xQGdtYWlsLmNvbSJ9.HKzxXcFAXswyt6pjPPigH1TuuifokMmX8UYJS297Er7Drzajee9vSnW1HBI6mCNZHSxdzAJZLQEkE-5gd3KQiWQp3vrvrW4MZxKcHARJ4NzhKtp-5unW0FfFOeaAIZ66V3GjSP_ZCcebTeiyPEqYaLS2Qbn1cFr3JvlypVs-ZchaToSORx3wHpXHIVzgKFr92jwHLL1pCsFbunEWtUG7igif07daEABGvwX0YxRhJogp2JnnMFbb2GNIrNGfjqa4wxc20an1oaq5Eq6yuJ7npFgEXaTXI2zAu25KxNAtComok_PNjCNxkTF7mpUypyHCpwL79rRxrM89CC3KC3Xn7vQNKnZXJKoz4DBwjl9wGyl4iaV0lK4mIMh-Hn6GUvzPu6f0-0GhgnUDth1ksJmn2fzEgwBQIC-wulJWb37Nu50m2ze-BXbkC8iMpXEQT79GqJCXKejUt_Y_qtCd76OTuaLuwxU55t5z9wcn2v3-pd17O6dPEI9qhSsJnP7wcmaxYGJzwkPIdYHLv0MRPweAkO-V9hfWmkpM8ZcM3llyFqvpz_Lfgr1L1AkTA_u97DuYThvODNIvTtYS4SQCl2ASFCaSL667vV-J2D2J2BcuoUOcQI3fsEEEkCYB6JBgh0dwVgMFYj6PjklIyI2Set-DUSB-7I1b4joUsec4-W1xGiU\",\n\"expires_in\": 1800,\n\"refresh_expires_in\": 7200,\n\"refresh_token\": \"eyJhbGciOiJIUzUxMiIsInR5cCIgOiAiSldUIiwia2lkIiA6ICI5NzBlZWU5YS04ODc1LTQwNGItOGM1Ni04MTA4MTU4MTg4Y2EifQ.eyJleHAiOjE3NzQ3NjI2NjAsImlhdCI6MTc3NDc1NTQ2MCwianRpIjoiYjRhYWMzZGYtODFmZi00NGYwLThkZWEtODk3NDcwZTkxZmU5IiwiaXNzIjoiaHR0cHM6Ly9rZXljbG9hay50eHV5ZW4uY29tL3JlYWxtcy9tYXN0ZXIiLCJhdWQiOiJodHRwczovL2tleWNsb2FrLnR4dXllbi5jb20vcmVhbG1zL21hc3RlciIsInN1YiI6ImFkbWluMSIsInR5cCI6IlJlZnJlc2giLCJhenAiOiJ0eHV5ZW4uY29tIiwic2Vzc2lvbl9zdGF0ZSI6ImUwNTdhYTdlLWM2YTYtNDIzMy1hYmY1LWIzYWQ0MzkxNmJiYSIsInNjb3BlIjoiZW1haWwgcHJvZmlsZSIsInNpZCI6ImUwNTdhYTdlLWM2YTYtNDIzMy1hYmY1LWIzYWQ0MzkxNmJiYSJ9.gXfSJyb2UCqA7GuqvrhMmtoKDobCzriC5riCg-WlH-SMNu6Q46nMco4SWyyW6ctxd9loZNtvkUQ82q9uTET9kw\",\n\"token_type\": \"Bearer\",\n\"not-before-policy\": 0,\n\"session_state\": \"e057aa7e-c6a6-4233-abf5-b3ad43916bba\",\n\"scope\": \"email profile\"\n}"
          }
        ],
        "depth": 1
      },
      {
        "id": "muc-11-1-3-authorization",
        "heading": "Authorization",
        "blocks": [
          {
            "type": "paragraph",
            "text": "Trường hợp dưới đây Istio (AuthozatonPolicy) cấu hình chỉ cho phép role be-admin được đi qua path /report/admin/*, cho phép cả roles be-admin và be-user đi qua path /report/user/*."
          },
          {
            "type": "list",
            "items": [
              "Kiểm tra phân quyền với role “be-admin”: https://backend.txuyen.com/report/admin/test"
            ]
          },
          {
            "type": "image",
            "src": "/images/tailieu-kien-truc/image9.png",
            "alt": "Truy cập path  /report/admin/* với token chứa role “be-admin”",
            "caption": "Hình: Truy cập path  /report/admin/* với token chứa role “be-admin”"
          },
          {
            "type": "image",
            "src": "/images/tailieu-kien-truc/image10.png",
            "alt": "Truy cập path /report/admin/*  với role không được phân quyền",
            "caption": "Hình: Truy cập path /report/admin/*  với role không được phân quyền"
          },
          {
            "type": "image",
            "src": "/images/tailieu-kien-truc/image11.png",
            "alt": "Truy cập với token hết hạn",
            "caption": "Hình: Truy cập với token hết hạn"
          },
          {
            "type": "list",
            "items": [
              "Kiểm tra path /report/user/*  https://backend.txuyen.com/report/user/test"
            ]
          },
          {
            "type": "image",
            "src": "/images/tailieu-kien-truc/image12.png",
            "alt": "Truy cập path /report/user/* với role “be-user” hoặc “be-admin” được phép,",
            "caption": "Hình: Truy cập path /report/user/* với role “be-user” hoặc “be-admin” được phép,"
          }
        ],
        "depth": 1
      },
      {
        "id": "muc-11-2-tao-user-thong-qua-saga",
        "heading": "Tạo User thông qua Saga",
        "blocks": [
          {
            "type": "paragraph",
            "text": "https://backend.txuyen.com/saga/users"
          },
          {
            "type": "list",
            "items": [
              "User được tạo cả ở hai phía service quản lý IAM (Keycloak) và Report (ứng dụng nghiệp vụ), thông tin về roles được tạo ở Keycloak service, thông tin về phòng ban (departmentId) đợc tạo ở Report service.",
              "Trong nội dung giới hạn này chỉ giới thiệu qua việc tạo User và kết quả, sơ lượt qua history thực hiện các step mà không kiểm tra tất cả các tình huống cụ thể xảy ra trong quá trình thực hiện của Saga."
            ]
          },
          {
            "type": "paragraph",
            "text": "Chú ý: Tạo user cần sử dụng access token với role be-admin và request json cấu trúc như bên dưới:"
          },
          {
            "type": "paragraph",
            "text": "{"
          },
          {
            "type": "paragraph",
            "text": "\"username\": \"user1\","
          },
          {
            "type": "paragraph",
            "text": "\"email\":\"user1@gmail.com\","
          },
          {
            "type": "paragraph",
            "text": "\"lastName\":\"User1\","
          },
          {
            "type": "paragraph",
            "text": "\"firstName\": \"ABC\","
          },
          {
            "type": "paragraph",
            "text": "\"departmentId\": 3,"
          },
          {
            "type": "paragraph",
            "text": "\"roles\":["
          },
          {
            "type": "paragraph",
            "text": "\"be-admin\""
          },
          {
            "type": "paragraph",
            "text": "]"
          },
          {
            "type": "paragraph",
            "text": "}"
          },
          {
            "type": "code",
            "text": "Response json: {\n\"sagaId\": 61,\n\"status\": \"PROCESSING\"\n}"
          },
          {
            "type": "image",
            "src": "/images/tailieu-kien-truc/image13.png",
            "alt": "Lịch sử hoạt động của Saga trên Dashboard (lưu ý để vào trang chức năng cần đăng nhập với quyền tương ứng như khi sử dụng api, trong trường hợp này là người dùng có role be-admin",
            "caption": "Hình: Lịch sử hoạt động của Saga trên Dashboard (lưu ý để vào trang chức năng cần đăng nhập với quyền tương ứng như khi sử dụng api, trong trường hợp này là người dùng có role be-admin"
          },
          {
            "type": "list",
            "items": [
              "Để xem trạng thái thực hiện của Saga tạo User sử dụng API: https://backend.txuyen.com/saga/61"
            ]
          },
          {
            "type": "image",
            "src": "/images/tailieu-kien-truc/image14.png",
            "alt": "Kết quả thực hiện một Saga transaction (sagaId = 61)",
            "caption": "Hình: Kết quả thực hiện một Saga transaction (sagaId = 61)"
          }
        ]
      },
      {
        "id": "muc-11-3-trien-khai-va-tich-hop-lien-tuc-voi-jenkins",
        "heading": "Triển khai và tích hợp liên tục với Jenkins",
        "blocks": [
          {
            "type": "list",
            "items": [
              "Jenkins được xây dựng thực hiện quy trình tích hợp và triển khai liên tục ứng dụng vào hệ thống các microservice một cách tự động.",
              "Jenkins polling các repo đã được cấu hình cho các microservice, lập trình viên chỉ việc push code lên repo, pipeline sẽ được kích hoạt và thực hiện quá trình tích hợp triển khai như đã giới thiệu trên, bao gồm clone code từ repo, build code với maven, test, build iamge với kaniko, push image lên ECR, và deploy đến k8s với kubectl/helm.",
              "Push code đến repo https://github.com/vovantung/uyen.git để thực hiện triển khai ứng dụng vào hệ thống, có thể theo dõi quá trình jenkins triển khai tại https://jenkins.txuyen.com/job/pl_uyen/job/main/"
            ]
          },
          {
            "type": "image",
            "src": "/images/tailieu-kien-truc/image15.png",
            "alt": "Triển khai và tích hợp liên tục với Jenkins, hình image15.png"
          },
          {
            "type": "heading",
            "text": "Một số công cụ triển khai trong hệ thống"
          },
          {
            "type": "paragraph",
            "text": "Dùng thông tin đăng nhập để truy cập các hệ thống (Rancher, Jenkins):"
          },
          {
            "type": "list",
            "items": [
              "username: admin1",
              "password: Admin1#111111"
            ]
          },
          {
            "type": "paragraph",
            "text": "Rancher quản lý Cụm kubernetes https://rancher.txuyen.com/dashboard/c/local/explorer/pod"
          },
          {
            "type": "image",
            "src": "/images/tailieu-kien-truc/image16.png",
            "alt": "Triển khai và tích hợp liên tục với Jenkins, hình image16.png"
          },
          {
            "type": "paragraph",
            "text": "Nexus https://nexus.txuyen.com/#browse/browse:maven-releases"
          },
          {
            "type": "image",
            "src": "/images/tailieu-kien-truc/image17.png",
            "alt": "Triển khai và tích hợp liên tục với Jenkins, hình image17.png"
          }
        ]
      },
      {
        "id": "muc-11-4-ung-dung-quan-ly-bao-cao",
        "heading": "Ứng dụng “Quản lý báo cáo”",
        "blocks": [
          {
            "type": "list",
            "items": [
              "Phạm vi tài liệu này chỉ giới thiệu qua một số chức năng của ứng dụng mà không đi sau chi tiết kỹ thuật. Ứng dụng bao gồm backend (Springboot), sử dụng database trên Oracle RAC như đã giới thiệu phần trên, frontend sử dụng framework next.js.",
              "Ứng bao gồm trangc hức năng đăng nhập hệ thống, phân quyền truy cập trang chức năng theo role (tương ứng với backend). Hệ thống áp dụng sử dụng hai loại token (access token và refresh token) để phiên đăng nhập được kéo dài nhưng vẫn đảm bảo an toàn hơn."
            ]
          },
          {
            "type": "paragraph",
            "text": "Để kiểm đăng nhập hệ thống và sử dụng các trang chức năng, vui lòng sử dụng các tài khoản sau đây (cùng loại tài khoản hệ thống backend)"
          },
          {
            "type": "list",
            "items": [
              "Dùng cho be-admin role:",
              "username: admin1",
              "password: Admin1#111"
            ]
          },
          {
            "type": "paragraph",
            "text": "Dùng cho be-user role"
          },
          {
            "type": "list",
            "items": [
              "username: user1",
              "password: User1#111",
              "Người dùng cần đăng nhập vào hệ thống để sử dụng được trang chức năng thuộc phân quyền cho mình dựa trên roles. Nếu người dùng vào một trang chức năng không được cấp quyền, hệ thống sẽ tự động forward người dùng đến trang Login."
            ]
          },
          {
            "type": "image",
            "src": "/images/tailieu-kien-truc/image18.png",
            "alt": "Người dùng được forward đến trang Login khi không đủ quyền sử dụng trang chức năng",
            "caption": "Hình: Người dùng được forward đến trang Login khi không đủ quyền sử dụng trang chức năng"
          },
          {
            "type": "list",
            "items": [
              "Ứng dụng bao gồm một số trang chức năng dành riêng của người dùng có quyền quản trị (role be-admin):",
              "Trang quản trị người dùng https://www.txuyen.com/en/admin/account"
            ]
          },
          {
            "type": "image",
            "src": "/images/tailieu-kien-truc/image19.png",
            "alt": "Trang chức năng quản lý tài khoản",
            "caption": "Hình: Trang chức năng quản lý tài khoản"
          },
          {
            "type": "list",
            "items": [
              "Trang nghiệp vụ quản lý báo cáo https://www.txuyen.com/en/admin/report, chức năng quản lý báo cáo của tất cả đơn vị, tìm kiếm báo cáo, in thống kê báo cáo theo thời gian, đăng tải báo cáo, xem các tài liệu báo cáo (các loại tập tin tài liệu, hình ảnh, âm thanh, video,… lưu trữ trên hệ thống lưu trữ phân tán Ceph cluster, được đảm bảo bảo mật). Trang chức năng này được sử dụng cho người dùng thuộc đơn vị tổng hợp báo cáo."
            ]
          },
          {
            "type": "image",
            "src": "/images/tailieu-kien-truc/image20.png",
            "alt": "Trang chức năng quản lý báo cáo (đăng tải, xem chi tiết báo cáo của các đơn vị)",
            "caption": "Hình: Trang chức năng quản lý báo cáo (đăng tải, xem chi tiết báo cáo của các đơn vị)"
          },
          {
            "type": "image",
            "src": "/images/tailieu-kien-truc/image21.png",
            "alt": "Trang chức năng quản lý báo cáo (in thống kê báo cáo)",
            "caption": "Hình: Trang chức năng quản lý báo cáo (in thống kê báo cáo)"
          },
          {
            "type": "list",
            "items": [
              "Xem tài liệu báo cáo: Khi người dùng truy cập tài liệu, hệ thống backend sẽ sinh pre-signed URL từ Ceph RGW với thời gian hết hạn ngắn để truy xuất file. File được lưu private trong object storage và không public trực tiếp, đảm bảo truy cập an toàn và kiểm soát theo thời gian."
            ]
          },
          {
            "type": "image",
            "src": "/images/tailieu-kien-truc/image22.png",
            "alt": "Tài liệu báo cáo",
            "caption": "Hình: Tài liệu báo cáo"
          },
          {
            "type": "list",
            "items": [
              "Tương tự như trên, ứng dụng có một số trang chức năng dành cho người dùng có role be-user sẽ được áp dụng cho người dùng thuộc các đơn vị nghiệp vụ gửi báo đến đơn vị tổng hợp https://www.txuyen.com/en/user/report.",
              "Trên đây là một số nội dung kiểm tra hệ thống và ứng dụng, trong phạm vi tài liệu này chỉ nêu một số nội dung cơ bản, chưa thể hiện hết chi tiết."
            ]
          },
          {
            "type": "paragraph",
            "text": "Anh/chi vui lòng liên hệ sđt 0326.667.748 nếu cần hỗ trợ trong quá trình kiểm tra…"
          }
        ]
      }
    ],
    "intro": []
  }
]
