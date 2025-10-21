import styles from "./index.module.css";
import nsdc_imaginefuture from "../../../assets/nsdc_imagine future.svg";
import certificateImage from "../../../assets/certificateImage.png";
import IITM_Pravartak_Certificate from '../../../assets/IITM Pravartak - Certificate.jpg'
import SportsManagement_cert_1 from '../../../assets/SportsManagement_cert_1.jpg'
import IIT_Madras_Logo from '../../../assets/IIT_Madras_Logo.png'
import IITM_Pravartak_logo from '../../../assets/IITM Pravartak logo.png'
import Certificate_pgp_sm from '../../../assets/Certificate_pgp_sm.jpeg'
import Rush from '../../../assets/Rush.webp'


const CertificateSection = () => {

  const addClassToButton = () => {
        const button = document.querySelector(`.${styles.downloadButton}`); 
    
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
    
      var s=document.createElement("script"); 
    s.type="text/javascript"; s.async=true; s.src="https://widgets.in6.nopaperforms.com/emwgts.js"; 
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
     <div className={styles.certificateLayout}>
        <div className={styles.headersection}>
                <h4 className={styles.subtitle}>Certificate on Completion</h4>
                <h2 className={styles.title}>Certify Your Learning</h2>
        </div>
        <div className={styles.bodysection}>
             <div className={styles.rightsection}> 
                <div className={styles.logoContainer}>
                  <img src={Rush} alt="Rush Logo" className={styles.logo} />
                  <p className={styles.text}>
                  This program is conducted in collaboration with Rush Sports and CoLLearn. You will receive a certificate endorsed by CoLLearn and Rush Sports on successful completion.
                    </p>
                </div>
                 <div className={styles.leftparabutton}>
                    <p className={styles.additionalInfo}>
                          Take our <strong>Eligibility Test</strong> to unlock <strong>Scholarship opportunities</strong> and assess your readiness for the PGP in Sports Management Program. Based on your results, you can qualify for financial aid and secure your spot in the program.				
				
				
				
				
				
                        </p>
                        <div className={styles.actions}>
                          <button className={` ${styles.getStartedButton} npfWidget-fa8d07853144ca84bf26c589c41b9a9f`} onClick={addClassToButton}>Take Test</button>
                          <button className={`${styles.downloadButton} npfWidget-fa8d07853144ca84bf26c589c41b9a9f`} onClick={addClassToButton}>
                            Talk to a counselor
                          </button>
                        </div>
                  </div>
              </div>
              <div className={styles.leftsection}>
                    <div className={styles.imageSection}>
                      <img
                        src={Certificate_pgp_sm}
                        alt="Certificate"
                        className={styles.certificateImage}
                      />
                     </div>
            </div>
            <div className={styles.leftparabutton1}>
              <p className={styles.additionalInfo}>
                    Take our <strong>Eligibility Test</strong> to unlock{" "}
                    <strong>Scholarship opportunities</strong> and assess your readiness
                    for the Sports Analytics course. Based on your results, you can
                    qualify for financial aid and secure your spot in the program.
                  </p>
                  <div className={styles.actions}>
                    <button className={` ${styles.getStartedButton} npfWidget-fa8d07853144ca84bf26c589c41b9a9f`}
                                    onClick={addClassToButton}>Take Test</button>
                    <button className={` ${styles.downloadButton} npfWidget-fa8d07853144ca84bf26c589c41b9a9f`}
                                    onClick={addClassToButton}>
                      Talk to a counselor
                    </button>
                  </div>
          </div>
        </div>
    </div>
   
  );
};

export default CertificateSection;