import { useEffect, useRef, useState } from "react";
import styles from "./index.module.css";
import LeftArrow from "../../../assets/left_arrow.svg";
import RightArrow from "../../../assets/right_arrow.svg";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Pagination } from "swiper/modules";
import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";

import LinkedinPicture from "../../../assets/linkedin_logo.png";
import Bhavya from "../../../assets/Bhavya Nailwal.jpg"
import Remesh from "../../../assets/Remesh R Krishnan -  MCA, CSA.jpg"
import HariPrasadDevendran from "../../../assets/HariPrasad.jpg"
import AmeyKulkkarni from "../../../assets/Amey.jpg"
import SayemHosen from "../../../assets/Sayem Hossen.jpg";
import Neerav from "../../../assets/Neerav Wadhwani.jpg"
import OkechukwuJamal from "../../../assets/Okechukwu Jamal_Linkedin.png"
import Allen from "../../../assets/Allen James.jpg"

import {
  Deep_Gadhia,
  Pranav_Khandale,
  Vigneshram,
  AswathGanesh,
  ShashankRamesh,
  Vinay,
  SahilMathur,
  ApurvEkansh,
  Omkar,
  Srijay,
  Shahid,
  Aniket,
  Zeerak,
  HariPrasad,
  Amey,
  Nikhil,
  AshishSagar,
  Rohan,
  Sudharshan,
  Ankit,
  Akshay,
  Lovekush,
  Nakul,
  Junaid_Ahmed,
} from "../../../images/images";
const testimonials = [
  {
    name: "Bhavya Nailwal",
    // title: "Kadamba Technologies, Sports Analyst",
    feedback:
      "Excellent learning expereince CoLLearn sriharsha kuchimanchi. First out of ground learning experience.",
    linkedin: "LinkedIn",
    linkedinURL: "https://www.linkedin.com/posts/bhavya-nailwal-6936b573_excellent-learning-expereince-collearn-sriharsha-activity-6845015957337841664-b2F_/",
    profilePic: Bhavya,
    linkedinPic: LinkedinPicture,
  },
  {
    name: "Remesh Krishnan",
    // title: "Kadamba Technologies, Sports Analyst",
    feedback:
      "Thank you CoLLearn sriharsha kuchimanchi for getting opportunity to learn more about cricket umpiring.Let's start dreaming to catch our passion",
    linkedin: "LinkedIn",
    linkedinURL: "https://www.linkedin.com/posts/remesh-radha-krishnan-b2700716_happy-to-share-the-another-interest-and-passionate-activity-7188224942411313153-wRK5?utm_source=share&utm_medium=member_desktop&rcm=ACoAADmRAR8Bg7l8CEx8X5c32erke6odAztV1GM",
    profilePic: Remesh,
    linkedinPic: LinkedinPicture,
  },
  {
    name: "Aniket Shinde",
    // title: "Kadamba Technologies, Sports Analyst",
    feedback:
      "The last few weeks have been an inspiration and a massive awakening for me as I experienced the use of data and analytics in Sports. Having played competitive cricket, I was curious to know more about the role of analytics in sports. Gaurav Sundararaman, Senior Data Analyst, ESPN along with CoLLearn, Srishty Jain, CFA, CAIA imparted an exceptional program which introduced the best in class analytics and techniques used in modern day sports. Worked on several projects which ranged from Strategizing Chennai Super Kings (CSK) Kings 2021 IPL comeback strategy, identifying the GOAT in Tennis - Roger Federer - Rafael Nadal - Novak Djokovic and executing some sharp video analytics in soccer. And it didn't end there, got a real low down of how data is used by Indian Cricket Team, Indian Premier League, through some fascinating case studies.",
    linkedin: "LinkedIn",
    linkedinURL: "https://www.linkedin.com/posts/aaniketshinde_sportsanalytics-cricket-tennis-activity-6759252841279438848-tXf8/",
    profilePic: Aniket,
    linkedinPic: LinkedinPicture,
  },
  {
    name: "Zeerak Mehdi",
    // title: "Kadamba Technologies, Sports Analyst",
    feedback:
      "For people interested in sports analytics careers in India, do check out CoLLearn's Sports Analytics with Gaurav Sundararaman. A really great course if you want an insight into the inner workings of this industry. The sessions were great and informative, and the assignments were a hoot and a half!",
    linkedin: "LinkedIn",
    linkedinURL: "https://www.linkedin.com/posts/zeerak-mehdi-ab6a9134_for-people-interested-in-sports-analytics-activity-6807209943029153792-5it6/",
    profilePic: Zeerak,
    linkedinPic: LinkedinPicture,
  },
  {
    name: "Hari Prasad Devendran",
    // title: "Kadamba Technologies, Sports Analyst",
    feedback:
      "I had a very good learning experience in Sports Analytics offered by CoLLearn. I liked the way the course was structured with interesting exercises and assignments. I have gained a lot of insights about Sports Analytics and different avenues in the field and the state of the field in India. Gaurav Sundararaman made every session very interactive and lively.",
    linkedin: "LinkedIn",
    linkedinURL: "https://www.linkedin.com/posts/hari-prasad-devendran-ba5131112_i-had-a-very-good-learning-experience-in-activity-6758344850455846912-oX8m/",
    profilePic: HariPrasadDevendran,
    linkedinPic: LinkedinPicture,
  },
  {
    name: "Amey Kulkarni",
    // title: "Kadamba Technologies, Sports Analyst",
    feedback:
      "CoLLearn It was a great course about sports analytics learnt a lot of new things from Gaurav Sundararaman about sports data and how to use it effectively not only by just looking at it but also how to dig deep into it. It was also great to hear different experiences from him and how to deal with the problems and situations in the sports industry.",
    linkedin: "LinkedIn",
    linkedinURL: "https://www.linkedin.com/posts/amey-kulkarni-786a5016b_collearn-it-was-a-great-course-about-sports-activity-6744285017045901312-iBx3/",
    profilePic: AmeyKulkkarni,
    linkedinPic: LinkedinPicture,
  },
    {
      name: "Vigneshram S",
      // title: "Team Manager, Raigad Royals",
      feedback:
        "🌟 Thrilled to announce my completion of the Sports Analytics course conducted by Srishty Jain and the entire CoLLearn team ,  under the invaluable guidance of Gaurav Sundararaman.Throughout the course, I worked on hands on projects in cricket, football, and tennis, collaborating with two renowned industry companies to gain practical experience.",
      linkedin: "LinkedIn",
      linkedinURL:
        "https://www.linkedin.com/posts/vigneshram-s-4003a0203_sports-analytics-certification-activity-7172931073595625472-MPa4?utm_source=share&utm_medium=member_desktop",
      profilePic: Vigneshram,
      linkedinPic: LinkedinPicture,
    },
    {
      name: "Pranav Khandale",
      // title: "Team Manager - Raigad Royals",
      feedback:
        "Last few months have been pretty exciting with CoLLearn, Thanks to Gaurav Sundararaman and Roshan Shetty I got a complete different perspective over sports. After a long time I felt that i had taken a right decisions to enrol for the Sports Analysis and Sports Commentary courses. Don't know how far would i go, but trust me this has been an excellent start to a new career. ",
      linkedin: "LinkedIn",
      profilePic: Pranav_Khandale,
      linkedinURL:
        "https://www.linkedin.com/posts/pranav-khandale-22167213_last-few-months-have-been-pretty-exciting-activity-6778339853491855360-r6ym",
      linkedinPic: LinkedinPicture,
    },
    {
      name: "Deep Gadhia",
      // title: "Editorial Analyst - ESPN",
      feedback:
        "I’m delighted to share that I’m starting a new position as an Editorial Analyst at Disney Star and ESPN Cricinfo! Looking forward to the exciting opportunities ahead and working with the wonderful team. Would like to thank Gaurav Sundararaman, Srishty Jain and CoLLearn for this opportunity and the constant guidance throughout. Really grateful to them! ",
      linkedin: "LinkedIn",
      profilePic: Deep_Gadhia,
      linkedinURL: "https://www.linkedin.com/in/deep-gadhia/",
      linkedinPic: LinkedinPicture,
    },
    {
      name: "Sayem Hosen",
      // title: "Professional Cricket Coach",
      feedback:
        "Just finished a course on Sports Analytics with Gaurav Sundararaman by CoLLearn. I really appreciate Gaurav Sundararaman  to incorporate most of the topics and explain in such an organized and simple manner. As Cricket Coach I just understand Cricket Analysis.  Even as a person with no prior analytical knowledge of other Sports like : Football, Tennis, Table Tennis, Hockey & Other Sports , it was really comfortable for me to follow each of the Classes. I generally enjoyed the course and I think that it's a good option to start working Sports Data Analytics. I would recommend the course to everyone who wants to grasp basic to intermediate level skill in Sports Analytics I'd like to thank Srishty Jain, CFA, CAIA for arranging this amazing course. Looking forward to use everything that I've learnt from the course. All the best CoLLearn",
      linkedin: "LinkedIn",
      linkedinURL:"https://www.linkedin.com/posts/sayem-hosen-61065b17_sports-analytics-activity-6807361475615846400-OLwf?utm_source=share&utm_medium=member_desktop",
      profilePic: SayemHosen,
      linkedinPic: LinkedinPicture,
    },
    {
      name: "Okechukwu Jamal",
      // title: "Nigeria Cricket Federation, Team Performance Analyst",
      feedback:
        "We don’t stop learning!! Finally got certified as a Sport Analyts by CoLLearn under the guidance and mentorship of Gaurav Sundararaman. I have always wanted to tow the line of Sport Performance analysis but didn’t know how to go about it until I came in contact with Mrs. Srishty Jain who encouraged me to partake in the course and trust me I didn’t regret one bit. Thank you Gaurav Sundararaman for the wonderful lectures and hands on project that put us all on our feet. And also to CoLLearn, thank you so much for bringing this course close to me. Indeed their is no distance in learning.",
      linkedin: "LinkedIn",
      linkedinURL: "https://www.linkedin.com/posts/okechukwu-jamal-onwudiwe-471828182_we-dont-stop-learning-finally-got-certified-activity-7094768914626191360-I9E3?utm_source=share&utm_medium=member_desktop",
      profilePic: OkechukwuJamal,
      linkedinPic: LinkedinPicture,
    },
    {
      name: "Junaid Ahmed",
      // title: "Nigeria Cricket Federation, Team Performance Analyst",
      feedback:
        "An early morning call from Srishty Jain on 7th Sept gave me a chance to step into something I’m truly passionate about. In just 30 days, I’ve had the honor of calling 2 junior national finals, 3 semi-finals, and 32 other matches. Today, I had the privilege of lending my voice to the prestigious 77th Santosh Trophy, a legacy of Indian football since 1941. Thank you, Srishty Jain and CoLLearn, for making this incredible journey possible!",
      linkedin: "LinkedIn",
      linkedinURL: "https://www.linkedin.com/posts/junaid-ahmed-4ba85613a_an-early-morning-call-on-7th-sept-from-srishty-activity-7116663271264325633-Ys3z?utm_source=share&utm_medium=member_desktop",
      profilePic: Junaid_Ahmed,
      linkedinPic: LinkedinPicture,
    },
    {
      name: "Nirav Wadhwani",
      // title: "Nigeria Cricket Federation, Team Performance Analyst",
      feedback:
        "CoLLearn is a platform connecting 1000s of students and professionals with India's expanding sports industry. It's a one-stop shop for exploring niche sports careers, offering resources and a like-minded community",
      linkedin: "LinkedIn",
      linkedinURL: "https://www.linkedin.com/in/nirav-wadhwani-10398217a/",
      profilePic: Neerav,
      linkedinPic: LinkedinPicture,
    },
    {
      name: "Allen James",
      // title: "Nigeria Cricket Federation, Team Performance Analyst",
      feedback:
        "Since my first gig in Jan’24 last year with the IDFC Deaf Women’s T10 League, I’ve covered multiple local tournaments (>10)( cricket, football). Covered the Rugby Nationals held in Pune last year. And right now I’ve just landed in Uttarakhand for the 38th National Games organised by the Ministry of Youth Affairs and Sports. I’m with the Rugby team as a commentator for their games. Will be starting on the 29th January.",
      linkedin: "LinkedIn",
      linkedinURL: "https://www.linkedin.com/in/allen-james-524a27216/",
      profilePic: Allen,
      linkedinPic: LinkedinPicture,
    },

  // {
  //   name: "A Navateja Reddy",
  //   title: "Kadamba Technologies, Sports Analyst",
  //   feedback:
  //     "I received a lot of guidance in this course on Sports Analysis, which I'm striving to comprehend at work. For my findings to be more insightful, they also made me aware of several crucial factors I need to take into account and a framework I should follow when studying the sports industry. The finest part of the course is the assignment where you get to comprehend the precise scenario in Sports Analysis and it made me feel thrilled. All insights about the sector were provided with practical examples. The mentorship and Job Opportunities Provided by them are excellent I would like to personally thank my Mentor Gaurav Sundararaman for effectively directing me and Srishty Jain for guiding me through Job opportunities and network formation in the sports industry.",
  //   linkedin: "LinkedIn",
  //   linkedinURL: "https://www.linkedin.com/in/anavatejareddy/",
  //   profilePic: ANavatejaReddy,
  //   linkedinPic: LinkedinPicture,
  // },
  // {
  //   name: "Gaurav Shinkar",
  //   title: "Rise Worldwide, Senior Data Analyst",
  //   feedback:
  //     "I am glad to share that I have successfully completed the course on Sports Analytics under the guidance of Gaurav Sundararaman, Senior Data Analyst at ESPN. This comprehensive course was designed to provide in-depth knowledge of the sports industry, focusing on key analytical frameworks and crucial factors to consider when studying the field. The assignments were structured to replicate real-world scenarios, enabling me to gain practical insights into Sports Analytics, which made the learning process thrilling and enriching.The mentorship provided was exceptional, and I am especially thankful to Gaurav Sundararaman for his expertise and Srishty Jain for her guidance in exploring job opportunities and building a professional network in the sports industry. This course has enhanced my skills and prepared me for better opportunities in this field.",
  //   linkedin: "LinkedIn",
  //   linkedinURL: "https://www.linkedin.com/in/gauravshinkar/",
  //   profilePic: GauravShinkar,
  //   linkedinPic: LinkedinPicture,
  // },
  // {
  //   name: "Okechukwu Jamal",
  //   title: "Nigeria Cricket Federation, Team Performance Analyst",
  //   feedback:
  //     "Finally, I am thrilled to share that I got certified as a Sports Analyst by Collearn under the guidance and mentorship of Gaurav Sundararaman. This certification has been a significant milestone in my journey, as I have always aspired to pursue a career in sports analytics. The course provided me with in-depth knowledge of analytical frameworks, the crucial factors influencing the sports industry, and practical applications to solve real-world problems.Gaurav Sundararaman’s mentorship has been invaluable in enhancing my skills and understanding of this dynamic field. Additionally, I would like to thank Collearn for offering this structured program that not only enriched my knowledge but also provided networking and growth opportunities. This achievement motivates me to further explore and excel in the sports analytics domain.",
  //   linkedin: "LinkedIn",
  //   linkedinURL: "https://www.linkedin.com/in/okechukwujamal/",
  //   profilePic: OkechukwuJamal,
  //   linkedinPic: LinkedinPicture,
  // },

  // {
  //   name: "Tanvi Takane",
  //   title: "Kolhapur Tuskers, Sports Analyst",
  //   feedback:
  //     "Excited to share my Cricket Analysis course completion certificate! All ready to use data-driven insights to fuel my passion for the game.",
  //   linkedin: "LinkedIn",
  //   profilePic: TanviTakane,
  //   linkedinPic: LinkedinPicture,
  // },
  // {
  //   name: "Riddhi Kandoli",
  //   title: "Transnational Institute of Sports and Management",
  //   feedback:
  //     "I would like to share my learning experience with Collearn. The sessions were informative and engaging, with a focus on the practical applications of sports analytics.",
  //   linkedin: "LinkedIn",
  //   profilePic: RiddhiKandoli,
  //   linkedinPic: LinkedinPicture,
  // },
  // {
  //   name: "Pratik Dash",
  //   title: "Sports Analyst",
  //   feedback:
  //     "2002: Sourav Ganguly waved his T-shirt from Lord’s balcony as Yuvraj Kaif and Yuvraj Singh scored match-breaking innings and helped India clinch the series against England.",
  //   linkedin: "LinkedIn",
  //   profilePic: PratikDash,
  //   linkedinPic: LinkedinPicture,
  // },
  // {
  //   name: "Ashish Mehrotra",
  //   title: "Sports Analyst",
  //   feedback:
  //     "I am glad to share that I have completed Sports Analytics Course by Gaurav Sundararaman. The course structure was very interactive and hands-on assignments gave me insight.",
  //   linkedin: "LinkedIn",
  //   profilePic: AshishMehrotra,
  //   linkedinPic: LinkedinPicture,
  // },
  // // {
  // //   name: "Hemanth Rajkumar",
  // //   title: "Sports Management Professional",
  // //   feedback:
  // //     "I’m delighted to inform you that I successfully completed Collearn's Sports Analytics Course.",
  // //   linkedin: "LinkedIn",
  // //   profilePic: HemanthRajkumar,
  // //   linkedinPic: LinkedinPicture,
  // // },
  // {
  //   name: "Chetan Raj",
  //   title: "Sports Event Management",
  //   feedback:
  //     "Hi everyone, I’m glad to share that I successfully completed Sports Analytics Course offered by Collearn.",
  //   linkedin: "LinkedIn",
  //   profilePic: ChetanRaj,
  //   linkedinPic: LinkedinPicture,
  // },
  // {
  //   name: "Roshan Suvarna",
  //   title: "Sports Analyst",
  //   feedback:
  //     "The only thing I never tired of is watching, eating, and breathing sports. Completed my Sports Analytics course with Collearn.",
  //   linkedin: "LinkedIn",
  //   profilePic: RoshanSuvarna,
  //   linkedinPic: LinkedinPicture,
  // },
  // {
  //   name: "Aditya Kulyelekhar",
  //   title: "Assistant Editor - Sports India TV",
  //   feedback:
  //     "Took up this course to learn something new in cricket and other sports. At the end of it, I am very much thankful for Gaurav Sundararaman and Collearn.",
  //   linkedin: "LinkedIn",
  //   profilePic: AdityaKulyelekhar,
  //   linkedinPic: LinkedinPicture,
  // },
  // {
  //   name: "Kshitij Kumar",
  //   title: "Sports Content Writer",
  //   feedback:
  //     "I am glad to share that I have completed the course on Sports Analytics with Gaurav Sundararaman. I got a different perspective on how sports.",
  //   linkedin: "LinkedIn",
  //   profilePic: KshitijKumar,
  //   linkedinPic: LinkedinPicture,
  // },
  // {
  //   name: "Pranav Khandele",
  //   title: "Sports Analyst",
  //   feedback:
  //     "Last few months have been pretty exciting with Collearn. Thanks to Gaurav Sundararaman and Rohan Shetty for their guidance.",
  //   linkedin: "LinkedIn",
  //   profilePic: PranavKhandele,
  //   linkedinPic: LinkedinPicture,
  //   linkedinURL:"https://www.linkedin.com/posts/pranav-khandale-22167213_last-few-months-have-been-pretty-exciting-activity-6778339853491855360-r6ym"
  // },
  // {
  //   name: "Sayem Hosen",
  //   title: "Professional Cricket Coach",
  //   feedback:
  //     "I am very happy to inform you that I have completed my course on ‘Analyse and Visualise Cricket using Tableau’.",
  //   linkedin: "LinkedIn",
  //   profilePic: SayemHosen,
  //   linkedinPic: LinkedinPicture,
  //   linkedinURL:"https://www.linkedin.com/posts/sayem-hosen-61065b17_sports-analytics-activity-6807361475615846400-OLwf?utm_source=share&utm_medium=member_desktop"

  // },
  // {
  //   name: "Omkar Gaonkar",
  //   title: "Sports Management Professional",
  //   feedback:
  //     "I have always been a Sports passionate person and Cricket in particular. But I couldn’t pursue playing cricket as my career due to academic commitments.",
  //   linkedin: "LinkedIn",
  //   profilePic: OmkarGaonkar,
  //   linkedinPic: LinkedinPicture,
  // },
  // {
  //   name: "Sudharshan Sridharan",
  //   title: "Cricket Statistician",
  //   feedback:
  //     "Being very much passionate about cricket stats and numbers I decided to do this course to get to know more about the Sports Analytics.",
  //   linkedin: "LinkedIn",
  //   profilePic: SudharshanSridharan,
  //   linkedinPic: LinkedinPicture,
  // },
];

