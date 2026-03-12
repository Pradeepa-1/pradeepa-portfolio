import React, { useEffect, useState } from "react";

function Experience() {
  const experiences = [
    {
      company: "SD Pro Solutions",
      location: "Trichy, Tamil Nadu",
      role: "Cloud Computing Intern",
      period: "August 2024",
      icon: "☁️",
      achievements: [
        { text: "Provisioned and configured 5+ cloud virtual machines.", percent: 95 },
        { text: "Designed automated backup and disaster recovery workflows, lowering potential data loss risk by 30%.", percent: 90 },
        { text: "Monitored system performance metrics and resource utilization.", percent: 85 },
        { text: "Troubleshot infrastructure and network issues, increasing operational reliability by 20%.", percent: 80 },
      ],
      color: "#0d6efd", // Primary color for headings & bullets
      textColor: "#cce5ff", // Achievement text color
    },
    {
      company: "Live Wire",
      location: "Namakkal, Tamil Nadu",
      role: "Web Development Intern",
      period: "July 2023",
      icon: "💻",
      achievements: [
        { text: "Created 10+ responsive web pages using HTML5, CSS3, and JavaScript.", percent: 95 },
        { text: "Translated UI/UX wireframes into responsive interfaces with cross-browser compatibility.", percent: 90 },
        { text: "Engineered dynamic UI components through JavaScript DOM manipulation.", percent: 85 },
        { text: "Enhanced frontend loading performance by 25% using optimized CSS/JS.", percent: 80 },
        { text: "Utilized Git and GitHub for version control and collaboration.", percent: 75 },
      ],
      color: "#6610f2",
      textColor: "#e0d7ff",
    },
  ];

  const [visible, setVisible] = useState([]);

  useEffect(() => {
    const handleScroll = () => {
      const cards = document.querySelectorAll(".timeline-card");
      const newVisible = [];
      cards.forEach((card, index) => {
        const rect = card.getBoundingClientRect();
        if (rect.top < window.innerHeight - 100) newVisible.push(index);
      });
      setVisible(newVisible);
    };
    window.addEventListener("scroll", handleScroll);
    handleScroll();
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <section
      className="experience-section py-5"
      style={{
        minHeight: "100vh",
        background: "linear-gradient(135deg, #0f2027, #203a43, #2c5364)",
        color: "white",
        position: "relative",
        overflow: "hidden",
        paddingTop: "120px",
        paddingBottom: "120px",
      }}
    >
      <div className="container position-relative">
        <h2 className="text-center mb-5 gradient-text" style={{ fontSize: "3rem" }}>
          Experience
        </h2>

        <div className="timeline position-relative">
          <div
            className="timeline-line"
            style={{
              position: "absolute",
              left: "50%",
              top: 0,
              bottom: 0,
              width: "4px",
              background: "linear-gradient(180deg, #0d6efd, #6610f2, #ff6b6b)",
              transform: "translateX(-50%)",
              borderRadius: "2px",
              zIndex: 0,
            }}
          ></div>

          {experiences.map((exp, i) => (
            <div
              key={i}
              className={`timeline-card ${i % 2 === 0 ? "left" : "right"} ${
                visible.includes(i) ? "reveal" : "hidden"
              }`}
            >
              <div
                className="card glass-card p-4"
                style={{
                  borderRadius: "20px",
                  backdropFilter: "blur(18px)",
                  border: `2px solid ${exp.color}`,
                  boxShadow: `0 12px 50px ${exp.color}50`,
                  background: "rgba(255,255,255,0.05)",
                  position: "relative",
                  textAlign: "left",
                  color: exp.textColor,
                }}
              >
                <div
                  style={{
                    position: "absolute",
                    top: "-35px",
                    left: i % 2 === 0 ? "-45px" : "auto",
                    right: i % 2 === 0 ? "auto" : "-45px",
                    fontSize: "2.8rem",
                    animation: "emojiBounce 2s infinite alternate",
                    background: `linear-gradient(45deg, ${exp.color}, #fff)`,
                    borderRadius: "50%",
                    padding: "6px",
                    boxShadow: `0 0 25px ${exp.color}80`,
                  }}
                >
                  {exp.icon}
                </div>

                <h5 style={{ color: exp.color, fontWeight: "700", fontSize: "1.6rem" }}>{exp.role}</h5>
                <p style={{ color: "#ffffffaa", fontStyle: "italic", fontSize: "1rem", marginTop: "0.3rem" }}>
                  {exp.company} - {exp.location} | {exp.period}
                </p>

                <ul className="mt-3">
                  {exp.achievements.map((ach, idx) => (
                    <li
                      key={idx}
                      style={{
                        marginBottom: "0.7rem",
                        lineHeight: "1.6rem",
                        position: "relative",
                        paddingLeft: "1.5rem",
                        color: exp.textColor,
                      }}
                    >
                      <span
                        style={{
                          position: "absolute",
                          left: 0,
                          top: "5px",
                          width: "10px",
                          height: "10px",
                          background: exp.color,
                          borderRadius: "50%",
                        }}
                      />
                      {ach.text}
                      <div
                        className="progress mt-1"
                        style={{
                          height: "8px",
                          borderRadius: "5px",
                          background: "rgba(255,255,255,0.1)",
                        }}
                      >
                        <div
                          className="progress-bar"
                          role="progressbar"
                          style={{
                            width: `${ach.percent}%`,
                            background: `linear-gradient(90deg, ${exp.color}, #ff6b6b)`,
                            borderRadius: "5px",
                            transition: "width 1.5s ease",
                          }}
                        ></div>
                      </div>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
        </div>
      </div>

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

          .glass-card:hover {
            transform: translateY(-8px) scale(1.05);
            box-shadow: 0 25px 80px rgba(255,255,255,0.5);
          }

          @keyframes emojiBounce {
            0% { transform: translateY(0); }
            50% { transform: translateY(-12px); }
            100% { transform: translateY(0); }
          }

          .floating-shape {
            position: absolute;
            border-radius: 50%;
            filter: blur(140px);
            opacity: 0.35;
            animation: floatShape 14s infinite ease-in-out alternate;
          }
          .shape1 { width: 180px; height: 180px; background: #ff6b6b; top: 10%; left: 5%; }
          .shape2 { width: 320px; height: 320px; background: #6610f2; bottom: 5%; right: 5%; }

          @keyframes floatShape {
            0% { transform: translateY(0) translateX(0); }
            50% { transform: translateY(-70px) translateX(70px); }
            100% { transform: translateY(0) translateX(0); }
          }

          .timeline-card {
            display: flex;
            position: relative;
            margin-bottom: 6rem;
          }
          .timeline-card.left {
            justify-content: flex-start;
            transform: translateX(-30px);
            opacity: 0;
          }
          .timeline-card.right {
            justify-content: flex-end;
            transform: translateX(30px);
            opacity: 0;
          }
          .timeline-card.reveal {
            transform: translateX(0);
            opacity: 1;
            transition: all 0.8s ease;
          }

          @media (max-width: 768px) {
            .timeline-card.left,
            .timeline-card.right {
              justify-content: center !important;
              transform: translateX(0) !important;
            }
            .timeline-line { left: 8px; }
          }
        `}
      </style>
    </section>
  );
}

export default Experience;