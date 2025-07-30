import style from "./index.module.css";
import icons from "../../icons/icons";
import { XSymbol } from "../../images/images";
import { useNavigate } from "react-router-dom";

// const currentYear = new Date

const Footer = () => {
  const navigate = useNavigate();

  const handleClickHome = () => {
    navigate("/");
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleAboutUs = () => {
    navigate("/aboutUs");
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleFb = () => {
    window.open("https://www.facebook.com/TheCollearn/", "_blank");
  };
  const handleLn = () => {
    window.open("https://www.linkedin.com/company/collearn/", "_blank");
  };

  const handleIn = () => {
    window.open("https://www.instagram.com/collearn/", "_blank");
  };

  const handleT = () => {
    window.open("https://x.com/thecollearn", "_blank");
  };

  const handlePrivacy = () => {
    navigate("/privacy");
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  const handleRefundPolicy = () => {
    navigate("/refundPolicy");    
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  const handleTerms = () => {
    navigate("/terms");
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  return (
    <div className={style.CollearnFooter_container_Inorder}>
      <div className={style.CollearnFooter_container}>
        <div className={style.CollearnFooter_detail}>
          <h4>About Us</h4>
          <p>
            At CoLLearn, we believe in empowering everyone in our sports
            community to quench their curiosity and transform their learning
            into a passport for their future career. Our highly curated courses
            are designed and delivered live by industry experts in an
            interactive manner.
          </p>
          {/* <div className={style.CollearnFooter_media}><span className={style.linkedin}>{icons.LinkedInIcon}</span><img src={XSymbol}alt='Vector'></img>
                     <span className={style.FacebookIcon}>{icons.FacebookIcon}</span>{icons.InstaIconComponent}</div> */}
        </div>
        <div className={style.CollearnFooter_detail}>
          <h4>Contact Us</h4>
          <div
            className={`${style.CollearnFooter_location} ${style?.d_flex} `}
            style={{ alignItems: "flex-start" }}
          >
            <span className={style.Icon}>{icons.LocationIcon}</span>
            <p>
              Nextcoworks 3800/20/4, Axis Praha,<br></br> Bilekahalli, Begur
              Hobli, Bangalore <br></br>South - 560076 {" "} <br/>
              <a href="https://maps.app.goo.gl/raRWjvLybm4nUxsf6" style={{all:"unset",cursor:"pointer"}}>
                Get direction{" "}https://maps.app.goo.gl/raRWjvLybm4nUxsf6
              </a>
            </p>
          </div>
          <p className={` ${style?.d_flex}`}>
            <span className={style.Icon}>{icons.PhoneIcon}</span> +91 9108981949
          </p>
          <p className={` ${style?.d_flex}`}>
            <span className={style.Icon}>{icons.MailIcon}</span>
            <a
              href="mailto:learn@collearnsports.com"
              style={{ all: "unset", cursor: "pointer" }}
            >
              learn@collearnsports.com
            </a>
          </p>
        </div>
        <div className={style.CollearnFooter_detail}>
          <h4>Quick links</h4>
          <p className={style.footerLinks} onClick={handleClickHome}>
            Home
          </p>
          <p className={style.footerLinks} onClick={handleAboutUs}>
            About Us
          </p>
          <p className={style.footerLinks} onClick={handlePrivacy}>
            Privacy Policy
          </p>
          <p className={style.footerLinks} onClick={handleRefundPolicy}>
            Refund Policy
          </p>
          <p className={style.footerLinks} onClick={handleTerms}>
            Terms & Conditions 
          </p>
          {/* <p className={style.footerLinks}>Contact Us</p>
                    <p className={style.footerLinks}>FAQs</p>
                    <p className={style.footerLinks}>Blogs</p> */}
        </div>
      </div>
      <div className={style.CollearnFooter_media}>
        {/* <span className={style.linkedin}>{icons.LinkedInIcon}</span> */}
        {/* X icon (with onClick handler) */}
        <img src={XSymbol} alt="Vector" onClick={handleT}></img>

        {/* Facebook icon (with onClick handler) */}
        <span className={style.FacebookIcon} onClick={handleFb}>
          {icons.FacebookIcon}
        </span>
        {/* Facebook icon (with onClick handler) */}
        <span className={style.LinkedInIcon} onClick={handleLn}>
          {icons.LinkedInIcon}
        </span>

        {/* Instagram icon (with onClick handler) */}
        <span onClick={handleIn}>{icons.InstaIconComponent}</span>
      </div>
      <p className={style.Footer_Copyright}>
        Copyright © {new Date().getFullYear()} CoLLearn. All rights reserved
      </p>
    </div>
  );
};

export default Footer;
