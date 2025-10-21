import style from "./index.module.css";
import ludimosLogo from "../../../assets/ludimosLogo.svg";
import kadambaLogo from "../../../assets/KadambaLogo.svg";
import content_img from "../../../assets/content_img.png";
import about_cricket from '../../../assets/about_cricket.png'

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
      <h3 className={style.subtitle}>Learn More</h3>
      <h1 className={style.title}>About The Program</h1>

      <div className={style.contentLayout}>
        <div className={style.content_image}>
          <img
            className={style.image}
            src={about_cricket}
            alt="Hands-on Experience"
          />
        </div>

        <div className={style.companycontainer}>
          <div className={style.company1}>
            {/* <img
              src={ludimosLogo}
              alt="Ludimos Logo"
              className={style.companyLogo1}
            /> */}

            <p className={style.line1}>
              Empower your passion for cricket coaching with a comprehensive 6 months program. From mastering batting, bowling, fielding, and wicket-keeping to incorporating data-driven analytics and injury prevention, this program prepares you to lead teams effectively. Gain mentorship and practical skills for a successful coaching career.
            </p>
          </div>

          <div className={style.company2}>
            {/* <img
              src={kadambaLogo}
              alt="Kadamba Logo"
              className={style.companyLogo2}
            /> */}

            <ul className={style.line2}>
              <li className={style.option}> <b>Duration:</b> 6 Months (1-week bootcamp + 6-month mentorship)</li>
              <li className={style.option}> <b>Locations: </b> Gurgaon</li>
              <li className={style.option}> <b>Format:</b> Offline classes (online option available), practical sessions, and mentorship.</li>
              <li className={style.option}> <b>Mentorship Opportunities:</b>  Collaborate with industry experts for one-on-one guidance.</li>
              <li className={style.option}> <b>Certification:</b> From the National Skill Development Corporation (NSDC), CoLLearn, and Da One.</li>
            </ul>
          </div>
        </div>

        <div className={style.last_container}>
          <div className={style.actions}>
            <button
              className={`${style.getStartedButton} npfWidget-fa8d07853144ca84bf26c589c41b9a9f`}
              onClick={addClassToButton}
            >
              Get Started
            </button>
            <button className={style.downloadButton}><a
              href="https://drive.google.com/drive/folders/1hjx_CWG4KfwWuG8valudoWcPYh0T2gBw?usp=sharing"
              target="_blank"
              className={"downloadBrochure"} onClick={() => {
    window.dataLayer = window.dataLayer || [];
    window.dataLayer.push({
      event: "Download brochure",
      lead_source: "Jio star",
    });
  }}>Download Brochure</a></button>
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