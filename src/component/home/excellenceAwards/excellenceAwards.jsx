import style from "./index.module.css";
import {
  Entrepreneur,
  GoogleBlog,
  BWEducation,
  EconamicTimes,
  Inc42,
  HerZinDagi,
  BusinessToday,
  CriketGraph,
  googleSTR,
  NSRCL,
  GSSCV,
  infosysSpringboard,
  NSDC,
  pravartak,
} from "../../../images/images";

import brand1 from "../../../assets/Recognized Excellence/image 31.png";
import brand2 from "../../../assets/Recognized Excellence/image 32.png";
import brand3 from "../../../assets/Recognized Excellence/image 33.png";
import brand4 from "../../../assets/Recognized Excellence/image 34.png";
import brand5 from "../../../assets/Recognized Excellence/image 35.png";
import brand6 from "../../../assets/Recognized Excellence/image 36.png";
import brand7 from "../../../assets/Recognized Excellence/image 37.png";
import brand8 from "../../../assets/Recognized Excellence/inc42-logo-0AB03663A0-seeklogo.com 1.png";

const ExcellenceAwards = () => {
  const topRowCards = [
    {
      img: googleSTR,
      detail:
        "Selected by Google for Startups as one of the top 20 female founders.",
    },
    {
      img: NSRCL,
      detail: "Top Performer of NSRCEL Women Startup Program 2024",
    },
    {
      img: GSSCV,
      detail: "Gujarat Sports Startup Conclave Winner",
    },
    {
      img: infosysSpringboard,
      detail:
        "Partnered with Infosys Springboard for launching Sports Internship Program",
    },
    {
      img: NSDC,
      detail:
        "Accredited by NSDC Ministry of Skill Development and Entrepreneurship of the Government of India",
    },
    {
      img: pravartak,
      detail:
        "CoLLearn and IITM Pravartak joined forces to launch a Sports Management Program",
    },
  ];

  const AwardProviderLogo = [
    Entrepreneur,
    GoogleBlog,
    BWEducation,
    EconamicTimes,
    Inc42,
    HerZinDagi,
    BusinessToday,
    CriketGraph,
  ];

  return (
    <div className="ExcellenceAwards">
      <h5>Awarded for Innovation and Impact</h5>
      <h4>
        Recognized <span className={style.color_unique}>Excellence</span>
      </h4>
      <div className={style.divStyle}></div>

      <>
        <div className={"container"}>
          {topRowCards.map((data, index) => (
            <div className={"ExcellenceAwards_card"} key={index}>
              <img src={data.img} loading="lazy" alt="CompanyLogo" />
              <p className="line-clamp-2">{data.detail}</p>
            </div>
          ))}
        </div>
      </>

      {/* <div className={style.AwardProviderLogo}>
        {AwardProviderLogo.map((logo, index) => (
          <img 
            src={logo} 
            alt='loading' 
            loading='lazy' 
            key={index} 
            className={style[`col${index + 1}`]}
          />
        ))}
      </div> */}

      <>
        <section className="ExcellenceBrand">
          <a
            target="_blank"
            href="https://www.entrepreneur.com/en-in/news-and-trends/google-to-empower-20-women-founded-startups/436535"
          >
            <img src={brand3} />
          </a>
          <a
            target="_blank"
            href="https://blog.google/intl/en-in/accelerating-women-led-startups-in-their-growth-journeys/"
          >
            <img src={brand7} />
          </a>
          <a
            target="_blank"
            href="https://bweducation.com/article/collearn-partners-with-officiating-collective-413306"
          >
            <img src={brand2} />
          </a>
          <a
            target="_blank"
            href="https://economictimes.indiatimes.com/tech/startups/first-cohort-of-google-for-startups-accelerator-for-indian-women-founders-concludes/articleshow/98482691.cms?from=mdr"
          >
            <img src={brand6} />
          </a>
          <a
            target="_blank"
            href="https://inc42.com/buzz/20-indian-startups-made-to-googles-women-focused-accelerator-program/"
          >
            <img src={brand8} />
          </a>
          <a
            target="_blank"
            href="https://www.herzindagi.com/hindi/inspiration/herzindagi-womenpreneur-awards-2023-srishty-jain-founder-of-collearn-education-article-223774"
          >
            <img src={brand4} />
          </a>
          <a
            target="_blank"
            href="https://www.businesstoday.in/latest/corporate/story/google-amazon-ramp-up-start-up-accelerator-programmes-for-indias-women-founders-372618-2023-03-08"
          >
            <img src={brand1} />
          </a>
          <a
            target="_blank"
            href="https://cricketgraph.com/collearn-fosters-a-partnership-with-australias-officiating-collective/"
          >
            <img src={brand5} />
          </a>
        </section>
      </>
    </div>
  );
};

export default ExcellenceAwards;
