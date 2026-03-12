import React from "react";

function Footer() {
  return (
    <footer className="premium-footer">
      <p className="footer-text">
        © 2026 My Portfolio | Built with React & Bootstrap
      </p>

      <style>{`
      .premium-footer{
        background: linear-gradient(135deg,#0f2027,#203a43,#2c5364);
        text-align:center;
        padding:20px;
        margin-top:60px;
        position:relative;
        overflow:hidden;
      }

      .footer-text{
        font-size:16px;
        font-weight:500;
        background: linear-gradient(90deg,#0d6efd,#6610f2,#ff6b6b);
        -webkit-background-clip:text;
        -webkit-text-fill-color:transparent;
        animation:gradientMove 4s infinite linear;
        background-size:200% 200%;
      }

      @keyframes gradientMove{
        0%{background-position:0%}
        100%{background-position:200%}
      }

      .premium-footer::before{
        content:"";
        position:absolute;
        top:0;
        left:0;
        width:100%;
        height:2px;
        background:linear-gradient(90deg,transparent,#0d6efd,transparent);
      }

      @media (max-width:1000px){
        .footer-text{
          font-size:15px;
        }
      }

      @media (max-width:768px){
        .footer-text{
          font-size:14px;
        }
      }

      @media (max-width:480px){
        .footer-text{
          font-size:13px;
        }
      }

      `}</style>
    </footer>
  );
}

export default Footer;