const TestimonialsCarousel2 = () => {
  const [modalOpen, setModalOpen] = useState(false);
  const [selectedTestimonial, setSelectedTestimonial] = useState(null);

  // Refs for custom navigation buttons
  const prevRef = useRef(null);
  const nextRef = useRef(null);

  const openModal = (testimonial) => {
    setSelectedTestimonial(testimonial);
    setModalOpen(true);
  };

  const closeModal = () => {
    setModalOpen(false);
    setSelectedTestimonial(null);
  };

  return (
    <div className={styles.fullcontainer}>
      <div className={styles.container}>
        <h3 className={styles.subtitle}>Discover the Impact of our Programs</h3>

        <div className={styles.singlecontainer}>
          <h3 className={styles.title1}>Real Stories, Real Success</h3>

          {/* Custom Navigation Buttons */}
          <div className={styles.controls}>
            <button ref={prevRef} className={`${styles.arrow} ${styles.left}`}>
              <img src={LeftArrow} alt="Previous" />
            </button>
            <button ref={nextRef} className={`${styles.arrow} ${styles.right}`}>
              <img src={RightArrow} alt="Next" />
            </button>
          </div>
        </div>

        {/* Swiper Component with Custom Navigation */}
        <Swiper
          modules={[Navigation, Pagination]}
          slidesPerView={1}
          spaceBetween={20}
          navigation={{
            prevEl: prevRef.current,
            nextEl: nextRef.current,
          }}
          pagination={{ clickable: true }}
          breakpoints={{
            640: { slidesPerView: 2 }, // Tablet
            1024: { slidesPerView: 3 }, // Desktop
          }}
          className={`${styles.carousel} pagination-spacing`}
          onSwiper={(swiper) => {
            setTimeout(() => {
              swiper.params.navigation.prevEl = prevRef.current;
              swiper.params.navigation.nextEl = nextRef.current;
              swiper.navigation.init();
              swiper.navigation.update();
            });
          }}
        >
          {testimonials.map((testimonial, index) => (
            <SwiperSlide key={index} className={styles.card}>
              <div className={styles.profiledetailcontainer}>
                <img
                  src={testimonial.profilePic}
                  alt={`${testimonial.name}'s profile`}
                  className={styles.profilePic}
                />
                <div className={styles.profileinfo}>
                  <p className={styles.name}>{testimonial.name}</p>
                  <p className={styles.title}>{testimonial.title}</p>
                </div>
              </div>

              <hr className={styles.linedivider} />

              <p className={styles.feedback}>
                {testimonial.feedback.slice(0, 163)}...
                <a
                  className={styles.readMore}
                  onClick={(e) => {
                    e.preventDefault();
                    openModal(testimonial);
                  }}
                  href="#"
                >
                  Read More
                </a>
              </p>

              <div className={styles.linkedinbox}>
                <img
                  src={testimonial.linkedinPic}
                  alt="LinkedIn Logo"
                  className={styles.linkedinPic}
                />
                <a
                  href={testimonial.linkedinURL}
                  className={styles.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  {testimonial.linkedin}
                </a>
              </div>
            </SwiperSlide>
          ))}
        </Swiper>
      </div>
    </div>
  );
};

export default TestimonialsCarousel2;

// import { useState } from "react";
// import styles from "./index.module.css";
// import LeftArrow from "../../assets/left_arrow.svg";
// import RightArrow from "../../assets/right_arrow.svg";
// import ANavatejaReddy from "../../assets/ANavatejaReddy_Linkedin.png";
// import GauravShinkar from "../../assets/GauravShinkar_Linkedin.png";
// import OkechukwuJamal from "../../assets/Okechukwu Jamal_Linkedin.png";

// // Testimonials data array containing the details for each testimonial.
// const testimonials = [
//   {
//     name: "A Navateja Reddy",
//     title: "Kadamba Technologies, Sports Analyst",
//     feedback:
//       "I received a lot of guidance in this course on Sports Analysis, which I'm striving to comprehend at work. For my findings to be more insightful, they also made me aware of several crucial factors I need to take into account and a framework I should follow when studying the sports industry. The finest part of the course is the assignment where you get to comprehend the precise scenario in Sports Analysis and it made me feel thrilled. All insights about the sector were provided with practical examples. The mentorship and Job Opportunities Provided by them are excellent! I would like to personally thank my Mentor Gaurav Sundararaman for effectively directing me and Srishty Jain for guiding me through job opportunities and network formation in the sports industry.",
//     linkedin: "LinkedIn",
//     linkedinURL: "https://www.linkedin.com/in/anavatejareddy/",
//     profilePic: ANavatejaReddy,
//   },
//   {
//     name: "Gaurav Shinkar",
//     title: "Rise Worldwide, Senior Data Analyst",
//     feedback:
//       "I am glad to share that I have completed the course on Sports Analytics with Gaurav Sundararaman, Senior Data Analyst, ESPN. This course was designed with practical insights that can be immediately applied to real-world problems...",
//     linkedin: "LinkedIn",
//     linkedinURL: "https://www.linkedin.com/in/gauravshinkar/",
//     profilePic: GauravShinkar,
//   },
//   {
//     name: "Okechukwu Jamal",
//     title: "Nigeria Cricket Federation, Team Performance Analyst",
//     feedback:
//       "Finally got certified as a Sport Analyst by CoLearn under the guidance and mentorship of Gaurav Sundararaman. I have always wanted to tow the line...",
//     linkedin: "LinkedIn",
//     linkedinURL: "https://www.linkedin.com/in/okechukwujamal/",
//     profilePic: OkechukwuJamal,
//   },
// ];

// const TestimonialsCarousel1 = () => {
//   // State to track the currently visible testimonial in the carousel.
//   const [currentIndex, setCurrentIndex] = useState(0);

//   // State to track the testimonial that is clicked to display in the popup.
//   const [selectedTestimonial, setSelectedTestimonial] = useState(null);

//   // Function to move to the next testimonial in the carousel.
//   const handleNext = () => {
//     setCurrentIndex((prevIndex) => (prevIndex + 1) % testimonials.length);
//   };

//   // Function to move to the previous testimonial in the carousel.
//   const handlePrev = () => {
//     setCurrentIndex(
//       (prevIndex) => (prevIndex - 1 + testimonials.length) % testimonials.length
//     );
//   };

//   // Function to handle profile picture click, opening the popup.
//   const handleProfileClick = (testimonial) => {
//     setSelectedTestimonial(testimonial);
//   };

//   // Function to close the popup.
//   const closePopup = () => {
//     setSelectedTestimonial(null);
//   };

//   return (
//     <div className={styles.container}>
//       {/* Carousel Section */}
//       <h3 className={styles.subtitle}>Discover the Impact of our Programs</h3>
//       <h3 className={styles.title1}>Real Stories, Real Success</h3>

//       <div className={styles.carousel}>
//         <div
//           className={styles.cards}
//           style={{ "--current-index": currentIndex }} // Pass the current index to control the carousel view.
//         >
//           {testimonials.map((testimonial, index) => (
//             <div
//               key={index}
//               className={`${styles.card} ${
//                 index === currentIndex ? styles.active : styles.inactive
//               }`}
//             >
//               {/* Testimonial Card */}
//               <img
//                 src={testimonial.profilePic}
//                 alt={`${testimonial.name}'s profile`}
//                 className={styles.profilePic}
//                 onClick={() => handleProfileClick(testimonial)} // Show popup on click.
//               />
//               <p className={styles.name}>{testimonial.name}</p>
//               <p className={styles.title}>{testimonial.title}</p>
//               <p className={styles.feedback}>{testimonial.feedback}</p>
//               <a
//                 href={testimonial.linkedinURL}
//                 className={styles.linkedin}
//                 target="_blank"
//                 rel="noopener noreferrer"
//               >
//                 {testimonial.linkedin}
//               </a>
//             </div>
//           ))}
//         </div>

//         {/* Carousel Navigation Buttons */}
//         <button className={`${styles.arrow} ${styles.left}`} onClick={handlePrev}>
//           <img src={LeftArrow} alt="Previous" />
//         </button>
//         <button className={`${styles.arrow} ${styles.right}`} onClick={handleNext}>
//           <img src={RightArrow} alt="Next" />
//         </button>
//       </div>

//       {/* Popup Section */}
//       {selectedTestimonial && (
//         <div className={styles.popup}>
//           <div className={styles.popupContent}>
//             {/* Close Button */}
//             <button className={styles.closeButton} onClick={closePopup}>
//               &times;
//             </button>
//             {/* Popup Content */}
//             <img
//               src={selectedTestimonial.profilePic}
//               alt={`${selectedTestimonial.name}'s profile`}
//               className={styles.popupProfilePic}
//             />
//             <p className={styles.popupName}>{selectedTestimonial.name}</p>
//             <p className={styles.popupTitle}>{selectedTestimonial.title}</p>

//             <p className={styles.popupFeedback}>
//               {selectedTestimonial.feedback}
//             </p>
//             <a
//               href={selectedTestimonial.linkedinURL}
//               className={styles.popupLinkedIn}
//               target="_blank"
//               rel="noopener noreferrer"
//             >
//               {selectedTestimonial.linkedin}
//             </a>
//           </div>
//         </div>
//       )}
//     </div>
//   );
// };

// export default TestimonialsCarousel1;

// import { useState } from "react";
// import styles from "./index.module.css";
// import LeftArrow from "../../assets/left_arrow.svg";
// import RightArrow from "../../assets/right_arrow.svg";
// import LinkedinPicture from '../../assets/linkedin_logo.png';
// import ANavatejaReddy from "../../assets/ANavatejaReddy_Linkedin.png";
// // ...other imports

// const TestimonialsCarousel1 = () => {
//   const [currentIndex, setCurrentIndex] = useState(0);
//   const [modalOpen, setModalOpen] = useState(false);
//   const [selectedTestimonial, setSelectedTestimonial] = useState(null);

//   const testimonials = [
//     {
//       name: "A Navateja Reddy",
//       title: "Kadamba Technologies, Sports Analyst",
//       feedback:
//         "I received a lot of guidance in this course on Sports Analysis, which I'm striving to comprehend at work. For my findings to be more insightful, they also made me more confident in presenting them.",
//       linkedin: "LinkedIn",
//       linkedinURL: "https://www.linkedin.com/in/anavatejareddy/",
//       profilePic: ANavatejaReddy,
//       linkedinPic: LinkedinPicture,
//     },
//     // ...other testimonials
//   ];

//   const handleNext = () => {
//     setCurrentIndex((prevIndex) => (prevIndex + 1) % testimonials.length);
//   };

//   const handlePrev = () => {
//     setCurrentIndex(
//       (prevIndex) => (prevIndex - 1 + testimonials.length) % testimonials.length
//     );
//   };

//   const openModal = (testimonial) => {
//     setSelectedTestimonial(testimonial);
//     setModalOpen(true);
//   };

//   const closeModal = () => {
//     setModalOpen(false);
//     setSelectedTestimonial(null);
//   };

//   return (
//     <div className={styles.container}>
//       <h3 className={styles.subtitle}>Discover the Impact of our Programs</h3>
//       <h3 className={styles.title1}>Real Stories, Real Success</h3>

//       <div className={styles.carousel}>
//         <div className={styles.cards}>
//           {testimonials.map((testimonial, index) => (
//             <div
//               key={index}
//               className={`${styles.card} ${
//                 index === currentIndex ? styles.active : styles.inactive
//               }`}
//             >
//               <img
//                 src={testimonial.profilePic}
//                 alt={`${testimonial.name}'s profile`}
//                 className={styles.profilePic}
//               />
//               <p className={styles.name}>{testimonial.name}</p>
//               <p className={styles.title}>{testimonial.title}</p>
//               <hr className={styles.linedivider} />
//               <p className={styles.feedback}>{testimonial.feedback.slice(0, 100)}...</p>
//               <button
//                 className={styles.readMore}
//                 onClick={() => openModal(testimonial)}
//               >
//                 Read More
//               </button>
//               <div className="linkedinbox">
//                 <img
//                   src={testimonial.linkedinPic}
//                   alt="LinkedIn Logo"
//                   className={styles.linkedinPic}
//                 />
//                 <a
//                   href={testimonial.linkedinURL}
//                   className={styles.linkedin}
//                   target="_blank"
//                   rel="noopener noreferrer"
//                 >
//                   {testimonial.linkedin}
//                 </a>
//               </div>
//             </div>
//           ))}
//         </div>
//       </div>

//       <div className={styles.controls}>
//         <button className={`${styles.arrow} ${styles.left}`} onClick={handlePrev}>
//           <img src={LeftArrow} alt="Previous" />
//         </button>
//         <button className={`${styles.arrow} ${styles.right}`} onClick={handleNext}>
//           <img src={RightArrow} alt="Next" />
//         </button>
//       </div>

//       <div className={styles.dots}>
//         {testimonials.map((_, index) => (
//           <span
//             key={index}
//             className={`${styles.dot} ${
//               index === currentIndex ? styles.activeDot : ""
//             }`}
//             onClick={() => setCurrentIndex(index)}
//           ></span>
//         ))}
//       </div>

//       {/* Modal */}
//       {modalOpen && selectedTestimonial && (
//         <div className={styles.modalOverlay} onClick={closeModal}>
//           <div
//             className={styles.modal}
//             style={{ width: "1251px", height: "358px" }}
//             onClick={(e) => e.stopPropagation()}
//           >
//             <button className={styles.closeButton} onClick={closeModal}>
//               ✖
//             </button>
//             <img
//               src={selectedTestimonial.profilePic}
//               alt={`${selectedTestimonial.name}'s profile`}
//               className={styles.modalProfilePic}
//             />
//             <h4 className={styles.modalName}>{selectedTestimonial.name}</h4>
//             <p className={styles.modalTitle}>{selectedTestimonial.title}</p>
//             <hr className={styles.linedivider} />
//             <p className={styles.modalFeedback}>{selectedTestimonial.feedback}</p>

//             <a
//               href={selectedTestimonial.linkedinURL}
//               target="_blank"
//               rel="noopener noreferrer"
//               className={styles.linkedin}
//             >
//               <img
//                 src={selectedTestimonial.linkedinPic}
//                 alt="LinkedIn Logo"
//                 className={styles.linkedinPic}
//               />
//               {selectedTestimonial.linkedin}
//             </a>
//           </div>
//         </div>
//       )}
//     </div>
//   );
// };

// export default TestimonialsCarousel1;
