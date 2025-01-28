import styles from "./index.module.css";
import nsdc_imaginefuture from "../../../assets/nsdc_imagine future.svg";
import certificateImage from "../../../assets/certificateImage.png";

const CertificateSection = () => {
  return (
     <div className={styles.certificateLayout}>
        <div className={styles.headersection}>
                <h4 className={styles.subtitle}>Certificate on Completion</h4>
                <h2 className={styles.title}>Certify Your Learning</h2>
        </div>
        <div className={styles.bodysection}>
             <div className={styles.rightsection}> 
                <div className={styles.logoContainer}>
                  <img src={nsdc_imaginefuture} alt="NSDC Logo" className={styles.logo} />
                  <p className={styles.text}>
                    This course is recognized by the National Skill Development
                    Corporation. You will receive a certificate cobranded by NSDC and
                    Skill India on successful completion.
                    </p>
                </div>
                 <div className={styles.leftparabutton}>
                    <p className={styles.additionalInfo}>
                          Take our <strong>Eligibility Test</strong> to unlock{" "}
                          <strong>Scholarship opportunities</strong> and assess your readiness
                          for the Sports Analytics course. Based on your results, you can
                          qualify for financial aid and secure your spot in the program.
                        </p>
                        <div className={styles.actions}>
                          <button className={styles.getStartedButton}>Take Test</button>
                          <button className={styles.downloadButton}>
                            Talk to a Counsellor
                          </button>
                        </div>
                  </div>
              </div>
              <div className={styles.leftsection}>
                    <div className={styles.imageSection}>
                      <img
                        src={certificateImage}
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
                    <button className={styles.getStartedButton}>Take Test</button>
                    <button className={styles.downloadButton}>
                      Talk to a Counsellor
                    </button>
                  </div>
          </div>
        </div>
    </div>
   
  );
};

export default CertificateSection;