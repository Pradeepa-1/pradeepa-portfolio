import React from "react";

function About() {
  const skills = [
    { name: "HTML", percent: 95, color: "#f06529", icon: "🌐" },
    { name: "CSS", percent: 90, color: "#2965f1", icon: "🎨" },
    { name: "JavaScript", percent: 85, color: "#f7df1e", icon: "⚡" },
    { name: "React", percent: 80, color: "#61dafb", icon: "⚛️" },
    { name: "Bootstrap", percent: 85, color: "#7952b3", icon: "💎" },
    { name: "Node.js", percent: 75, color: "#68a063", icon: "🟢" },
    { name: "Express.js", percent: 70, color: "#000000", icon: "🚀" },
    { name: "MySQL", percent: 70, color: "#4479a1", icon: "🗄️" },
    { name: "MongoDB", percent: 75, color: "#4DB33D", icon: "🍃" },
  ];

  return (
    <section
      className="about-section py-5"
      style={{
        minHeight: "100vh",
        background: "linear-gradient(135deg, #0f2027, #203a43, #2c5364)",
        color: "white",
        position: "relative",
        overflow: "hidden",
      }}
    >
      <div className="container">
        <div className="row align-items-center">

          {/* Glassmorphic Profile Card */}
          <div className="col-md-4 mb-4 mb-md-0">
            <div
              className="glass-card text-center p-4"
              style={{
                borderRadius: "20px",
                backdropFilter: "blur(15px)",
                border: "1px solid rgba(255,255,255,0.2)",
                boxShadow: "0 8px 32px rgba(0,0,0,0.2)",
                transition: "all 0.3s ease",
              }}
            >
              <img
                src="https://static.vecteezy.com/system/resources/thumbnails/051/765/629/small/a-cartoon-girl-with-long-hair-and-an-orange-shirt-free-png.png"
                alt="Profile"
                className="rounded-circle glow-img mb-3"
                style={{ maxWidth: "200px" }}
              />
              <h3 className="fw-bold gradient-text">Pradeepa</h3>
              <p className="text-light">Full Stack Developer</p>
            </div>
          </div>

          {/* About & Skills */}
          <div className="col-md-8">
            <h2 className="gradient-text mb-3">About Me</h2>
            <p style={{ lineHeight: "1.6", fontSize: "1.1rem" }}>
              Passionate full stack developer with expertise in React, Node.js, Express, MySQL, and MongoDB.  
              I build modern, responsive web apps with clean code, smooth animations, and interactive UI.
            </p>

            <h4 className="gradient-text mt-4 mb-3">Skills</h4>

            {skills.map((skill, i) => (
              <div key={i} className="mb-3 skill-bar">
                <label style={{ fontWeight: "600" }}>
                  {skill.icon} {skill.name}
                </label>
                <div
                  className="progress"
                  style={{
                    height: "12px",
                    borderRadius: "10px",
                    backgroundColor: "rgba(255,255,255,0.1)",
                  }}
                >
                  <div
                    className="progress-bar"
                    role="progressbar"
                    style={{
                      width: `${skill.percent}%`,
                      background: `linear-gradient(90deg, ${skill.color}, #fff)`,
                      transition: "width 1.5s ease",
                    }}
                  ></div>
                </div>
              </div>
            ))}

          </div>
        </div>
      </div>

      {/* Floating neon shapes */}
      <div className="floating-shape shape1"></div>
      <div className="floating-shape shape2"></div>

      {/* Embedded CSS */}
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

          .glow-img {
            box-shadow: 0 0 20px rgba(255, 255, 255, 0.5);
            transition: transform 0.3s, box-shadow 0.3s;
          }
          .glow-img:hover {
            transform: scale(1.05);
            box-shadow: 0 0 35px rgba(255, 255, 255, 0.8);
          }

          .floating-shape {
            position: absolute;
            border-radius: 50%;
            filter: blur(100px);
            opacity: 0.5;
            animation: floatShape 10s infinite ease-in-out alternate;
          }
          .shape1 {
            width: 200px;
            height: 200px;
            background: #ff6b6b;
            top: 20%;
            left: 10%;
          }
          .shape2 {
            width: 300px;
            height: 300px;
            background: #6610f2;
            bottom: 10%;
            right: 5%;
          }
          @keyframes floatShape {
            0% { transform: translateY(0) translateX(0); }
            50% { transform: translateY(-50px) translateX(50px); }
            100% { transform: translateY(0) translateX(0); }
          }

          .glass-card:hover {
            transform: translateY(-5px);
            box-shadow: 0 12px 50px rgba(255, 255, 255, 0.3);
          }

          @media (max-width: 768px) {
            .about-section { text-align: center; }
            .glass-card { margin: 0 auto 2rem; }
          }
        `}
      </style>
    </section>
  );
}

export default About;