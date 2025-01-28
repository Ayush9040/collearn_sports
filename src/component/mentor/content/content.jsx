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
            Empower your passion for cricket coaching with a comprehensive 5-week program. From mastering batting, bowling, fielding, and wicket-keeping to incorporating data-driven analytics and injury prevention, this program prepares you to lead teams effectively. Gain mentorship and practical skills for a successful coaching career.
            </p>
          </div>

          <div className={style.company2}>
            {/* <img
              src={kadambaLogo}
              alt="Kadamba Logo"
              className={style.companyLogo2}
            /> */}

            <ul className={style.line2}>
              <li className={style.option}> <b>Duration:</b> 5 weeks (1-week bootcamp + 1-month mentorship)</li>
              <li className={style.option}> <b>Locations: </b>Bangalore & Gurgaon</li>
              <li className={style.option}> <b>Format:</b> Offline classes, practical sessions, and mentorship</li>
              <li className={style.option}> <b>Mentorship Opportunities:</b>  Collaborate with industry experts for one-on-one guidance.</li>
              <li className={style.option}> <b>Certification:</b> Earn recognition from top professionals and mentorship from cricket icons like Shikhar Dhawan.</li>
            </ul>
          </div>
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