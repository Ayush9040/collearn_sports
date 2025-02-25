import { useRef, useState } from "react";
import styles from "./index.module.css";
import LeftArrow from "../../../assets/left_arrow.svg";
import RightArrow from "../../../assets/right_arrow.svg";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Pagination } from "swiper/modules";
import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";

import LinkedinPicture from "../../../assets/linkedin_logo.png";
import real_stories_linkedin1 from "../../../assets/real_stories_linkedin1.jpg";
import Aaniqa_real_stories_2 from "../../../assets/Aaniqa_real_stories_2.jpg";
import Swati_bhatia_3 from "../../../assets/Swati_bhatia_3.jpg";
import pranav_sc from "../../../assets/pranav_sc.jpg";
import sengupta_sc from "../../../assets/sengupta_sc.jpg";
import vivek_sc from "../../../assets/vivek_sc.jpg";
import ca_sc from "../../../assets/ca_sc.jpg";
import Prem_1 from "../../../assets/Prem_1.png";
import RAHUL_2 from "../../../assets/RAHUL_2.png";
import Pushakr_2 from "../../../assets/Pushakr_2.png";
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
    name: "Neerav Wadhwani",
    // title: "Nigeria Cricket Federation, Team Performance Analyst",
    feedback:
      "CoLLearn is a one stop solution for exploring niche careers within India's growing sports ecosystem. It has provided me and 1000s of other students and working professionals with a platform and a community of like-minded individuals to explore careers within sports.",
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
  //   name: "Neerav Wadhwani",
  //   // title: "Nigeria Cricket Federation, Team Performance Analyst",
  //   feedback:
  //     "An early morning call from Srishty Jain on 7th Sept gave me a chance to step into something I’m truly passionate about. In just 30 days, I’ve had the honor of calling 2 junior national finals, 3 semi-finals, and 32 other matches. Today, I had the privilege of lending my voice to the prestigious 77th Santosh Trophy, a legacy of Indian football since 1941. Thank you, Srishty Jain and CoLLearn, for making this incredible journey possible!",
  //   linkedin: "LinkedIn",
  //   linkedinURL: "https://www.linkedin.com/posts/junaid-ahmed-4ba85613a_an-early-morning-call-on-7th-sept-from-srishty-activity-7116663271264325633-Ys3z?utm_source=share&utm_medium=member_desktop",
  //   profilePic: OkechukwuJamal,
  //   linkedinPic: LinkedinPicture,
  // },
  // {
  //   name: "Rahul S",
  //   // title: "Lead Commentator, Disney Star",
  //   feedback:
  //   "Proud moment! I’ve completed my Sports Event Management certification with CoLLearn. This milestone marks a step forward in my passion for creating impactful sports events. A big thank you to CoLLearn for the comprehensive training and incredible support throughout the journey. Here’s to making a mark in the sports industry!",
  //   linkedin: "LinkedIn",
  //   linkedinURL: "https://www.linkedin.com/feed/update/urn:li:activity:6777985234446102528/?updateEntityUrn=urn%3Ali%3Afs_feedUpdate%3A%28V2%2Curn%3Ali%3Aactivity%3A6777985234446102528%29",
  //   profilePic: RAHUL_2,
  //   linkedinPic: LinkedinPicture,
  // },
  // {
  //   name: "Pushkar D",
  //   // title: "Senior Data Analyst, Nagarro",
  //   feedback:
  //     "Thrilled to share that I am officially certified in Sports Event Management by CoLLearn! The program has been an inspiring journey of learning, growth, and networking. Thank you, CoLLearn, for shaping my path toward a fulfilling career in sports management. Excited about what lies ahead!",
  //   linkedin: "LinkedIn",
  //    linkedinURL: "https://www.linkedin.com/posts/vivektyagi21_vivek-certificate-activity-6778294628027260928-QuI8",
  //   profilePic: Pushakr_2,
  //   linkedinPic: LinkedinPicture,
  // },

  // {
  //   name: "CA Aneesh Chitale",
  //   title: "SMFG, India Credit",
  //   feedback:
  //     "I am an extremely passionate guy when it comes to sports especially cricket and football. I had this thought of somehow trying to enter this industry, when I came across this education management startup CoLLearn managed by Srishty Jain, CFA, CAIA who is its founder and CEO, who were offering a course around Sports Commentary and Broadcasting with Roshan Shetty as our Instructor, who is a National Sports Commentator and Presenter. I must say it was an absolute pleasure to be a part of this. It was quite comprehensive covering the overview of the functioning of sports industry, different tips, nuances, skills and approach required to be a successful commentator, host/ co- host of a TV channel/ show, was highly interactive, including coming up with practical assignments for practice. So overall, it was a great learning experience coupled with fun and that I would like to thank the CoLlearn team for coming up with such unique interesting course. Cheers!",
  //   linkedin: "LinkedIn",
  //   linkedinURL: "https://www.linkedin.com/posts/ca-aneesh-chitale-004795191_i-am-an-extremely-passionate-guy-when-it-activity-6780894713202413568-sPyD/",
  //   profilePic: ca_sc,
  //   linkedinPic: LinkedinPicture,
  // },
  // {
  //   name: "Riddhi Kandoli",
  //   title: "Transnational Institute of Sports and Management",
  //   feedback:
  //     "I would like to share my learning experience with CoLearn. The sessions were informative and engaging, with a focus on the practical applications of sports analytics.",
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
  // {
  //   name: "Hemanth Rajkumar",
  //   title: "Sports Management Professional",
  //   feedback:
  //     "I’m delighted to inform you that I successfully completed CoLearn’s Sports Analytics Course.",
  //   linkedin: "LinkedIn",
  //   profilePic: HemanthRajkumar,
  //   linkedinPic: LinkedinPicture,
  // },
  // {
  //   name: "Chetan Raj",
  //   title: "Sports Event Management",
  //   feedback:
  //     "Hi everyone, I’m glad to share that I successfully completed Sports Analytics Course offered by CoLearn.",
  //   linkedin: "LinkedIn",
  //   profilePic: ChetanRaj,
  //   linkedinPic: LinkedinPicture,
  // },
  // {
  //   name: "Roshan Suvarna",
  //   title: "Sports Analyst",
  //   feedback:
  //     "The only thing I never tired of is watching, eating, and breathing sports. Completed my Sports Analytics course with CoLearn.",
  //   linkedin: "LinkedIn",
  //   profilePic: RoshanSuvarna,
  //   linkedinPic: LinkedinPicture,
  // },
  // {
  //   name: "Aditya Kulyelekhar",
  //   title: "Assistant Editor - Sports India TV",
  //   feedback:
  //     "Took up this course to learn something new in cricket and other sports. At the end of it, I am very much thankful for Gaurav Sundararaman and CoLearn.",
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
  //     "Last few months have been pretty exciting with CoLearn. Thanks to Gaurav Sundararaman and Rohan Shetty for their guidance.",
  //   linkedin: "LinkedIn",
  //   profilePic:PranavKhandele,
  //   linkedinPic: LinkedinPicture,
  // },
  // {
  //   name: "Sayem Hosen",
  //   title: "Professional Cricket Coach",
  //   feedback:
  //     "I am very happy to inform you that I have completed my course on ‘Analyse and Visualise Cricket using Tableau’.",
  //   linkedin: "LinkedIn",
  //   profilePic: SayemHosen,
  //   linkedinPic: LinkedinPicture,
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
  //   name: "SudharshanSridharan",
  //   title: "Cricket Statistician",
  //   feedback:
  //     "Being very much passionate about cricket stats and numbers I decided to do this course to get to know more about the Sports Analytics.",
  //   linkedin: "LinkedIn",
  //   profilePic: SudharshanSridharan,
  //   linkedinPic: LinkedinPicture,
  // },
];

