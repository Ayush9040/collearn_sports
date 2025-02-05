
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
import real_stories_linkedin1 from '../../../assets/real_stories_linkedin1.jpg'
import Aaniqa_real_stories_2 from '../../../assets/Aaniqa_real_stories_2.jpg';
import Swati_bhatia_3 from '../../../assets/Swati_bhatia_3.jpg'
import rishi_ramsai from '../../../assets/rishi_ramsai.jpg'
import Sagar_raghavendra from '../../../assets/Sagar_raghavendra.jpg'
import hariharan from '../../../assets/hariharan.jpg'
import erfanullah from '../../../assets/erfanullah.jpg'
import prashant from '../../../assets/prashant.jpg'
import nitin_2 from '../../../assets/nitin_2.jpg'
import arvindh_2 from '../../../assets/arvindh_2.jpg'
import yashraj_2 from '../../../assets/yashraj_2.jpg'
import rohan_2 from '../../../assets/rohan_2.jpg'
import Girish_Thorwade from '../../../assets/Girish_Thorwade.jpg'

const testimonials = [
  {
    name: "Rishi Ramsai",
    title: "Assistant Manager@ Genpact",
    feedback:
     "Very happy and exciting to complete the course on Cricket Umpiring. Well designed course with Video Analysis and thorough insights on all MCC laws and different playing conditions. Many thanks to sriharsha kuchimanchi and Srishty Jain, CFA, CAIA for guiding me to put my thoughts into actions. Delighted to inform you that I have started officiating matches and rejoicing my time on the field.",
    linkedin: "LinkedIn",
    linkedinURL: "https://www.linkedin.com/posts/rishi-ramsai-0a1800b8_very-happy-and-exciting-to-complete-the-course-activity-6769504006260817920-NTYD",
    profilePic: rishi_ramsai,
    linkedinPic: LinkedinPicture,
  },
  {
    name: "Sagar Raghavendra",
    title: "Senior Analyst at Dell EMC",
    feedback:
    "Hello sriharsha sir / CoLLearn Team, It's was really amazing to be part of umpire course I really learnt a lot, being a differently able person I don't know if I get an opportunity or not but the course and my certificate and the CoLLearn team made me more comfortable and gave me very good plat form. so thanks a lot for giving me this opportunity. ",
    linkedin: "LinkedIn",
    linkedinURL: "https://www.linkedin.com/posts/sagar-raghavendra-76282969_hello-sriharsha-sir-colearn-team-its-activity-6738837895844630528-FRKI/",
    profilePic: Sagar_raghavendra,
    linkedinPic: LinkedinPicture,
  },
  {
    name: "Hariharan Sankaranarayanan",
    title: "Senior Analyst at CRISIL",
    feedback:
      "I’ve always had a fond passion for cricket. Though I couldn’t pursue cricket, due to my academic commitments, I’ve always wanted to do something relating to the game and umpiring in particular. That’s when I found about this course through a like-minded friend, to do something I am passionate about. The course was an eye-opener, covering from the laws of the game to handling match situations, with various anecdotes in between. I thank CoLLearn, Srishty Jain, CFA, CAIA, and sriharsha kuchimanchi for this wonderful opportunity, for organizing an informative session.",
    linkedin: "LinkedIn",
    linkedinURL: "https://www.linkedin.com/posts/hariharan-sankaranarayanan-9aba46187_ive-always-had-a-fond-passion-for-cricket-activity-6739507329919787009-uebJ/",
    profilePic: hariharan,
    linkedinPic: LinkedinPicture,
  },
    
  {
    name: "Erfanullah Syed",
    title: "ICC Level 1 Coach. Cricket Australia Level 2 Coach",
    feedback:
      "Very informative course in Cricket Umpiring by Sriharsha and CoLLearn team!",
    linkedin: "LinkedIn",
    linkedinURL:"https://www.linkedin.com/posts/erfanullah-syed-8361a818_sriharsha-kuchimanchi-collearn-very-informative-activity-6738827008194752512-ADCF/",
    profilePic: erfanullah,
    linkedinPic: LinkedinPicture,
  },
  {
    name: "Prashant Bapat",
    // title: "Transnational Institute of Sports and Management",
    feedback:
      "It was an amazing course by sriharsha kuchimanchi Sir. Got to learn so many new things.Many things were not know in umpiring. Got excellent coaching with different videos which were really helpful.Thank you for expanding my knowledge.Thank you very Much CoLLearn for helping.",
    linkedin: "LinkedIn",
    linkedinURL: "https://www.linkedin.com/posts/prashant-bapat-bb19a7202_umpire-kudos-thankyou-activity-6751706280123015168-0h7k/",
    profilePic: prashant,
    linkedinPic: LinkedinPicture,
  },
  {
    name: "Nitin Murage",
    // title: "Sports Analyst",
    feedback:
      "CoLLearn sriharsha kuchimanchi Srishty Jain, CFA, CAIA Board Of Control For Cricket In India (Bcci) Hii today it was great day for me cause of I completed my Cricket Umpiring course under the Guidance of Sriharsha Sir. every weekend it was Nice , knowledgeable session for us. Sriharsha sir and Srishty mam are really helpful. without this guys are really impossible for me to learn cricket umpiring. and the collearn is the best organisation for all the upcoming courses. Also to Thanks for all my batch colleagues who are joined this umpiring course. once again Thank you to Sriharsha Sir and Srishty mam ..",
    linkedin: "LinkedIn",
    linkedinURL: "https://www.linkedin.com/posts/nitin-murage-4b05a211a_collearn-sriharsha-kuchimanchi-srishty-jain-activity-6769309188049944576-SGVF/",
    profilePic: nitin_2,
    linkedinPic: LinkedinPicture,
  },
  {
    name: "Arvindh Sukumar",
    title: "Frontend Developer at HCLTech",
    feedback:
      "The umpiring course with CoLLearn mentored by sriharsha kuchimanchi was amazing, actually before taking up this course, I thought umpiring is some boring job when compared to cricket players. But after completion of this courses and the insights given by our mentor sriharsha kuchimanchi, I love umpiring more and keen to take up this challenge ASAP. And least but not last I am grateful and thankful to Tawfiq Ismail to help me to took this course. hashtag#umpiring hashtag#cricketnews hashtag#cricket",
    linkedin: "LinkedIn",
    linkedinURL: "https://www.linkedin.com/posts/arvindh-sukumar-bbb0a56b_umpiring-cricketnews-cricket-activity-6751537836345970688-aGMn/",
    profilePic: arvindh_2,
    linkedinPic: LinkedinPicture,
  },
  {
    name: "Yashraj Kulkarni",
    title: "Postdoc Københavns Universitet - University of Copenhagen",
    feedback:
      "I had an absolutely lovely experience of attending and completing the hashtag#Cricket hashtag#Umpiring Fundamentals online course offered through CoLLearn and taught by sriharsha kuchimanchi. The sessions were well organized over Zoom, thanks to Srishty Jain, CFA, CAIA. It was a pleasure listening to Sriharsha, who was extremely patient in explaining the Laws of Cricket and answering all our questions to our satisfaction.I would definitely recommend this course to anyone interested in learning about the rules of the game and building a network with aspiring umpires. You can fill in the following form to express your interest in it.",
    linkedin: "LinkedIn",
    linkedinURL: 'https://www.linkedin.com/posts/yashraj-kulkarni-5171564b_collearn-sports-courses-activity-6738828725955178496-e60B/',
    profilePic: yashraj_2,
    linkedinPic: LinkedinPicture,
  },
  {
    name: "Rohan Hulyalkar",
    title: "Senior Analyst at Tetra Pak - Wireless (CWNA)",
    feedback:
      "I am happy to inform that I have achieved a new certification: Cricket South Africa Level 1 Umpiring from Cricket South AfricaSpecial thanks to Tom Mokorosi and his wonderful team. I would also like to thank sriharsha kuchimanchi & Srishty Jain for their encouragement. CoLLearn",
    linkedin: "LinkedIn",
    linkedinURL: "https://www.linkedin.com/feed/update/urn:li:activity:7104857242516004864/?updateEntityUrn=urn%3Ali%3Afs_feedUpdate%3A%28V2%2Curn%3Ali%3Aactivity%3A7104857242516004864%29",
    profilePic: rohan_2,
    linkedinPic: LinkedinPicture,
  },
  {
    name: "Girish Thorwade",
    title: "Match Official @ Mumbai Cricket Association",
    feedback:
      "🏏 Thrilled to Announce: I've successfully passed the Level 1 Umpiring Exam conducted by Cricket South Africa Western Province Cricket Umpires Association! 🎉📜 This marks a significant milestone in my cricketing journey, and I'm excited to take on new challenges in the world of cricket umpiring. A big shoutout to CoLLearn sriharsha kuchimanchi Srishty Jain Tom Mokorosi and everyone who supported me along the way! 🙏🙌 hashtag#CricketUmpire hashtag#CSA hashtag#PassionForCricket hashtag#MilestoneAchieved",
    linkedin: "LinkedIn",
    linkedinURL: "https://www.linkedin.com/posts/girish-thorwade-7b233015a_level-1-activity-7108132173655793665-FOa2/?utm_source=share&utm_medium=member_desktop",
    profilePic: Girish_Thorwade,
    linkedinPic: LinkedinPicture,
  },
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
