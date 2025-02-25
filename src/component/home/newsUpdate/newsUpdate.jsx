import style from "./index.module.css";
import { Newsperson, News1, News2, News3, News4 } from "../../../images/images";
import { Link } from "react-router-dom";
import CL_1 from "../../../assets/CL_1.png";
import SJ_1 from "../../../assets/SJ_1.jpg";
import ArticleImg from "../../../assets/NSDC Article.png";
import infosysImg from "../../../assets/Infosysspringboard.png";
const NewsUpdate = () => {
  const NewsUpdateData = {
    event: "News Update",
    header:
      "NSDC in collaboration with CoLLearn and Shikhar Dhawan’s DA One Sports to upskill cricket coaches across India",
    // topic: "Funds will be used for scaling the business and adding new courses",
    butonname: "Read Article",
    introimg: Newsperson,
  };
  const RecentNews = [
    {
      link: "https://www.linkedin.com/posts/infosys-springboard_sportsinternship-sportstech-infosysspringboard-activity-7282370518643589120-caiu?utm_source=share&utm_medium=member_desktop",
      img: infosysImg,
      news: "Infosys Springboard, in collaboration with CoLLearn, presents an exciting...",
    },
    {
      link: "https://thebridge.in/sports-market/gujarat-sports-startup-conclave-sports-ed-platform-collearn-10-lacs-pitchbook-competition-45163",
      img: News1,
      news: "Sports-ed platform CoLLearn bags top prize at Pitchbook Competition",
    },
    {
      link: "https://www.herzindagi.com/hindi/inspiration/herzindagi-womenpreneur-awards-2023-srishty-jain-founder-of-collearn-education-article-223774",
      img: News2,
      news: "Srishty Jain makes teaching and learning skills special, An unprecede... ",
    },

    {
      link: "https://yourstory.com/2023/03/google-announces-first-cohort-women-founders-india",
      img: SJ_1,
      news: "Google concludes first cohort of Indian women founder accelerator",
    },
  ];
  const handleNewsUpdate = () => {
    window.open(
      "https://www.apnnews.com/nsdc-in-collaboration-with-collearn-and-shikhar-dhawans-da-one-sports-to-upskill-cricket-coaches-across-india/",
      "new"
    );
  };
  return (
    <div className={style.NewsUpdate}>
      <p className={style.NewsUpdate_para}>In the News</p>
      <h4 className={style.NewsUpdate_header}>
        Hot Off <span className={style.color_unique}>The Press</span>{" "}
      </h4>
      <div className={style.divStyle}></div>

      <div className={style.NewsUpdate_recent_Layout}>
        <div className={style.NewsUpdate_recent}>
          <div className={style.NewsUpdate_recent_body}>
            <p className={style.NewsUpdate_recent_live}>
              <span></span>
              {NewsUpdateData.event}
            </p>
            <h4>{NewsUpdateData.header}</h4>
            {/* <p className={style.NewsUpdate_recent_topic}>
              {NewsUpdateData.topic}
            </p> */}
            <button
              className={style.ReadArticle_btn}
              onClick={handleNewsUpdate}
            >
              {NewsUpdateData.butonname}
            </button>
          </div>

          <div className={style.ArticleImg}>
            {/* <button className={style.ReadArticle_btn_2}>
              {NewsUpdateData.butonname}
            </button> */}
            <img src={ArticleImg} alt="Article image" loading="lazy" />
          </div>
        </div>
      </div>

      <div className={style.NewsUpdate_Cards_parent}>
        <div className={style.NewsUpdate_Cards}>
          {RecentNews.map((data, index) => (
            <Link
              to={data.link}
              target="_blank"
              style={{ textDecoration: "none", color: "#000" }}
            >
              <div className={style.NewsUpdate_Card} key={index}>
                <div className={style.NewsUpdate_Card_Pic}>
                  <img
                    src={data.img}
                    loading="lazy"
                    alt="Gaurav_Sundararaman"
                  />
                </div>
                <div className={style.NewsUpdate_Card_News}>
                  <p>{data.news}</p>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
};
export default NewsUpdate;
