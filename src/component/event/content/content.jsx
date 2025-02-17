import style from "./index.module.css";
import ludimosLogo from "../../../assets/ludimosLogo.svg";
import kadambaLogo from "../../../assets/KadambaLogo.svg";
import content_img from "../../../assets/content_img.png";
import fistoSports from "../../../assets/fistoSports.png";
import logo_sc from "../../../assets/logo_sc.jpg";
import logo_real from "../../../assets/logo_real.png";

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
              src={logo_real}
              alt="Ludimos Logo"
              className={style.companyLogo1}
            />

            <p className={style.line1}>
              <strong>A1 Sports World</strong> (formerly Futstart Experience
              Private Limited) focuses on identifying and nurturing young sports
              talent to create athletes for the global stage. The company blends
              athlete development with commercial opportunities, promoting
              sustainable careers in sports through a balanced and innovative
              approach. With expertise spanning major international events and
              grassroots programs, A1 Sports World is committed to shaping
              future champions. Students will have the opportunity to
              collaborate on projects with this company, gaining valuable
              hands-on experience in the sports industry.
              <br></br>
              <br></br>
              {/* Get a unique opportunity to showcase your skills and be part of India's sports revolution! */}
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
              {" "}
              <a
                href="https://drive.google.com/drive/folders/1C99GqcCCd_B1eY5FrZsGNqMvfw1vepSD?usp=sharing"
                target="_blank"
                className={"downloadBrochure"}
              >
                Download Brochure
              </a>
            </button>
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
