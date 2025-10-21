import style from "./index.module.css";
import {
  Graph_Icon,
  Journal_Icon,
  Cricket_umpire_icon,
  NSDC,
  Skill_India,
  Calendar_Icon,
  Screen_Icon,
  Mentor_note_Icon,
  Clock_Icon,
} from "../../../images/images";
import { Pagination, Scrollbar, A11y } from "swiper/modules";
import { Swiper, SwiperSlide } from "swiper/react";
import icons from "../../../icons/icons";
import { useState } from "react";
import { Link } from "react-router-dom";
import bx_cricket_ball from '../../../assets/bx_cricket_ball.svg'
import carbon_event from '../../../assets/carbon_event.svg'
import lucide_mic_vocal from '../../../assets/lucide_mic_vocal.svg'
import fluent_camera from '../../../assets/fluent_camera.svg'
import lsicon_management from '../../../assets/lsicon_management.svg'
import home_d from '../../../assets/home_d.png'

const CareerPlan = () => {
  const CareerPlanContent = [
    {
      header: "Sports Analytics",
      headericon: Graph_Icon,
      week: "12 Weeks",
      date: "25th September",
      mode: "Live Instructor Led",
      month: "6 Month Mentorship",
      point1:
        "Learn live from Gaurav Sundararaman, team performance analyst at SRH.",
      point2: "Build connections with celebrity mentors.",
      // point3:
      //   "Receive personalized career advice to align your skills with in-demand sports analytics roles.",
      download:
        "https://drive.google.com/drive/folders/1hXYDte2PeWFuvtfhon0gdTOmeoGmD2SJ?usp=sharing",
      link: "/sportsanalytics",
    },
    {
      header: "Sports Journalism",
      headericon: Journal_Icon,
      week: "10 Weeks",
      date: "14th September",
      mode: "Live Instructor Led",
      month: "6 Month Mentorship",
      point1:
        "Learn live with sports presenter who has worked with KKR, Star Sports, Times Now.",
      point2:
        "Learn to craft match reports, feature stories and conduct interviews with live blogging.",
      // point3:
      //   "Build a successful career in journalism with our industry-focused training and dedicated career support.",
      download:
        "https://drive.google.com/drive/folders/1hJdfmR5Gov6YQ5oc_oBNLSkmfu_hriOR?usp=sharing",
      link: "/sportsjournalism",
    },
    {
      header: "Cricket Umpiring",
      headericon: Cricket_umpire_icon,
      week: "8 Weeks",
      date: "11th September",
      mode: "Live Instructor Led",
      month: "Immersion Program On field",
      point1:
        "Learn Live online from an International Cricket Umpire in Panel with Cricket Finland, Hyderabad Cricket Association, Cricket South Africa.",
      point2:
        "Deep dive into the technicality of 42 laws of cricket with interesting world class case studies and video examples.",
      // point3:
      //   "Full guidance on clearing national and international umpiring exams.",
      download:
        "https://drive.google.com/drive/folders/1C5c1v0To8Z2J2RbmJKLHyB43ElqwC-LV?usp=sharing",
      link: "/cricketumpiring",
    },
    {
      header: "Cricket Coach Education",
      headericon: bx_cricket_ball,
      week: "5 Days - on field",
      date: "01 February",
      mode: "Live Classes",
      month: "6 Month Mentorship",
      point1:
        "Learn to train your players effectively with drills and strategies that get results on the field.",
      point2:
        "Create a positive team environment where players work together and support each other for success.",
      // point3:
      //   "Learn how to prevent injuries and take care of your players health to ensure their long-term well-being.",
      download:
        "https://drive.google.com/drive/folders/1hjx_CWG4KfwWuG8valudoWcPYh0T2gBw?usp=sharing",
      link: "/cricketCoaching",
    },
    {
      header: "Sports Event management",
      headericon: carbon_event,
      week: "8 Weeks",
      date: "01 February",
      mode: "Live Instructor Led",
      month: "6 Month Mentorship",
      point1:
        "Get hands-on experience through simulated projects that mirror the challenges and triumphs of actual event management.",
      point2:
        "Learn the complete process of event planning and execution, from initial concept to post-event analysis.",
      // point3:
      //   "Develop strong leadership, coordination, and communication skills to effectively manage teams and stakeholders.",
      download:
        "https://drive.google.com/drive/folders/1C99GqcCCd_B1eY5FrZsGNqMvfw1vepSD?usp=sharing",
      link: "/eventManagement",
    },
    {
      header: "Sports Commentary",
      headericon: lucide_mic_vocal,
      week: "8 Weeks",
      date: "01 February",
      mode: "Live Instructor Led",
      month: "6 Month Mentorship",
      point1:
        "Develop your skills with hands-on experience through live commentaries, match analysis, and crafting compelling narratives.",
      point2:
        "Master the art of captivating commentary with clear, expressive, and professional delivery that keeps audiences engaged.",
      // point3:
      //   "Learn to dissect matches, research in-depth, and prepare insightful commentary scripts that elevate your analysis.",
      download:
        "https://drive.google.com/drive/folders/1f1b8ubPKIbB1efxU1UvtaAYzs8bM-Llt?usp=sharing",
      link: "/sportsCommentary",
    },
    {
      header: "Sports Social Media Management",
      headericon: fluent_camera,
      week: "8 Weeks",
      date: "01 February",
      mode: "Live Instructor Led",
      month: "6 Month Mentorship",
      point1:
        "Develop data-driven strategies tailored to your brand, audience, and chosen platforms to build a powerful social media presence.",
      point2:
        "Create captivating content (posts, reels, videos) that engages your audience and drives meaningful results.",
      // point3:
      //   "Use data analytics to track your progress, identify trends, and refine your campaigns for maximum impact.",
      download:
        "https://drive.google.com/drive/folders/15kneBwrClMtjrdKHfrw5AQsjIZjgwPTd?usp=sharing",
      link: "/socialMedia",
    },
    // {
    //   header: "Sports Commentary",
    //   headericon: Journal_Icon,
    //   week: "8 Weeks",
    //   date: "01 February",
    //   mode: "Live Instructor Led",
    //   month: "6 Month Mentorship",
    //   point1:
    //     "Develop your skills with hands-on experience through live commentaries, match analysis, and crafting compelling narratives.",
    //   point2:
    //     "Master the art of captivating commentary with clear, expressive, and professional delivery that keeps audiences engaged.",
    //   // point3:
    //   //   "Learn to dissect matches, research in-depth, and prepare insightful commentary scripts that elevate your analysis.",
    //   download:
    //     "https://drive.google.com/drive/folders/1f1b8ubPKIbB1efxU1UvtaAYzs8bM-Llt?usp=sharing",
    //   link: "/sportsCommentary",
    // },
    {
      header: "Integrated Sports Management",
      headericon: lsicon_management,
      week: "20 Weeks",
      date: "01 February",
      mode: "Live Instructor Led",
      month: "6 Month Mentorship",
      point1:
        "Gain practical exposure by managing real-life sports events and working on live case studies.",
      point2:
        "Engage in interactive modules and assignments designed to simulate real-world sports management scenarios.",
      // point3:
      //   "Build a professional portfolio and gain mentorship to launch a successful career in sports management.",
      download:
        "https://drive.google.com/drive/folders/1qwwj0bGYad0_9LMsc1_TUTWQA_tkV02x",
      link: "/integrateSportsManagement",
    },
  ];
  const [showmore, setshowmore] = useState(false);
  return (
    <div className={style.CareerPlan_Container}>

<div className={style.Certification_component}>
        <div className={style.Certification}>
          <div className={style.Certification_Container}>
            <div className={style.Certification_header}>
              <img src={NSDC} alt="NSDC" loading="lazy" />
              <div className={style.vertical_line}></div>
              <img src={Skill_India} alt="Skill_India" loading="lazy" />
            </div>
            <div className={style.Certification_body}>
              <h4>NSDC-Recognized Certification</h4>
              <p>
                Our programs are recognized by the National Skill Development
                Corporation, a PPP under the Ministry of Skill Development and
                Entrepreneurship of the Government of India. You will receive a
                certificate co-branded by NSDC and Skill India on successful
                completion.
              </p>
            </div>
          </div>
          <p className={style.Certification_para}>
            Our programs are recognized by the National Skill Development
            Corporation, a PPP under the Ministry of Skill Development and
            Entrepreneurship of the Government of India. You will receive a
            certificate co-branded by NSDC and Skill India on successful
            completion.
          </p>
        </div>
      </div>


      <div style={{ position: 'relative'}}>
      <div className={style.header_box}>
        <h5>Learn. Develop. Succeed.</h5>
        <h4>
          Launch Your New Career{" "}
          <span className={style.Bluetext_span}>in 6 Months or Less</span>
        </h4>
      </div>
      <div className={style.divStyle}></div>
      <Swiper
        className={style.CareerPlan_Cards}
        modules={[Pagination, Scrollbar, A11y]}
        loop={true}
        scrollbar={{ draggable: true }}
        spaceBetween={20}
        draggable={true}
        speed={1000}
        navigation={{
          nextEl: `.${style.swiperButtonNext}`,
          prevEl: `.${style.swiperButtonPrev}`,
        }}
        pagination={{
          clickable: true,
          el: `.${style.customPagination}`,
          type: "bullets",
        }}
        breakpoints={{
          1430: { slidesPerView: 3, slidesPerGroup: 3 },
          1015: { slidesPerView: 2, slidesPerGroup: 2, centeredSlides: false },
          350: { slidesPerView: 1, slidesPerGroup: 1, centeredSlides: true },
        }}
        style={{ "--swiper-scrollbar-size": "0px", display: "none !important" }}
      >
        {CareerPlanContent.map((content, index) => (
          <SwiperSlide key={index} className={style.CareerPlanCard}>
            <div className={style.CareerPlanCard_header}>
              <img src={content.headericon} loading="lazy" alt="loading..." />
              <h5>{content.header}</h5>
            </div>
            <div className={style.CareerPlanCard_schedule}>
              <div className={style.CareerPlanCard_schedule_item}>
                <img src={Clock_Icon} loading="lazy" alt="loading..." />
                <h5>{content.week}</h5>
              </div>
              <div className={style.CareerPlanCard_schedule_item}>
                <img src={Calendar_Icon} loading="lazy" alt="loading..." />
                <h5>{content.date}</h5>
              </div>
              <div className={style.CareerPlanCard_schedule_item}>
                <img src={Screen_Icon} loading="lazy" alt="loading..." />
                <h5>{content.mode}</h5>
              </div>
              <div className={style.CareerPlanCard_schedule_item}>
                <img src={Mentor_note_Icon} loading="lazy" alt="loading..." />
                <h5>{content.month}</h5>
              </div>
            </div>
            <div
              className={
                showmore
                  ? [style.CareerPlanCard_points, style.showmoreClass].join(" ")
                  : [style.CareerPlanCard_points, style.showlessClass].join(" ")
              }
            >
              <h5 className={style.CareerPlanCard_point}>
                <span> </span>
                {content.point1}
              </h5>
              <h5 className={style.CareerPlanCard_point}>
                <span></span>
                {content.point2}
              </h5>
              {/* <h5 className={style.CareerPlanCard_point}>
                <span></span>
                {content.point3}
              </h5> */}
            </div>
            <div className={style.wrapper_download}>
              <div className={style.CareerPlanCard_learn_button} style={{ background: '#02347D'}}>
                <p>
                  {" "}
                  <a
                    style={{ textDecoration: "none", color: "#fff" }}
                    href={content.download}
                    target="_blank"
                    onClick={() => {
    window.dataLayer = window.dataLayer || [];
    window.dataLayer.push({
      event: "Download brochure",
      lead_source: "Jio star",
    });
  }}
                  >
                    Download Brochure{" "}
                  </a>{" "}
                </p>
                <img src={home_d} alt="" style={{ width: '18px', height: '18px'}} />
              </div>
              {/* {!showmore ?  */}
              <div className={style.CareerPlanCard_learn_button}>
                <p>
                  <Link
                    style={{ textDecoration: "none", color: "#02347D" }}
                    to={content.link}
                  >
                    Learn More
                  </Link>{" "}
                </p>
                {icons.ArrowRightIcon}
              </div>
              {/* // <div className={style.CareerPlanCard_learn_button} onClick={(e)=>setshowmore(!setshowmore)}><p>Learn Less </p>{icons.ArrowRightIcon}</div> */}
              {/* // } */}
            </div>
          </SwiperSlide>
        ))}
      </Swiper>
      <div className={`swiper-pagination ${style.customPagination}`}></div>
      <div className={`${style.buttonArrangment}`}>
        <div className={`${style.buttonSwiper}`}>
          <div className={`swiper-button-prev ${style.swiperButtonPrev}`}></div>
          <div className={`swiper-button-next ${style.swiperButtonNext}`}></div>
        </div>
      </div>
      </div>

      
    </div>
  );
};

export default CareerPlan;
