import { useRef, useState } from "react";
import styles from "./index.module.css";
import LeftArrow from "../../../assets/left_arrow.svg";
import RightArrow from "../../../assets/right_arrow.svg";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Pagination } from "swiper/modules";
import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";

import ANavatejaReddy from "../../../assets/ANavatejaReddy_Linkedin.png";
import GauravShinkar from "../../../assets/GauravShinkar_Linkedin.png";
import OkechukwuJamal from "../../../assets/OmkarGaonkar_Linkedin.png";
import TanviTakane from "../../../assets/TanviTakane_Linkedin.png";
import RiddhiKandoli from "../../../assets/RiddhiKandoi_Linkedin.png";
import PratikDash from "../../../assets/PratikDash_Linkedin.png";
import AshishMehrotra from "../../../assets/AshishMehrotra_Linkedin.png";
import HemanthRajkumar from '../../../assets/HemanthRajkumar_Linkedin.png';
import ChetanRaj from '../../../assets/Chetanraj_Linkedin.png';
import RoshanSuvarna from "../../../assets/RoshanSuvarna_Linkedin.png";
import AdityaKulyelekhar from '../../../assets/AdityaKukalyekar_Linkedin.png'
import KshitijKumar from '../../../assets/KshitijKumar_Linkedin.png'
import PranavKhandele from '../../../assets/PranavKhandale_Linkedin.png'
import SayemHosen from '../../../assets/SayemHosen_Linkedin.png'
import OmkarGaonkar from '../../../assets/OmkarGaonkar_Linkedin.png'
import SudharshanSridharan from '../../../assets/SudharshanSridharan_Linkedin.png'
import LinkedinPicture from '../../../assets/linkedin_logo.png'
import real_stories_linkedin1 from '../../../assets/real_stories_linkedin1.jpg'
import Aaniqa_real_stories_2 from '../../../assets/Aaniqa_real_stories_2.jpg';
import Swati_bhatia_3 from '../../../assets/Swati_bhatia_3.jpg'
import Pranav_Khandale from '../../../assets/Pranav_Khandale.png'
import sengupta_sc from '../../../assets/sengupta_sc.jpg'
import vivek_sc from '../../../assets/vivek_sc.jpg'
import ca_sc from '../../../assets/ca_sc.jpg';
import Raj from '../../../assets/Raj.jpeg'
import Ayraa from '../../../assets/Ayraa.jpg'
import Bhavesh from "../../../assets/Bhavesh.jpg";
import Pari from '../../../assets/Pari.jpg'
import AllenJames from '../../../assets/Allen James.jpg'
import Joy from '../../../assets/Joy.jpeg'
import JunaidAhmed from '../../../assets/Junaid Ahmed.jpg'
import NeeravWadhwani from "../../../assets/Neerav Wadhwani.jpg";
import Chaya_Mughal from "../../../assets/Chaya Mughal.jpg"

