
import { useState } from "react";
import styles from "./index.module.css";
import LeftArrow from "../../../assets/left_arrow.svg";
import RightArrow from "../../../assets/right_arrow.svg";

import ANavatejaReddy from "../../../assets/ANavatejaReddy_Linkedin.png";
import GauravShinkar from "../../../assets/GauravShinkar_Linkedin.png";
import OkechukwuJamal from "../../../assets/OmkarGaonkar_Linkedin.png";
import TanviTakane from "../../../assets/TanviTakane_Linkedin.png";
import RiddhiKandoli from "../../../assets/RiddhiKandoi_Linkedin.png";
import PratikDash from "../../../assets/PratikDash_Linkedin.png";
import AshishMehrotra from "../../../assets/AshishMehrotra_Linkedin.png";
import HemanthRajkumar from '../../../assets/HemanthRajkumar_Linkedin.png';
import  ChetanRaj from '../../../assets/Chetanraj_Linkedin.png';
import RoshanSuvarna from "../../../assets/RoshanSuvarna_Linkedin.png";
import AdityaKulyelekhar from '../../../assets/AdityaKukalyekar_Linkedin.png'
import KshitijKumar from '../../../assets/KshitijKumar_Linkedin.png'
import PranavKhandele from '../../../assets/PranavKhandale_Linkedin.png'
import SayemHosen from '../../../assets/SayemHosen_Linkedin.png'
import OmkarGaonkar from '../../../assets/OmkarGaonkar_Linkedin.png'
import SudharshanSridharan from '../../../assets/SudharshanSridharan_Linkedin.png'
import LinkedinPicture   from '../../../assets/linkedin_logo.png'
import { Deep_Gadhia, Pranav_Khandale, Vigneshram, AswathGanesh, ShashankRamesh, Vinay, } from "../../../images/images";


