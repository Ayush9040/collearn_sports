import style from "./index.module.css";
import ludimosLogo from "../../../assets/ludimosLogo.svg";
import kadambaLogo from "../../../assets/KadambaLogo.svg";
import content_img from "../../../assets/content_img.png";
import fistoSports from "../../../assets/fistoSports.png";
import CU_logo from "../../../assets/CU_logo.png";
import IIT_1 from "../../../assets/IIT_1.png";
import IITM_Pravartak_logo from '../../../assets/IITM Pravartak logo.png'

const Content1 = () => {
   const addClassToButton = () => {
      const button = document.querySelector(`.${styles.primaryButton}`);
  
      let npfWfa8d07853144ca84bf26c589c41b9a9f = new NpfWidgetsInit({
        widgetId: "fa8d07853144ca84bf26c589c41b9a9f", // Ensure this matches your widget ID
        baseurl: "widgets.in6.nopaperforms.com", // Ensure this matches the correct server
        formTitle: "Enquiry Form", // Title of the form
        titleColor: "#17a43b", // Title color
        backgroundColor: "#ddd", // Background color
        iframeHeight: "461px", // IFrame height
        buttonbgColor: "#4c79dc", // Button background color
        buttonTextColor: "#FFF", // Button text color
        //referrer: "http://localhost:8000" // Update to match your domain or localhost URL
      });
  
      var s = document.createElement("script");
      s.type = "text/javascript";
      s.async = true;
      s.src = "https://widgets.in6.nopaperforms.com/emwgts.js";
      document.body.appendChild(s);
  
      // Select the button using its class
      // if (button) {
      //   button.classList.add("npfWidget-fa8d07853144ca84bf26c589c41b9a9f"); // Add the specified class
      //   button.setAttribute("type", "button");
      //   console.log("Class 'npfWidget-fa8d07853144ca84bf26c589c41b9a9f' added to button.");
      // } else {
      //   console.error("Button not found.");
      // }
    };
  return (
    <div className={style.fullcontentLayout}>
      <h3 className={style.subtitle}>Hands-on experience with top companies</h3>
      <h1 className={style.title}>Campus Immersion Program at IITM Research Park</h1>

      <div className={style.contentLayout}>
        <div className={style.content_image}>
          <img
            className={style.image}
            src={content_img}
            alt="Hands-on Experience"
          />
        </div>

        <div className={style.companycontainer}>
          <div className={style.company1}>
            <img
              src={IITM_Pravartak_logo}
              alt="Ludimos Logo"
              className={style.companyLogo1}
            />

            <p className={style.line1}>
              Immersion Program at <strong>IITM</strong>. Indian Institute of
              Technology Madras (IIT Madras), India’s top-ranked institute
              renowned for excellence in education, research, and innovation.
              <br></br>
              <br></br>
              {/* Get a chance to do an internship with Fistosports, which is a leading sports media house and agency in India.  */}
            </p>
          </div>

          {/* <div className={style.company2}>
            <img
              src={kadambaLogo}
              alt="Kadamba Logo"
              className={style.companyLogo2}
            />

            <p className={style.line2}>
              <strong>Kadamba Technologies</strong> is India second-largest
              sports analytics company, which provides data, analytics, and
              graphics for various sports including Cricket, Kabaddi,
              Volleyball, Hockey, Badminton, and Soccer.
            </p>
          </div> */}
        </div>

        <div className={style.last_container}>
          <div className={style.actions}>
            <button
              // className={style.getStartedButton}
              className={`${style.getStartedButton} npfWidget-fa8d07853144ca84bf26c589c41b9a9f`}
              onClick={addClassToButton}
            >
              Get Started
            </button>
            <button className={style.downloadButton}>
              {" "}
              <a
                href="https://drive.google.com/drive/folders/1aJzi4t8aHISznxGt1CYaSMku2I_K7Uu3?usp=sharing"
                target="_blank"
                className={"downloadBrochure"}
              >
                Download Brochure
              </a>
            </button>
          </div>

          {/* <div className={style.company3}>
            <p className={style.line3}>
              Gain the opportunity to work on live projects with the above
              companies. Completion of these projects makes you eligible for
              additional certification, paid projects, pre-placement interviews,
              and potential job offers.
            </p>
          </div> */}
        </div>
      </div>
    </div>
  );
};
export default Content1;
