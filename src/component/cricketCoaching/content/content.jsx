import style from "./index.module.css";
import ludimosLogo from "../../../assets/ludimosLogo.svg";
import kadambaLogo from "../../../assets/KadambaLogo.svg";
import content_img from "../../../assets/content_img.png";
import about_cricket from '../../../assets/about_cricket.png'

const Content1 = () => {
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
            <button className={style.getStartedButton}>Get Started</button>
            <button className={style.downloadButton}><a
            href="https://drive.google.com/drive/folders/1hjx_CWG4KfwWuG8valudoWcPYh0T2gBw?usp=sharing"
            target="_blank"
            className={"downloadBrochure"}>Download Brochure</a></button>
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