const TestimonialsCarousel2 = () => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [modalOpen, setModalOpen] = useState(false);
  const [selectedTestimonial, setSelectedTestimonial] = useState(null);

  const handleNext = () => {
    setCurrentIndex((prevIndex) => (prevIndex + 1) % testimonials.length);
  };

  const handlePrev = () => {
    setCurrentIndex(
      (prevIndex) => (prevIndex - 1 + testimonials.length) % testimonials.length
    );
  };

  const openModal = (testimonial) => {
    setSelectedTestimonial(testimonial);
    setModalOpen(true);
  };

  const closeModal = () => {
    setModalOpen(false);
    setSelectedTestimonial(null);
  };
  const prevRef = useRef(null);
  const nextRef = useRef(null);

  return (
    <div className={styles.fullcontainer}>
      <div className={styles.container}>
        <h3 className={styles.subtitle}>Discover the Impact of our Programs</h3>

        <div className={styles.singlecontainer}>
          <h3 className={styles.title1}>Real Stories, Real Success</h3>

          {/* Button */}

          <div className={styles.controls}>
            <button
              className={`${styles.arrow} ${styles.left}`}
              onClick={handlePrev}
              ref={prevRef}
            >
              <img src={LeftArrow} alt="Previous" />
            </button>
            <button
              className={`${styles.arrow} ${styles.right}`}
              onClick={handleNext}
              ref={nextRef}
            >
              <img src={RightArrow} alt="Next" />
            </button>
          </div>
        </div>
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
              {/* Horizontal Line */}
              <hr className={styles.linedivider} />

              <p className={styles.feedback}>
                {testimonial.feedback.slice(0, 163)}...
                <a
                  className={styles.readMore}
                  onClick={(e) => {
                    e.preventDefault(); // Prevent default navigation behavior of <a> tags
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

        {/* Modal */}
        {modalOpen && selectedTestimonial && (
          <div className={styles.modalOverlay} onClick={closeModal}>
            <div
              className={styles.modal}
              // style={{ width: "1251px", height: "358px" }}
              onClick={(e) => e.stopPropagation()}
            >
              <button className={styles.closeButton} onClick={closeModal}>
                ✖
              </button>

              <div className={styles.modalprofiledetailcontainer}>
                <img
                  src={selectedTestimonial.profilePic}
                  alt={`${selectedTestimonial.name}'s profile`}
                  className={styles.modalProfilePic}
                />

                <div className={styles.modalprofileinfo}>
                  <h4 className={styles.modalName}>
                    {selectedTestimonial.name}
                  </h4>
                  <p className={styles.modalTitle}>
                    {selectedTestimonial.title}
                  </p>
                </div>
              </div>

              <hr className={styles.modallinedivider} />
              <p className={styles.modalFeedback}>
                {selectedTestimonial.feedback}
              </p>

              <div className={styles.linkedinbox2}>
                <img
                  src={selectedTestimonial.linkedinPic}
                  alt="LinkedIn Logo"
                  className={styles.linkedinPic}
                />
                <a
                  href={selectedTestimonial.linkedinURL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={styles.linkedin}
                >
                  {selectedTestimonial.linkedin}
                </a>
              </div>
            </div>
          </div>
        )}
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