const testimonials = [
  {
    name: "Pranav Khandale",
    // title: "Team Manager, Raigad Royals",
    feedback:
      "Last few months have been pretty exciting with CoLLearn, Thanks to Gaurav Sundararaman and Roshan Shetty I got a complete different perspective over sports. After a long time I felt that i had taken a right decisions to enrol for the Sports Analysis and Sports Commentary courses. Don't know how far would i go, but trust me this has been an excellent start to a new career. Thanks Srishty Jain, CFA, CAIA for providing this platform.",
    linkedin: "LinkedIn",
    linkedinURL: "https://www.linkedin.com/posts/pranav-khandale-22167213_last-few-months-have-been-pretty-exciting-activity-6778339853491855360-r6ym",
    profilePic: Pranav_Khandale,
    linkedinPic: LinkedinPicture,
  },
  {
    name: "Sayanta Sengupta",
    // title: "Lead Commentator, Disney Star",
    feedback:
      "Completed an insightful, detailed and practical-oriented sports broadcasting course organized by CoLLearn and Roshan Shetty sir. My aim in life is to get into the sports broadcasting industry and there was absolutely no better way I could get an insight and top-class advice than this amazing course. A huge shout-out to Srishty Jain, CFA, CAIA ma'am and Team CoLLearn for successfully organizing this course and I would like to convey my gratitude and appreciation to Roshan Shetty sir for his valuable advices. A stalwart in the sports broadcasting industry, sir gave us his first-hand experiences and knowledge, which really helped us dive deep into this enigmatic world of sports broadcasting! :D ",
    linkedin: "LinkedIn",
    linkedinURL: "https://www.linkedin.com/feed/update/urn:li:activity:6777985234446102528/?updateEntityUrn=urn%3Ali%3Afs_feedUpdate%3A%28V2%2Curn%3Ali%3Aactivity%3A6777985234446102528%29",
    profilePic: sengupta_sc,
    linkedinPic: LinkedinPicture,
  },
  {
    name: "Vivek Tyagi",
    // title: "Senior Data Analyst, Nagarro",
    feedback:
      "One day I saw a post on LinkedIn about a course on sports broadcasting and commentary from CoLLearn, being a cricket enthusiast myself and knowing how big part commentary play in live sports, my curiosity motivated me to know more nuances about it and I registered myself without a second thought. Now after completing and attaining the classes over the span of 4 weeks , I can say I got to learn a lot about the field , loved each piece of information told by Roshan Shetty. Really enjoyed and looked forward to his each and every session. Most importantly made some really cool friends and get to learn form them along the way. Thank you Srishty for providing this amazing platform.",
    linkedin: "LinkedIn",
    linkedinURL: "https://www.linkedin.com/posts/vivektyagi21_vivek-certificate-activity-6778294628027260928-QuI8",
    profilePic: vivek_sc,
    linkedinPic: LinkedinPicture,
  },

  {
    name: "CA Aneesh Chitale",
    // title: "SMFG, India Credit",
    feedback:
      "I am an extremely passionate guy when it comes to sports especially cricket and football. I had this thought of somehow trying to enter this industry, when I came across this education management startup CoLLearn managed by Srishty Jain, CFA, CAIA who is its founder and CEO, who were offering a course around Sports Commentary and Broadcasting with Roshan Shetty as our Instructor, who is a National Sports Commentator and Presenter. I must say it was an absolute pleasure to be a part of this. It was quite comprehensive covering the overview of the functioning of sports industry, different tips, nuances, skills and approach required to be a successful commentator, host/ co- host of a TV channel/ show, was highly interactive, including coming up with practical assignments for practice. So overall, it was a great learning experience coupled with fun and that I would like to thank the CoLlearn team for coming up with such unique interesting course. Cheers!",
    linkedin: "LinkedIn",
    linkedinURL: "https://www.linkedin.com/posts/ca-aneesh-chitale-004795191_i-am-an-extremely-passionate-guy-when-it-activity-6780894713202413568-sPyD/",
    profilePic: ca_sc,
    linkedinPic: LinkedinPicture,
  },
  {
    name: "Raj Krishna",
    // title: "Sports Content Writer",
    feedback:
      "CoLLearn is not Just an Institute which teaches us courses in sports industry. The courses which I have done at collearn are sports Journalism and Sports commentary. Let me thank my Gurus and mentor Sayanta Sen Gupta and Roshan Shetty both are real gems in their own field. Got multiple opportunities to do commentary for Cricket which is my passion and also made to work on other sports and game. I worked as a cricket commentator for sports Vot on multiple tournaments.",
    linkedin: "LinkedIn",
    linkedinURL: "https://www.linkedin.com/in/raj-krishna-0a7a6726/",
    profilePic: Raj,
    linkedinPic: LinkedinPicture,
  },
  // {
  //   name: "Ayraa",
  //   // title: "Sports Content Writer",
  //   feedback:
  //     "Roshan Shetty sir as a mentor has been a phenomenal personality, he is a well trained person and knows what he has to convey. We also had other panel members who were our guest lecturers/trainers . It was really helpful for me to, being a journalism student. Would really thank  team CoLLearn for always helping me out and having my back. ",
  //   // linkedin: "LinkedIn",
  //   // linkedinURL:"https://www.linkedin.com/in/raj-krishna-0a7a6726/",
  //   profilePic: Ayraa,
  //   // linkedinPic: LinkedinPicture,
  // },
  {
    name: "Junaid Ahmed",
    // title: "Sports Content Writer",
    feedback:
      "An early morning call from Srishty Jain on 7th Sept gave me a chance to step into something I’m truly passionate about. In just 30 days, I’ve had the honor of calling 2 junior national finals, 3 semi-finals, and 32 other matches. Today, I had the privilege of lending my voice to the prestigious 77th Santosh Trophy, a legacy of Indian football since 1941. Thank you, Srishty Jain and CoLLearn, for making this incredible journey possible!",
    linkedin: "LinkedIn",
    linkedinURL: "https://www.linkedin.com/posts/junaid-ahmed-4ba85613a_an-early-morning-call-on-7th-sept-from-srishty-activity-7116663271264325633-Ys3z?utm_source=share&utm_medium=member_desktop",
    profilePic: JunaidAhmed,
    linkedinPic: LinkedinPicture,
  },

  {
    name: "Nirav Wadhwani",
    // title: "Sports Analyst",
    feedback:
      "CoLLearn is a one stop solution for exploring niche careers within India's growing sports ecosystem. It has provided me and 1000s of other students and working professionals with a platform and a community of like-minded individuals to explore careers within sports.",
    linkedin: "LinkedIn",
    linkedinURL: "https://www.linkedin.com/in/nirav-wadhwani-10398217a/",
    profilePic: NeeravWadhwani,
    linkedinPic: LinkedinPicture,
  },
  {
    name: "Allen James",
    // title: "Assistant Editor - Sports India TV",
    feedback:
      "Since my first gig with the IDFC Deaf Women's T10 League, I’ve covered over ten local tournaments (cricket, football) and the Rugby Nationals in Pune. CoLLearn has helped me immensely. Now, I’ve arrived in Uttarakhand for the 38th National Games, organized by the Ministry of Youth Affairs and Sports.",
    linkedin: "LinkedIn",
    linkedinURL: "https://www.linkedin.com/in/allen-james-524a27216/",
    profilePic: AllenJames,
    linkedinPic: LinkedinPicture,
  },
  {
    name: "Joy Roy",
    // title: "Sports Content Writer",
    feedback:
      "Last year, I had the opportunity to cover the West Bengal District Final Competition, the Mehndipur State Athlete Competition, the Corporate Football League, the Indian Football Federation’s football competition, and the IFA Youth Development Football Leagues. All of this was possible thanks to CoLLearn’s invaluable support and guidance.",
    linkedin: "LinkedIn",
    linkedinURL: "https://www.linkedin.com/posts/srishtyjain_commentary-entrepreneurship-cricketcommentary-activity-7057573128629096448-O0PL?utm_source=share&utm_medium=member_desktop",
    profilePic: Joy,
    linkedinPic: LinkedinPicture,
  },
  {
    name: "Bhavesh Dodhia",
    // title: "Sports Analyst",
    feedback:
      "The commentary class with CoLLearn has been pivotal in my life. Learning under Roshan was super fun—he paid attention to each and every student in the class and ensured that everyone took something valuable from it. CoLLearn team ensures that all her students get great exposure. She connects with each student individually, and being part of CoLLearn allows us to network with like-minded people. Shrishti is always there to help me whenever I need advice or support. ",
    linkedin: "LinkedIn",
    linkedinURL: "https://www.linkedin.com/in/bhavesh-dodia-2622ba32/",
    profilePic: Bhavesh,
    linkedinPic: LinkedinPicture,
  },
  {
    name: "Pari Shukla",
    // title: "Assistant Editor - Sports India TV",
    feedback:
      "CoLLearn is an amazing institution for sports fans. It has help me to polish my sports knowledge with deep understanding with Roshan Shetty. And also has provided many opportunities to work in sports field.",
    linkedin: "LinkedIn",
    linkedinURL: "https://www.linkedin.com/in/pari-shukla-5130272a4?utm_source=share&utm_campaign=share_via&utm_content=profile&utm_medium=android_app",
    profilePic: Pari,
    linkedinPic: LinkedinPicture,
  },
  {
    name: "Chaya Mughal",
    // title: "Assistant Editor - Sports India TV",
    feedback:
      "CoLLearn has been an incredible learning platform where I gained in-depth knowledge about sports journalism. The Cricket Commentary course, was also amazing! The classes are highly interactive, and the trained educators ensure that every session is engaging, making learning both fun and productive. The entire experience was enriching, and I truly appreciate the effort put in by the CoLLearn team. Thank you for providing such a brilliant platform for learning!",
    linkedin: "LinkedIn",
    linkedinURL: "https://www.linkedin.com/in/chaya-mughal-89159188/",
    profilePic: Chaya_Mughal,
    linkedinPic: LinkedinPicture,
  },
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

// const TestimonialsCarousel2 = () => {
//   const [currentIndex, setCurrentIndex] = useState(0);
// const [modalOpen, setModalOpen] = useState(false);
// const [selectedTestimonial, setSelectedTestimonial] = useState(null);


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

// const closeModal = () => {
//   setModalOpen(false);
//   setSelectedTestimonial(null);
// };

//   return (
//     <div className={styles.fullcontainer}>
//       <div className={styles.container}>
//         <h3 className={styles.subtitle}>Discover the Impact of our Programs</h3>

//         <div className={styles.singlecontainer}>
//           <h3 className={styles.title1}>Real Stories, Real Success</h3>

//          {/* Button */}
          
//          <div className={styles.controls}>
//         <button className={`${styles.arrow} ${styles.left}`} onClick={handlePrev}>
//           <img src={LeftArrow} alt="Previous" />
//         </button>
//         <button className={`${styles.arrow} ${styles.right}`} onClick={handleNext}>
//           <img src={RightArrow} alt="Next"/>
//         </button>
//         </div>

//        </div>










//       <div className={styles.carousel}>
//                                       <div
//                                         className={styles.cards}
//                                         style={{ "--current-index": currentIndex }}
//                                       >
//                                         {testimonials.map((testimonial, index) => (
//                                           <div
//                                             key={index}
//                                             className={`${styles.card} ${
//                                               index === currentIndex ? styles.active : styles.inactive
//                                             }`}
//                                           >
                              
//                                           <div className={styles.profiledetailcontainer}>  
//                                             <img
//                                               src={testimonial.profilePic}
//                                               alt={`${testimonial.name}'s profile`}
//                                               className={styles.profilePic}
//                                             />
//                                           <div className={styles.profileinfo}>  
//                                             <p className={styles.name}>{testimonial.name}</p>
//                                             <p className={styles.title}>{testimonial.title}</p>
//                                            </div> 
                              
//                                         </div>    
//                                               {/* Horizontal Line */}
//                                               <hr className={styles.linedivider} />
                                                
                              
                              
//                               <p className={styles.feedback}>
//                                 {testimonial.feedback.slice(0, 163)}...
//                                 <a
//                                   className={styles.readMore}
//                                   onClick={(e) => {
//                                     e.preventDefault(); // Prevent default navigation behavior of <a> tags
//                                     openModal(testimonial);
//                                   }}
//                                   href="#"
//                                 >
//                                   Read More
//                                 </a>
//                               </p>
                              
                              
//                                             <div className={styles.linkedinbox}>
//                                             <img
//                                               src={testimonial.linkedinPic}
//                                               alt="LinkedIn Logo"
//                                               className={styles.linkedinPic}
//                                             />
//                                             <a
//                                               href={testimonial.linkedinURL}
//                                               className={styles.linkedin}
//                                               target="_blank"
//                                               rel="noopener noreferrer"
//                                             >
//                                               {testimonial.linkedin}
//                                             </a>
//                                             </div>
//                                           </div>
//                                         ))}
//                                       </div>
//                                     </div>
                              
                                     
                                    
                              
//                                 {/* Modal */}
//                                 {modalOpen && selectedTestimonial && (
//                                   <div className={styles.modalOverlay} onClick={closeModal}>
//                                     <div
//                                       className={styles.modal}
//                                       // style={{ width: "1251px", height: "358px" }}
//                                       onClick={(e) => e.stopPropagation()}
//                                     >
//                                       <button className={styles.closeButton} onClick={closeModal}>
//                                         ✖
//                                       </button>
                              
//                                       <div className={styles.modalprofiledetailcontainer}> 
//                                       <img
//                                         src={selectedTestimonial.profilePic}
//                                         alt={`${selectedTestimonial.name}'s profile`}
//                                         className={styles.modalProfilePic}
//                                       />
                              
//                                     <div className={styles.modalprofileinfo}>  
//                                       <h4 className={styles.modalName}>{selectedTestimonial.name}</h4>
//                                       <p className={styles.modalTitle}>{selectedTestimonial.title}</p>
//                                      </div>
//                                      </div>
                              
                              
//                                       <hr className={styles.modallinedivider} />
//                                       <p className={styles.modalFeedback}>{selectedTestimonial.feedback}</p>
                              
                              
//                                       <div className={styles.linkedinbox2}>
//                                       <img
//                                           src={selectedTestimonial.linkedinPic}
//                                           alt="LinkedIn Logo"
//                                           className={styles.linkedinPic}
//                                         />
//                                       <a
//                                         href={selectedTestimonial.linkedinURL}
//                                         target="_blank"
//                                         rel="noopener noreferrer"
//                                         className={styles.linkedin}
//                                       >
                                       
//                                         {selectedTestimonial.linkedin}
//                                       </a>
//                                       </div>
                                      
                              
//                                     </div>
//                                   </div>
                                  
//                                 )}

//  {/* Dots */}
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
//     </div>
//      </div>
//   );
// };

// export default TestimonialsCarousel2;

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
