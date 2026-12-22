export const PROFILE = {
  name: "Trương Đình Bảo Chấn",
  role: "Fresher Fullstack Developer",
  location: "TP. Hồ Chí Minh",
  intro:
    "Sinh viên Kỹ thuật phần mềm, mạnh nhất ở Backend và Mobile. Làm cho chạy được trước rồi mới tối ưu, và nói thẳng chỗ nào chưa chắc.",
  links: [
    { label: "GitHub", href: "https://github.com/powchann" },
    { label: "LinkedIn", href: "https://linkedin.com/in/powchann" }
  ]
};

export const PROJECTS = [
  {
    name: "Fullstack E-Commerce",
    meta: "10-12/2025 · Nhóm 2 người",
    desc: "Website bán hàng gồm storefront và admin dashboard. Mình viết REST API cho sản phẩm, giỏ hàng, đơn hàng; xác thực và phân quyền bằng JWT; thiết kế schema PostgreSQL; lưu file trên AWS S3.",
    stack: ["Node.js", "Express", "Next.js", "Tailwind CSS", "PostgreSQL", "AWS S3", "JWT"]
  },
  {
    name: "BoogleClass",
    meta: "09-12/2025 · Nhóm 3 người",
    desc: "Ứng dụng Android e-learning theo hướng offline-first. Mình thiết kế luồng đồng bộ dữ liệu bằng PowerSync, xác thực bằng Supabase Auth, schema PostgreSQL có row-level security và áp dụng MVVM.",
    stack: ["Android", "Kotlin/Java", "Supabase", "PowerSync", "PostgreSQL"]
  },
  {
    name: "CelebTrace",
    meta: "11/2025-01/2026 · Cá nhân",
    desc: "Truy vết người nổi tiếng từ tin tức: thu thập bài báo qua RSS, nhận diện khuôn mặt trong ảnh, tóm tắt tiếng Việt, kèm API server và dashboard tìm kiếm.",
    stack: ["Python", "Apache Spark", "PyTorch", "ViT5", "SQLite", "Parquet", "Docker Compose"]
  },
  {
    name: "Kojifood",
    meta: "05/2024 · Nhóm 2 người",
    desc: "Website đặt món ăn: các trang PHP kết nối MySQL, cộng tác qua Git/GitHub. Còn điểm yếu: nhiều truy vấn chưa dùng prepared statement, mình đang học cách sửa.",
    stack: ["PHP", "MySQL", "JavaScript", "HTML/CSS"]
  },
  {
    name: "Đồ án SOA: đặt vé máy bay",
    meta: "Môn Kiến trúc hướng dịch vụ",
    desc: "Hệ thống microservices đặt vé máy bay, có unit test, giám sát bằng Prometheus/Grafana.",
    stack: ["NestJS", "PostgreSQL", "RabbitMQ", "Redis", "Docker Compose"]
  },
  {
    name: "Dự án khác",
    meta: "2024-2025",
    desc: "Toy-Store (web), Hotel-Management (PHP/MySQL, private), bot đồng bộ help-center (Python, Docker, GitHub Actions) và trang persona AI này trên GitHub Pages.",
    stack: ["PHP", "Python", "Docker", "GitHub Actions"]
  }
];

export const SKILLS = [
  { group: "Ngôn ngữ", items: ["Java", "JavaScript", "PHP", "Kotlin", "SQL", "Python"] },
  { group: "Backend", items: ["Node.js", "Express.js", "RESTful API", "JWT", "MVC", "NestJS (đã học)", "Microservices (đã học)"] },
  { group: "Frontend", items: ["Next.js", "Tailwind CSS", "Bootstrap", "HTML/CSS"] },
  { group: "Cơ sở dữ liệu", items: ["PostgreSQL", "MySQL", "SQL Server", "Supabase"] },
  { group: "Công cụ", items: ["Git/GitHub (cơ bản)", "Docker (cơ bản)"] },
  { group: "Đang học thêm", items: ["Viết unit test", "Agile/Scrum trong môi trường thật"] }
];

export const EDUCATION = {
  school: "Đại học Tôn Đức Thắng (TDTU)",
  major: "Khoa Công nghệ Thông tin · Kỹ thuật phần mềm",
  period: "09/2022 - hoàn thành chương trình, lễ tốt nghiệp dự kiến 03/2027",
  gpa: "GPA 7.88/10 (khoảng 3.15/4.0)",
  courses: [
    "OOP",
    "Cấu trúc dữ liệu và giải thuật",
    "Cơ sở dữ liệu",
    "Phát triển ứng dụng di động",
    "Kiến trúc hướng dịch vụ (SOA)",
    "Nền tảng Machine Learning"
  ],
  english: "Tiếng Anh CEFR B2 (Aptis, British Council, 2024)"
};
