import styles from "./index.module.css";
import CollearnLogo from "../../../assets/CollearnLogo.png";
import bigcircle from "../../../assets/help_Ellipse_bigcircle.svg";
import smallcircle from "../../../assets/help_small_Ellipse.svg";
const NeedMoreHelp1 = () => {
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
    <div className={styles.fullcontainer}>
      <div className={styles.container}>
        <div className={styles.rectangularbox}>
          <h2 className={styles.title}>Need More Help?</h2>
          <p className={styles.description}>
            Dive deeper into our Sports Event Management course by downloading the
            brochure or talking to our counselor.
          </p>

          <div className={styles.buttons}>
            <button
              className={`${styles.primaryButton} npfWidget-fa8d07853144ca84bf26c589c41b9a9f`}
              onClick={addClassToButton}
            >
              Talk to a counselor
            </button>
            <button className={styles.secondaryButton}>
              {" "}
              <a
                href="https://drive.google.com/drive/folders/1C99GqcCCd_B1eY5FrZsGNqMvfw1vepSD?usp=sharing"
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

          <div className={styles.logo}>
            <img src={CollearnLogo} alt="COLLEARN Sports Logo" />
          </div>
          <img src={bigcircle} className={styles.bigcircle} alt=" bigcircle" />
          <img
            src={smallcircle}
            className={styles.smallcircle}
            alt=" smallcircle"
          />
        </div>
      </div>
    </div>
  );
};

export default NeedMoreHelp1;
