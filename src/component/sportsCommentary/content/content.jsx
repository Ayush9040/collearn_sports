import style from "./index.module.css";
import ludimosLogo from "../../../assets/ludimosLogo.svg";
import kadambaLogo from "../../../assets/KadambaLogo.svg";
import content_img from "../../../assets/content_img.png";
import fistoSports from '../../../assets/fistoSports.png'
import logo_sc from '../../../assets/logo_sc.jpg'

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
              src={logo_sc}
              alt="Ludimos Logo"
              className={style.companyLogo1}
            />

            <p className={style.line1}>
              
            <strong>SportVot</strong> is an Indian Sports platform where you can watch local match live streams, highlights and emerging athletes of India. This is made possible with SportVot's unique media technology to make local sports streaming more easy, cheap and accessible to the sports ecosystem, called the SportVot Broadcasting Suite.  
              <br></br><br></br>
              Get a unique opportunity to showcase your skills and be part of India's sports revolution!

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