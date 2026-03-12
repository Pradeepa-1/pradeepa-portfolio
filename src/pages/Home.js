import React from "react";

function Home() {
  return (
    <section className="home-section">
      <div className="container">
        <div className="row align-items-center">

          
          <div className="col-lg-6 hero-text">

            <h1 className="hero-title">
              Hello, I'm Pradeepa
            </h1>

            <h4 className="hero-role">
              Full Stack Developer
            </h4>

            <p className="hero-desc">
              I build modern, responsive web applications using React,
              Node.js and MongoDB. Passionate about clean code and
              modern UI/UX.
            </p>

            <div className="hero-buttons">
              <a href="/projects" className="btn btn-primary btn-lg">
                View Projects
              </a>

              <a href="/contact" className="btn btn-outline-light btn-lg">
                Hire Me
              </a>
            </div>

          </div>


          
          <div className="col-lg-6 text-center hero-img">

            <img
              src="https://file.aiquickdraw.com/imgcompressed/img/compressed_25644286864e5a8cda4c751ee4d66d5d.webp"
              alt="developer"
            />

          </div>

        </div>
      </div>

<style>{`

/* SECTION */

.home-section{
  min-height:100vh;
  display:flex;
  align-items:center;
  background:linear-gradient(135deg,#1f1c2c,#928dab);
  color:white;
  padding:80px 20px;
}

/* TITLE */

.hero-title{
  font-size:3rem;
  font-weight:bold;
  background:linear-gradient(90deg,#0d6efd,#6610f2);
  -webkit-background-clip:text;
  -webkit-text-fill-color:transparent;
}

/* ROLE */

.hero-role{
  margin-top:12px;
  opacity:0.85;
}

/* DESCRIPTION */

.hero-desc{
  margin-top:20px;
  font-size:1.1rem;
  line-height:1.7;
}

/* BUTTONS */

.hero-buttons{
  margin-top:30px;
  display:flex;
  gap:15px;
}

/* IMAGE */

.hero-img img{
  width:100%;
  max-width:420px;
  animation:float 4s ease-in-out infinite;
}

/* FLOAT */

@keyframes float{
  0%{transform:translateY(0)}
  50%{transform:translateY(-20px)}
  100%{transform:translateY(0)}
}

/* ------------------- */
/* 1000px */
/* ------------------- */

@media (max-width:1000px){

.hero-title{
  font-size:2.5rem;
}

.hero-img img{
  max-width:350px;
}

}

/* ------------------- */
/* TABLET */
/* ------------------- */

@media (max-width:768px){

.home-section{
  text-align:center;
}

.hero-text{
  order:1;
}

.hero-img{
  order:2;
  margin-top:40px;
}

.hero-title{
  font-size:2rem;
}

.hero-desc{
  font-size:1rem;
}

.hero-buttons{
  justify-content:center;
  flex-wrap:wrap;
}

.hero-img img{
  max-width:280px;
}

}

/* ------------------- */
/* MOBILE */
/* ------------------- */

@media (max-width:480px){

.hero-title{
  font-size:1.6rem;
}

.hero-role{
  font-size:16px;
}

.hero-desc{
  font-size:0.95rem;
}

.hero-buttons{
  flex-direction:column;
  align-items:center;
}

.hero-buttons .btn{
  width:200px;
}

.hero-img img{
  max-width:220px;
}

}

`}</style>

    </section>
  );
}

export default Home;