import style from "./index.module.css";
import ludimosLogo from "../../../assets/ludimosLogo.svg";
import kadambaLogo from "../../../assets/KadambaLogo.svg";
import content_img from "../../../assets/content_img.png";
import fistoSports from "../../../assets/fistoSports.png";
import CU_logo from "../../../assets/CU_logo.png";
import IIT_1 from "../../../assets/IIT_1.png";
import IITM_Pravartak_logo from '../../../assets/IITM Pravartak logo.png'
import Rush from '../../../assets/Rush.webp'
import CoLLearn_meetup from '../../../assets/CoLLearn_meetup.jpeg'

const Content1 = () => {
  const addClassToButton = () => {
    const button = document.querySelector(`.${style.btn_secondary}`);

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

    window.dataLayer = window.dataLayer || [];
  window.dataLayer.push({
    event: "Generate Lead", 
    lead_source: "Jio star",
  });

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
      <h1 className={style.title}>Fellowship With Rush sports</h1>

      <div className={style.contentLayout}>
        <div className={style.content_image}>
          <img
            className={style.image}
            src={CoLLearn_meetup}
            alt="Hands-on Experience"
          />
        </div>

        <div className={style.companycontainer}>
          <div className={style.company1}>
            <img
              src={Rush}
              alt="Ludimos Logo"
              className={style.companyLogo1}
            />

            <p className={style.line1}>
            Every learner enrolled in the PGP in Sports Management receives a guaranteed fellowship or internship with <strong>Rush Sports,</strong> offering hands-on exposure from the start of the program. Learners work on live projects in domains like event operations, athlete management, grassroots development, or IP creation.
              {/* <br></br>
              <br></br> */}
              <br />
              <br />
              {/* Get a chance to do an internship with Fistosports, which is a leading sports media house and agency in India.  */}
              The fellowship runs alongside the academic curriculum and is designed to apply classroom learning in real-time sports environments. Regular mentorship, feedback sessions, and performance reviews help students grow professionally throughout the journey.
              <br />
              <br />

              Fellows receive a certificate on completion, and high performers may be considered for letters of recommendation, paid project extensions, or future hiring opportunities with Rush Sports or its partners.
              <br />
              <br />

              This fellowship acts as a launchpad into the industry, giving learners practical experience and a significant edge during placements.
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
              className={`${style.getStartedButton} npfWidget-fa8d07853144ca84bf26c589c41b9a9f`}
              onClick={addClassToButton}
            >
              Get Started
            </button>
            <button className={style.downloadButton}>
              {" "}
              <a
                href="https://drive.google.com/drive/folders/1qwwj0bGYad0_9LMsc1_TUTWQA_tkV02x?usp=sharing"
                target="_blank"
                className={"downloadBrochure"}
                onClick={() => {
    window.dataLayer = window.dataLayer || [];
    window.dataLayer.push({
      event: "Download brochure",
      lead_source: "Jio star",
    });
  }}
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
