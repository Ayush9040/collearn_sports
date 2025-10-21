import styles from "./index.module.css";
import live from "../../../assets/live.svg";
import mentorship from "../../../assets/mentorship.svg";
import certificate from "../../../assets/certificateicon.svg";
import nsdc from "../../../assets/nsdc_imagine future.svg";
import AnalyticMentor from "../../../assets/AnalyticMentor_1.png";
import { Sayanta_Sengupta } from "../../../images/images";
import mentor_logo_2 from "../../../assets/mentor_logo_2.png";
import Roshan_sc from "../../../assets/Roshan_sc.jpg";
import RoshanShetty1 from "../../../assets/RoshanShetty1.svg";

const AnalyticsHero1 = () => {
  const addClassToButton = () => {
    const button = document.querySelector(`.${styles.joinButton}`);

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

  // const scrollToMentors = () => {
  //   const mentorsSection = document.getElementById('mentors-carousel');
  //   if (mentorsSection) {
  //     mentorsSection.scrollIntoView({ behavior: 'smooth' });
  //   }
  // };

  return (
    <div className={styles.container}>
      {/* <div className={styles.boxContent}>
          <p className={styles.registerline}>
            <span className={styles.desktopView}>
              <span className={styles.registerline_smalldevice}>
                Secure your Spot Now!
              </span>{" "}
              Registrations Close in 2 days : 17 hours
            </span>
          </p>
        </div> */}

      <div className={styles.container_analytics}>
        <div className={styles.analytics_left_side}>
          <h2 className={styles.title}>
            India’s Ultimate Live Sports Commentary Program
          </h2>

          <ul className={styles.features}>
            <li>
              <img
                src={live}
                alt="Live Sessions Icon"
                className={styles.icon}
              />
              Over 12 LIVE Sessions for Hands-on Learning
            </li>
            <li>
              <img
                src={mentorship}
                alt="Mentorship Icon"
                className={styles.icon}
              />
              6 Months Mentorship and Placement Assistance
            </li>
            <li>
              <img
                src={certificate}
                alt="Certificate Icon"
                className={styles.icon}
              />
              Signed Certificate Endorsed by NSDC and CoLLearn
            </li>
          </ul>

          <div className={styles.actions}>
            <button
              className={`${styles.joinButton} npfWidget-fa8d07853144ca84bf26c589c41b9a9f`}
              onClick={addClassToButton}
            >
              Join the Program
            </button>
            <button className={styles.downloadButton}>
              <a
                href="https://drive.google.com/drive/folders/1f1b8ubPKIbB1efxU1UvtaAYzs8bM-Llt?usp=sharing"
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

          <div className={styles.certificate}>
            <img src={nsdc} alt="NSDC Logo" />
            <p className={styles.nsdcpara}>
              This course is recognized by the National Skill Development
              Corporation. You will receive a certificate cobranded by NSDC and
              Skill India on successful completion.
            </p>
          </div>
        </div>

        {/* <img
                  className={styles.mentorImage}
                  src={AnalyticMentor}
                  alt="Gaurav Sundararaman"
                />   */}

        {/* <div className={styles.mentorPhoto}>
          <div className={styles.clippath}></div>
          <div className={styles.img_wrapper}> */}
            <img src={RoshanShetty1} 
            // className="cursor"   
            className={`${styles.mentorImage} cursor`}  
            onClick={() => {
                document
                  .getElementById("ourmentors")
                  ?.scrollIntoView({ behavior: "smooth" });
              }} />
          </div>
          {/* <div className={styles.mentor_desc}>
            {/* <p className={styles.mentor_desc_name}>Roshan Shetty</p> */}
            {/* <p className={styles.mentor_desc_profile}>
            International Sports Commentator & TV Presenter | Founder & Director : Sportytude
              {/* Leading Sports Commentator */}
            {/* </p> */}
          {/* </div>
          <div className={styles.mentor_logo_page_container}
           onClick={scrollToMentors}
           style={{ cursor: 'pointer' }} >
            <img src={mentor_logo_2} className="cursor" />
          </div> */} 
        </div>
    //   </div>
    // </div>
  );
};

export default AnalyticsHero1;
