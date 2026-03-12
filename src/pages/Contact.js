import React, { useEffect, useState } from "react";

function Contact() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      const section = document.querySelector(".contact-section");
      const rect = section.getBoundingClientRect();
      if (rect.top < window.innerHeight - 100) setVisible(true);
    };
    window.addEventListener("scroll", handleScroll);
    handleScroll();
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <section
      className={`contact-section py-5 ${visible ? "reveal" : "hidden"}`}
      style={{
        minHeight: "100vh",
        background: "linear-gradient(135deg, #0f2027, #203a43, #2c5364)",
        color: "white",
        position: "relative",
        paddingTop: "120px",
        paddingBottom: "120px",
        overflow: "hidden",
      }}
    >
      <div className="container position-relative">
        <h2
          className="text-center mb-5 gradient-text"
          style={{ fontSize: "3rem" }}
        >
          Contact Me
        </h2>

        <div
          className="glass-card p-5 mx-auto"
          style={{
            maxWidth: "600px",
            borderRadius: "20px",
            backdropFilter: "blur(20px)",
            border: "2px solid #0d6efd",
            boxShadow: "0 12px 60px #0d6efd50",
            background: "rgba(255,255,255,0.06)",
            position: "relative",
          }}
        >
          <form>
            <input
              type="text"
              className="form-control mb-3 neon-input"
              placeholder="Your Name"
            />
            <input
              type="email"
              className="form-control mb-3 neon-input"
              placeholder="Your Email"
            />
            <textarea
              className="form-control mb-3 neon-input"
              placeholder="Message"
              rows={5}
            />
            <button type="submit" className="btn btn-neon w-100">
              Send Message
            </button>
          </form>
        </div>
      </div>

      {/* Static neon shapes */}
      <div className="floating-shape shape1"></div>
      <div className="floating-shape shape2"></div>
      <div className="floating-shape shape3"></div>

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
            transform: translateY(-5px) scale(1.02);
            box-shadow: 0 25px 80px rgba(255,255,255,0.4);
          }

          .neon-input {
            background: rgba(255,255,255,0.05);
            border: 2px solid #0d6efd;
            border-radius: 12px;
            padding: 12px 15px;
            color: #fff; /* White font */
            font-size: 1rem;
            transition: all 0.3s ease;
            backdrop-filter: blur(12px);
            position: relative;
          }
          .neon-input::placeholder {
            color: #ffffffaa; /* Slightly faded placeholder */
          }
          .neon-input:focus {
            outline: none;
            border: 2px solid #6610f2;
            box-shadow: 0 0 15px #6610f2, 0 0 25px #ff6b6b;
            background: rgba(255,255,255,0.12);
          }

          .btn-neon {
            background: linear-gradient(90deg, #0d6efd, #6610f2, #ff6b6b);
            border: none;
            border-radius: 12px;
            padding: 12px;
            font-weight: 600;
            color: #fff;
            transition: all 0.3s ease;
            box-shadow: 0 0 25px #0d6efd80;
          }
          .btn-neon:hover {
            transform: translateY(-3px) scale(1.02);
            box-shadow: 0 0 40px #ff6b6b, 0 0 20px #6610f2, 0 0 15px #0d6efd;
          }

          .floating-shape {
            position: absolute;
            border-radius: 50%;
            filter: blur(140px);
            opacity: 0.35;
          }
          .shape1 { width: 150px; height: 150px; background: #ff6b6b; top: 10%; left: 5%; }
          .shape2 { width: 250px; height: 250px; background: #6610f2; bottom: 5%; right: 5%; }
          .shape3 { width: 120px; height: 120px; background: #0d6efd; top: 40%; right: 10%; }

          /* Scroll fade-in */
          .hidden { opacity: 0; transform: translateY(50px); transition: all 0.8s ease; }
          .reveal { opacity: 1; transform: translateY(0); transition: all 1s ease; }
        `}
      </style>
    </section>
  );
}

export default Contact;