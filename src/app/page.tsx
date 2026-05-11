import Link from "next/link";
import "./globals.css";

export default function Home() {
  const services = [
    {
      icon: "💻",
      title: "Frontend Development",
      description:
        "Build responsive and modern websites using React.js and Next.js. Create user-friendly UI/UX and connect APIs.",
    },
    {
      icon: "🗄",
      title: "Backend & Database",
      description:
        "Create RESTful APIs with NestJS and manage MySQL databases.",
    },
    {
      icon: "🌐",
      title: "Full-Stack Solutions",
      description:
        "Develop full-stack web applications with clean frontend/backend integration and deployment on modern platforms.",
    },
  ];

  const projects = [
    {
      title: "TASK Management",
      description:
        "A task management application with authentication, CRUD operations, and task filtering system.",
      projectLink: "https://gestion-tache-wgiy.onrender.com/",
      githubLink: "https://github.com/Aslam-06/TASK-management",
    },

    {
      title: "Social Network",
      description:
        "A mini social network that lets users register, create posts, comment, and like content.",
      projectLink: "https://r-seau-social.onrender.com",
      githubLink: "https://github.com/Aslam-06/social-network",
    },

    {
      title: "Daily Motivation (Flutter App)",
      description:
        "Mobile app with swipe quotes, favorites system, screenshots + demo video.",
      projectLink: "/daily-motivation",
      githubLink: "https://github.com/Aslam-06/daily-motivation",
    },

    {
      title: "API REST Full NestJS",
      description:
        "Backend REST API with authentication, products, orders, users and PDF invoice generation.",
      githubLink: "https://github.com/Aslam-06/APIRestFull-Nestjs",
    },

    {
      title: "Management ERP",
      description:
        "ERP system developed during my internship at ONIP Benin for managing procurement, invoices, and document search.",
      githubLink: "https://github.com/Aslam-06/management-erp",
    },
  ];

  return (
    <div className="container">
      {/* ===== Header ===== */}
      <section className="header">
        <img src="/Aslam.jpg" alt="Aslam" className="profile-pic" />

        <div className="intro">
          <h1>Hi, I’m Aslam 👋</h1>
          <p>
            Full-Stack Developer passionate about building scalable web and
            mobile applications with modern technologies.
          </p>
        </div>
      </section>

      {/* ===== Services ===== */}
      <section className="services">
        <h2 className="section-title">My Services</h2>

        <div className="cards">
          {services.map((s, i) => (
            <div key={i} className="card">
              <div className="icon">{s.icon}</div>
              <h3>{s.title}</h3>
              <p>{s.description}</p>
            </div>
          ))}
        </div>
      </section>

      {/* ===== Tech Stack ===== */}
      <section className="stack">
        <h2 className="section-title">Tech Stack</h2>

        <div className="cards">
          <div className="card">
            <h3>Frontend</h3>
            <p>React.js, Next.js, HTML, CSS</p>
          </div>

          <div className="card">
            <h3>Backend</h3>
            <p>NestJS, Prisma, MySQL</p>
          </div>

          <div className="card">
            <h3>Mobile</h3>
            <p>Flutter, Dart</p>
          </div>

          <div className="card">
            <h3>Tools & Deployment</h3>
            <p>Git, GitHub, Vercel, Render</p>
          </div>
        </div>
      </section>

      {/* ===== Projects ===== */}
      <section className="projects">
        <h2 className="section-title">My Projects</h2>

        <div className="cards">
          {projects.map((p, i) => (
            <div key={i} className="card">
              <h3>{p.title}</h3>
              <p>{p.description}</p>

              <div
                style={{
                  display: "flex",
                  gap: "10px",
                  marginTop: "15px",
                  flexWrap: "wrap",
                }}
              >
                {/* View Project (only if exists) */}
                {"projectLink" in p && p.projectLink && (
                  <a
                    href={p.projectLink}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn"
                  >
                    View Project
                  </a>
                )}

                {/* GitHub always */}
                <a
                  href={p.githubLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn"
                >
                  View GitHub
                </a>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* ===== GitHub ===== */}
      <section className="contact">
        <h3 className="section-title">View My GitHub Projects</h3>

        <div className="social-links">
          <span>Click below to explore my projects</span>
          <br />

          <button className="bg-white">
            <Link
              href="https://github.com/Aslam-06"
              target="_blank"
              rel="noopener noreferrer"
            >
              🐱 GitHub
            </Link>
          </button>
        </div>
      </section>

      {/* ===== Footer ===== */}
      <section className="footer">
        <p>© 2026 Aslam. All rights reserved.</p>
      </section>
    </div>
  );
}