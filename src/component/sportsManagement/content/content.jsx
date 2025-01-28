import style from "./index.module.css";
import ludimosLogo from "../../../assets/ludimosLogo.svg";
import kadambaLogo from "../../../assets/KadambaLogo.svg";
import content_img from "../../../assets/content_img.png";
import fistoSports from '../../../assets/fistoSports.png'
import CU_logo from '../../../assets/CU_logo.png'
import IIT_1 from '../../../assets/IIT_1.png'

const Content1 = () => {
  return (
    <div className={style.fullcontentLayout}>
      <h3 className={style.subtitle}>Hands-on experience with top companies</h3>
      <h1 className={style.title}>On-field Matches, Real Decisions</h1>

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
              src={IIT_1}
              alt="Ludimos Logo"
              className={style.companyLogo1}
            />

            <p className={style.line1}>
              
            Immersion Program at <strong>IITM</strong>. Indian Institute of Technology Madras (IIT Madras), India’s top-ranked institute renowned for excellence in education, research, and innovation.
              <br></br><br></br>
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
            <button className={style.getStartedButton}>Get Started</button>
            <button className={style.downloadButton}>Download Brochure</button>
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