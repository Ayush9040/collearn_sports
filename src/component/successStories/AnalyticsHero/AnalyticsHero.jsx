
import styles from "./index.module.css";
import live from "../../../assets/live.svg";
import mentorship from "../../../assets/mentorship.svg";
import certificate from "../../../assets/certificateicon.svg";
import nsdc from "../../../assets/nsdc_imagine future.svg";
import AnalyticMentor from "../../../assets/AnalyticMentor_1.png";
import { Sayanta_Sengupta } from "../../../images/images";
import mentor_logo_2 from "../../../assets/mentor_logo_2.png"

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
                          India’s Ultimate Live Sports Journalism Training Program
                        </h2>

                      <ul className={styles.features}>
                          <li>
                            <img src={live} alt="Live Sessions Icon" className={styles.icon} />
                            Over 16 LIVE Sessions for Hands-on Learning
                          </li>
                          <li>
                      <img src={mentorship} alt="Mentorship Icon" className={styles.icon} />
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
                

          {/* <img
                  className={styles.mentorImage}
                  src={AnalyticMentor}
                  alt="Gaurav Sundararaman"
                />   */}

                <div className={styles.mentorPhoto}>
                  <div className={styles.img_wrapper}>
                    <img src={Sayanta_Sengupta} />
                  </div>
                  <div className={styles.mentor_desc}>
                    <p className={styles.mentor_desc_name}>Sayanta Sengupta</p>
                    <p className={styles.mentor_desc_profile}> National Sports Presenter</p>
                  </div>
                  <div className={styles.mentor_logo_page_container}>
                    <img src={mentor_logo_2} />
                  </div>
                </div>
       </div>
  </div>
  )};


export default AnalyticsHero1;



