import React from "react";

function Projects() {
  const projects = [
    {
      title: "StyleSphere – Fashion E-Commerce",
      description:
        "Responsive fashion e-commerce platform using HTML, CSS, JS. Implemented cart & product listing, improved UX by 30%.",
      link: "https://pradeepa-1.github.io/fashionWeb/",
      color: "#ff6b6b",
      icon: "🛍️",
    },
    {
      title: "LensCraft – Photography Portfolio",
      description:
        "Interactive photography gallery with booking forms & validation, increasing engagement by 30%.",
      link: "https://pradeepa-1.github.io/PhotographyWeb/",
      color: "#6610f2",
      icon: "📸",
    },
    {
      title: "Welcome! Explore my latest projects and creations.",
      description:
        "Modern React portfolio with smooth scroll, glassmorphic design, animated gradients, floating neon shapes, responsive layout.",
      link: "https://pradeepa-1.github.io/ReactPortfolio/",
      color: "#0d6efd",
      icon: "💻",
    },
  ];

  return (
    <section
      className="projects-section py-5"
      style={{
        minHeight: "100vh",
        background: "linear-gradient(135deg, #1f1c2c, #928dab)",
        color: "white",
        position: "relative",
        overflow: "hidden",
      }}
    >
      <div className="container">
        <h2 className="text-center mb-5 gradient-text" style={{ fontSize: "2.8rem" }}>
          Projects
        </h2>

        <div className="row g-5">
          {projects.map((p, i) => (
            <div key={i} className="col-md-6 col-lg-4">
              <div
                className="project-card p-4 h-100"
                style={{
                  borderRadius: "20px",
                  background: "rgba(255,255,255,0.05)",
                  backdropFilter: "blur(15px)",
                  border: `2px solid ${p.color}`,
                  boxShadow: "0 10px 50px rgba(0,0,0,0.25)",
                  transition: "transform 0.4s, box-shadow 0.4s",
                  perspective: "1000px",
                  position: "relative",
                  overflow: "hidden",
                }}
              >
                {/* Emoji top-right */}
                <div
                  style={{
                    position: "absolute",
                    top: "15px",
                    right: "15px",
                    fontSize: "2rem",
                    animation: "emojiBounce 2s infinite alternate",
                  }}
                >
                  {p.icon}
                </div>

                {/* Double border center */}
                <div
                  style={{
                    position: "absolute",
                    top: "50%",
                    left: "50%",
                    width: "calc(100% - 40px)",
                    height: "calc(100% - 40px)",
                    border: `2px dashed ${p.color}`,
                    borderRadius: "18px",
                    transform: "translate(-50%, -50%)",
                    pointerEvents: "none",
                  }}
                ></div>

                <div
                  className="project-inner"
                  style={{
                    transformStyle: "preserve-3d",
                    transition: "transform 0.4s",
                    position: "relative",
                  }}
                >
                  <h5 className="fw-bold gradient-text">{p.title}</h5>
                  <p style={{ fontSize: "0.95rem", lineHeight: "1.5rem", marginTop: "0.8rem" }}>
                    {p.description}
                  </p>
                  <a
                    href={p.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn btn-gradient mt-3"
                    style={{
                      background: `linear-gradient(90deg, ${p.color}, #0d6efd)`,
                      border: "none",
                      color: "white",
                      fontWeight: "600",
                      transition: "all 0.3s",
                      boxShadow: `0 0 15px ${p.color}`,
                    }}
                  >
                    Live Demo
                  </a>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Floating neon shapes */}
      <div className="floating-shape shape1"></div>
      <div className="floating-shape shape2"></div>

      <style>
        {`
          .gradient-text {
            background: linear-gradient(90deg, #0d6efd, #6610f2, #ff6b6b);
            -webkit-background-clip: text;
            -webkit-text-fill-color: transparent;
            background-size: 200% 200%;
            animation: gradientShift 4s ease infinite;
          }

          @keyframes gradientShift {
            0% { background-position: 0% 50%; }
            50% { background-position: 100% 50%; }
            100% { background-position: 0% 50%; }
          }

          .project-card:hover .project-inner {
            transform: rotateY(6deg) rotateX(4deg) scale(1.05);
          }

          .project-card:hover {
            box-shadow: 0 25px 70px rgba(255,255,255,0.35);
          }

          .btn-gradient:hover {
            transform: translateY(-3px) scale(1.08);
            box-shadow: 0 12px 40px rgba(255,255,255,0.35);
          }

          @keyframes emojiBounce {
            0% { transform: translateY(0); }
            50% { transform: translateY(-8px); }
            100% { transform: translateY(0); }
          }

          .floating-shape {
            position: absolute;
            border-radius: 50%;
            filter: blur(120px);
            opacity: 0.35;
            animation: floatShape 12s infinite ease-in-out alternate;
          }
          .shape1 {
            width: 180px;
            height: 180px;
            background: #ff6b6b;
            top: 15%;
            left: 8%;
          }
          .shape2 {
            width: 300px;
            height: 300px;
            background: #6610f2;
            bottom: 8%;
            right: 8%;
          }

          @keyframes floatShape {
            0% { transform: translateY(0) translateX(0); }
            50% { transform: translateY(-60px) translateX(60px); }
            100% { transform: translateY(0) translateX(0); }
          }

          @media (max-width: 768px) {
            .projects-section { text-align: center; }
          }
        `}
      </style>
    </section>
  );
}

export default Projects;