const testimonials = [
  {
    name: "A Navateja Reddy",
    title: "Kadamba Technologies, Sports Analyst",
    feedback:
     "I received a lot of guidance in this course on Sports Analysis, which I'm striving to comprehend at work. For my findings to be more insightful, they also made me aware of several crucial factors I need to take into account and a framework I should follow when studying the sports industry. The finest part of the course is the assignment where you get to comprehend the precise scenario in Sports Analysis and it made me feel thrilled. All insights about the sector were provided with practical examples. The mentorship and Job Opportunities Provided by them are excellent I would like to personally thank my Mentor Gaurav Sundararaman for effectively directing me and Srishty Jain for guiding me through Job opportunities and network formation in the sports industry.",
    linkedin: "LinkedIn",
    linkedinURL: "https://www.linkedin.com/in/anavatejareddy/",
    profilePic: ANavatejaReddy,
    linkedinPic: LinkedinPicture,
  },
  {
    name: "Gaurav Shinkar",
    title: "Rise Worldwide, Senior Data Analyst - sports",
    feedback:
    "I am glad to share that I have successfully completed the course on Sports Analytics under the guidance of Gaurav Sundararaman, Senior Data Analyst at ESPN. This comprehensive course was designed to provide in-depth knowledge of the sports industry, focusing on key analytical frameworks and crucial factors to consider when studying the field. The assignments were structured to replicate real-world scenarios, enabling me to gain practical insights into Sports Analytics, which made the learning process thrilling and enriching.The mentorship provided was exceptional, and I am especially thankful to Gaurav Sundararaman for his expertise and Srishty Jain for her guidance in exploring job opportunities and building a professional network in the sports industry. This course has enhanced my skills and prepared me for better opportunities in this field.",
    linkedin: "LinkedIn",
    linkedinURL: "https://www.linkedin.com/in/gauravshinkar/",
    profilePic: GauravShinkar,
    linkedinPic: LinkedinPicture,
  },
  {
    name: "Okechukwu Jamal",
    title: "Nigeria Cricket Federation, Team Performance Analyst",
    feedback:
      "Finally, I am thrilled to share that I got certified as a Sports Analyst by CoLearn under the guidance and mentorship of Gaurav Sundararaman. This certification has been a significant milestone in my journey, as I have always aspired to pursue a career in sports analytics. The course provided me with in-depth knowledge of analytical frameworks, the crucial factors influencing the sports industry, and practical applications to solve real-world problems.Gaurav Sundararaman’s mentorship has been invaluable in enhancing my skills and understanding of this dynamic field. Additionally, I would like to thank CoLearn for offering this structured program that not only enriched my knowledge but also provided networking and growth opportunities. This achievement motivates me to further explore and excel in the sports analytics domain.",
    linkedin: "LinkedIn",
    linkedinURL: "https://www.linkedin.com/in/okechukwujamal/",
    profilePic: OkechukwuJamal,
    linkedinPic: LinkedinPicture,
  },
    
  {
    name: "Tanvi Takane",
    title: "Performance Analyst - Kolhapur Tuskers",
    feedback:
      "Excited to share my Cricket Analysis course completion certificate! All ready to use data-driven insights to fuel my passion for the game.",
    linkedin: "LinkedIn",
    profilePic: TanviTakane,
    linkedinPic: LinkedinPicture,
  },
  {
    name: "Riddhi Kandoli",
    title: "Transnational Institute of Sports and Management",
    feedback:
      "I would like to share my learning experience with CoLearn. The sessions were informative and engaging, with a focus on the practical applications of sports analytics.",
    linkedin: "LinkedIn",
    profilePic: RiddhiKandoli,
    linkedinPic: LinkedinPicture,
  },
  {
    name: "Pratik Dash",
    title: "Sports Analyst",
    feedback:
      "2002: Sourav Ganguly waved his T-shirt from Lord’s balcony as Yuvraj Kaif and Yuvraj Singh scored match-breaking innings and helped India clinch the series against England.",
    linkedin: "LinkedIn",
    profilePic: PratikDash,
    linkedinPic: LinkedinPicture,
  },
  {
    name: "Ashish Mehrotra",
    title: "Sports Analyst",
    feedback:
      "I am glad to share that I have completed Sports Analytics Course by Gaurav Sundararaman. The course structure was very interactive and hands-on assignments gave me insight.",
    linkedin: "LinkedIn",
    profilePic: AshishMehrotra,
    linkedinPic: LinkedinPicture,
  },
  {
    name: "Hemanth Rajkumar",
    title: "Sports Management Professional",
    feedback:
      "I’m delighted to inform you that I successfully completed CoLearn’s Sports Analytics Course.",
    linkedin: "LinkedIn",
    profilePic: HemanthRajkumar,
    linkedinPic: LinkedinPicture,
  },
  {
    name: "Chetan Raj",
    title: "Sports Event Management",
    feedback:
      "Hi everyone, I’m glad to share that I successfully completed Sports Analytics Course offered by CoLearn.",
    linkedin: "LinkedIn",
    profilePic: ChetanRaj,
    linkedinPic: LinkedinPicture,
  },
  {
    name: "Roshan Suvarna",
    title: "Sports Analyst",
    feedback:
      "The only thing I never tired of is watching, eating, and breathing sports. Completed my Sports Analytics course with CoLearn.",
    linkedin: "LinkedIn",
    profilePic: RoshanSuvarna,
    linkedinPic: LinkedinPicture,
  },
  {
    name: "Aditya Kulyelekhar",
    title: "Assistant Editor - Sports India TV",
    feedback:
      "Took up this course to learn something new in cricket and other sports. At the end of it, I am very much thankful for Gaurav Sundararaman and CoLearn.",
    linkedin: "LinkedIn",
    profilePic: AdityaKulyelekhar,
    linkedinPic: LinkedinPicture,
  },
  {
    name: "Kshitij Kumar",
    title: "Sports Content Writer",
    feedback:
      "I am glad to share that I have completed the course on Sports Analytics with Gaurav Sundararaman. I got a different perspective on how sports.",
    linkedin: "LinkedIn",
    profilePic: KshitijKumar,
    linkedinPic: LinkedinPicture,
  },
  {
    name: "Pranav Khandele",
    title: "Sports Analyst",
    feedback:
      "Last few months have been pretty exciting with CoLearn. Thanks to Gaurav Sundararaman and Rohan Shetty for their guidance.",
    linkedin: "LinkedIn",
    profilePic:PranavKhandele,
    linkedinPic: LinkedinPicture,
  },
  {
    name: "Sayem Hosen",
    title: "Professional Cricket Coach",
    feedback:
      "I am very happy to inform you that I have completed my course on ‘Analyse and Visualise Cricket using Tableau’.",
    linkedin: "LinkedIn",
    profilePic: SayemHosen,
    linkedinPic: LinkedinPicture,
  },
  {
    name: "Omkar Gaonkar",
    title: "Sports Management Professional",
    feedback:
      "I have always been a Sports passionate person and Cricket in particular. But I couldn’t pursue playing cricket as my career due to academic commitments.",
    linkedin: "LinkedIn",
    profilePic: OmkarGaonkar,
    linkedinPic: LinkedinPicture,
  },
  {
    name: "SudharshanSridharan",
    title: "Cricket Statistician",
    feedback:
      "Being very much passionate about cricket stats and numbers I decided to do this course to get to know more about the Sports Analytics.",
    linkedin: "LinkedIn",
    profilePic: SudharshanSridharan,
    linkedinPic: LinkedinPicture,
  },
  {
    name: "Deep Gadhia",
    //title: "Cricket Statistician",
    feedback:
      "I’m delighted to share that I’m starting a new position as an Editorial Analyst at Disney Star and ESPN Cricinfo! Looking forward to the exciting opportunities ahead and working with the wonderful team. Would like to thank Gaurav Sundararaman, Srishty Jain and CoLLearn for this opportunity and the constant guidance throughout. Really grateful to them! ",
    linkedin: "LinkedIn",
    profilePic: Deep_Gadhia,
    linkedinURL: "https://www.linkedin.com/in/deep-gadhia/",
    linkedinPic: LinkedinPicture,
  },
  {
    name: "Pranav Khandale",
    //title: "Cricket Statistician",
    feedback:
      "Last few months have been pretty exciting with CoLLearn, Thanks to Gaurav Sundararaman and Roshan Shetty I got a complete different perspective over sports. After a long time I felt that i had taken a right decisions to enrol for the Sports Analysis and Sports Commentary courses. Don't know how far would i go, but trust me this has been an excellent start to a new career. ",
    linkedin: "LinkedIn",
    profilePic: Pranav_Khandale,
    linkedinURL: "https://www.linkedin.com/posts/pranav-khandale-22167213_last-few-months-have-been-pretty-exciting-activity-6778339853491855360-r6ym/?utm_source=share&utm_medium=member_desktop",
    linkedinPic: LinkedinPicture,
  },
  {
    name: "Vigneshram",
    //title: "Cricket Statistician",
    feedback:
      "🌟 Thrilled to announce my completion of the Sports Analytics course conducted by Srishty Jain and the entire CoLLearn team ,  under the invaluable guidance of Gaurav Sundararaman. Throughout the course, I worked on hands on projects in cricket, football, and tennis, collaborating with two renowned industry companies to gain practical experience. ",
    linkedin: "LinkedIn",
    profilePic: Vigneshram,
    linkedinURL: "https://www.linkedin.com/posts/vigneshram-s-4003a0203_sports-analytics-certification-activity-7172931073595625472-MPa4?utm_source=share&utm_medium=member_desktop",
    linkedinPic: LinkedinPicture,
  },
  {
    name: "Rajat Katyal",
    //title: "Cricket Statistician",
    feedback:
      "Very happy to state that have taken another step towards my passion in Cricket & Sports. Thanks a lot Team CoLLearn and Gaurav for the excellent course which gives a very accurate picture of the World Of Sports in India and things to do to succeed in the same.",
    linkedin: "LinkedIn",
    // profilePic: Vigneshram,
    linkedinURL: "https://www.linkedin.com/posts/rajat-katyal-594b901a_one-more-step-activity-6785936266190966784-rXr4/",
    linkedinPic: LinkedinPicture,
  },
  {
    name: "Ashwath Ganesh",
    //title: "Cricket Statistician",
    feedback:
      "Very happy to state that have taken another step towards my passion in Cricket & Sports. Thanks a lot Team CoLLearn and Gaurav for the excellent course which gives a very accurate picture of the World Of Sports in India and things to do to succeed in the same.",
    linkedin: "LinkedIn",
    profilePic: AswathGanesh,
    linkedinURL: "https://www.linkedin.com/posts/rajat-katyal-594b901a_one-more-step-activity-6785936266190966784-rXr4/",
    linkedinPic: LinkedinPicture,
  },
  {
    name: "Shashank Ramesh",
    //title: "Cricket Statistician",
    feedback:
      "I've always been so passionate about cricket and have invested so much time in watching and understanding the sport!! I came across an ad about the course - Sports Analytics with Gaurav Sundararaman through CoLLearn and thought I'd give it a go. Course was 16 hours long spread across 1 week and trust me, that is the best 1 week I've ever invested in learning something. The course was interactive, fun and so much informative. I learnt a lot of stuff about data related to sports, particularly Cricket!! Gaurav helped me look at Cricket from a different perspective and this perspective is much more interesting.",
    linkedin: "LinkedIn",
    profilePic: ShashankRamesh,
    linkedinURL: "https://www.linkedin.com/posts/sashank-ramesh-a88710172_certificate-ugcPost-6787743281762709504-tM4M/",
    linkedinPic: LinkedinPicture,
  },
  {
    name: "Vinay Waingankar",
    //title: "Cricket Statistician",
    feedback:
      "What's better than to trigger the year, equipping some skill. I always wanted to learn in the field of sports & I have already completed the P.G course in Data Science. This course boosted my analytical skills in Sports. Thanks for mentoring CoLLearn & Thanks for your guidance throughout the course",
    linkedin: "LinkedIn",
    profilePic: Vinay,
    linkedinURL: "https://www.linkedin.com/posts/vinaywaingankar_collearn-certified-sports-analytics-ugcPost-6758068069320417280-_hcH/",
    linkedinPic: LinkedinPicture,
  },
  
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

  return (
    <div className={styles.fullcontainer}>
    <div className={styles.container}>
      <h3 className={styles.subtitle}>Discover the Impact of our Programs</h3>

      <div className={styles.singlecontainer}>
      <h3 className={styles.title1}>Real Stories, Real Success</h3>

         {/* Button */}
          
         <div className={styles.controls}>
        <button className={`${styles.arrow} ${styles.left}`} onClick={handlePrev}>
          <img src={LeftArrow} alt="Previous" />
        </button>
        <button className={`${styles.arrow} ${styles.right}`} onClick={handleNext}>
          <img src={RightArrow} alt="Next"/>
        </button>
        </div>

       </div>










      <div className={styles.carousel}>
        <div
          className={styles.cards}
          style={{ "--current-index": currentIndex }}
        >
          {testimonials.map((testimonial, index) => (
            <div
              key={index}
              className={`${styles.card} ${
                index === currentIndex ? styles.active : styles.inactive
              }`}
            >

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
            </div>
          ))}
        </div>
      </div>

       
      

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
        <h4 className={styles.modalName}>{selectedTestimonial.name}</h4>
        <p className={styles.modalTitle}>{selectedTestimonial.title}</p>
       </div>
       </div>


        <hr className={styles.modallinedivider} />
        <p className={styles.modalFeedback}>{selectedTestimonial.feedback}</p>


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

 {/* Dots */}
      <div className={styles.dots}>
        {testimonials.map((_, index) => (
          <span
            key={index}
            className={`${styles.dot} ${
              index === currentIndex ? styles.activeDot : ""
            }`}
            onClick={() => setCurrentIndex(index)}
          ></span>
        ))}
      </div>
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
