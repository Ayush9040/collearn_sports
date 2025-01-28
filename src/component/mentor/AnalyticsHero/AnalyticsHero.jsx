
import styles from "./index.module.css";
import live from "../../../assets/live.svg";
import mentorship from "../../../assets/mentorship.svg";
import certificate from "../../../assets/certificateicon.svg";
import nsdc from "../../../assets/nsdc_imagine future.svg";
import AnalyticMentor from "../../../assets/AnalyticMentor_1.png";
import cricket_coach_1 from '../../../assets/cricket_coach_1.svg'

const AnalyticsHero1 = () => {
  return (
    <div className={styles.container}>

        <div className={styles.boxContent}>
          <p className={styles.registerline}>
            <span className={styles.desktopView}>
              <span className={styles.registerline_smalldevice}>
                Secure your Spot Now!
              </span>{" "}
              Registrations Close in 2 days : 17 hours
            </span>
          </p>
        </div>
        <div className={styles.container_analytics}>
                <div className={styles.analytics_left_side}>
                    <h2 className={styles.title}>
                    Start Your Journey as a Certified Cricket Coach
                        </h2>

                      <ul className={styles.features}>
                          <li>
                            <img src={live} alt="Live Sessions Icon" className={styles.icon} />
                            Over 20 Hours of Hands-On Training
                          </li>
                          <li>
                      <img src={mentorship} alt="Mentorship Icon" className={styles.icon} />
                      1 Month of Mentorship with Industry Experts
                    </li>
                    <li>
                      <img
                        src={certificate}
                        alt="Certificate Icon"
                        className={styles.icon}
                      />
                      Co-Branded Certification Recognized by NSDC 
                    </li>
                  </ul>

                  <div className={styles.actions}>
                    <button className={styles.joinButton}>Join the Program</button>
                    <button className={styles.downloadButton}>Download Brochure</button>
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
                

          <img
                  className={styles.mentorImage}
                  src={cricket_coach_1}
                  alt="Gaurav Sundararaman"
                />  
       </div>

       
  </div>
  )};


export default AnalyticsHero1;



