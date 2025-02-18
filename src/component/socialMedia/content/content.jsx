import style from "./index.module.css";
import ludimosLogo from "../../../assets/ludimosLogo.svg";
import kadambaLogo from "../../../assets/KadambaLogo.svg";
import content_img from "../../../assets/content_img.png";
import fistoSports from '../../../assets/fistoSports.png'
import logo_sc from '../../../assets/logo_sc.jpg'
import ting_1 from '../../../assets/ting_1.png'

const Content1 = () => {
  return (
    <div className={style.fullcontentLayout}>
      <h3 className={style.subtitle}>Hands-on experience with top companies</h3>
      <h1 className={style.title}>Real Projects, Real Experience</h1>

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
              src={ting_1}
              alt="Ludimos Logo"
              className={style.companyLogo1}
            />

            <p className={style.line1}>
              
            <strong>Ting</strong> is a fully integrated digital and creative agency offering services like digital marketing, website design and development, branding, ATL, BTL, videography and more. In sports, their clientele includes Rajasthan Royals, SunRisers Hyderabad, Mumbai City FC, Channaiyan FC, Odisha FC, Puneri Paltan, UTT, etc. They are certified as a Great Place To Work in 2022-23.  
              <br></br><br></br>
              Students will get an opportunity to work on a certified LIVE-Project with Ting, which can be converted into a full time internship/job.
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
            <button className={style.getStartedButton}>Get Started</button>
            <button className={style.downloadButton}>
              <a 
              href="https://drive.google.com/drive/folders/15kneBwrClMtjrdKHfrw5AQsjIZjgwPTd" target="_blank" className={"downloadBrochure"}>Download Brochure</a></button>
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