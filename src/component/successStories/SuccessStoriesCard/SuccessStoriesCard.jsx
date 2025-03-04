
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
import success_1 from '../../../assets/success_1.png'
import success_2 from '../../../assets/success_2.png'
import success_3 from '../../../assets/success_3.jpg'
import success_logo_1 from '../../../assets/success_logo_1.svg'
import success_2_logo from '../../../assets/success_2_logo.svg';
import success_logo_3 from '../../../assets/success_logo_3.svg'
import success_3_2 from '../../../assets/success_3_2.png'

const testimonials = [  
  {
    name: "Manonmayee Padubidri",
    title: "Sports Analyst",
    img: success_logo_1,
    // feedback:
    //   "Excited to share my Cricket Analysis course completion certificate! All ready to use data-driven insights to fuel my passion for the game.",
    linkedin: "LinkedIn",
    linkedinURL:"https://www.linkedin.com/posts/tanvi-takane-b5270843_cricket-analytics-certificate-data-insight-activity-7169674673956368384-X6JE?utm_source=share&utm_medium=member_desktop",
    profilePic: success_1,
    linkedinPic: LinkedinPicture,
    link: 'https://www.linkedin.com/in/manonmayeepadubidri/'
  },
  {
    name: "Gaurav Shinkar",
    title: "Sports Analyst",
    img: success_2_logo,
    feedback:
      "I would like to share my learning experience with CoLLearn. The sessions were informative and engaging, with a focus on the practical applications of sports analytics.",
    linkedin: "LinkedIn",
    linkedinURL:"https://www.linkedin.com/posts/riddhi-kandoi-386a0b26a_i-would-like-to-share-my-learning-experience-activity-7048713803227615232-2Afl?utm_source=share&utm_medium=member_desktop",
    profilePic: success_2,
    linkedinPic: LinkedinPicture,
    link: 'https://www.linkedin.com/posts/activity-6786921392546856960-RPnN?utm_source=share&utm_medium=member_desktop'
  },
  {
    name: "Apurva Popat",
    title: "Consultant - Data",
    img: success_logo_3,
    style: { objectPosition: 'top'},
    feedback:
      "2002: Sourav Ganguly waved his T-shirt from Lord’s balcony as Yuvraj Kaif and Yuvraj Singh scored match-breaking innings and helped India clinch the series against England.",
    linkedin: "LinkedIn",
    linkedinURL:"https://www.linkedin.com/posts/pratik-dash-b620b2144_sports-analytics-course-by-gaurav-sundararaman-activity-7096396609290170368--TTB?utm_source=share&utm_medium=member_desktop",
    profilePic: success_3,
    linkedinPic: LinkedinPicture,
    link: 'https://www.linkedin.com/in/apurvapopat/'
  },

 
 
];

const SuccessStoriesCard = () => {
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
      {/* <h3 className={styles.subtitle}>Discover the Impact of our Programs</h3> */}

      {/* <div className={styles.singlecontainer}> */}
      {/* <h3 className={styles.title1}>Real Stories, Real Success</h3> */}

         {/* Button */}
          
         {/* <div className={styles.controls}> */}
        {/* <button className={`${styles.arrow} ${styles.left}`} onClick={handlePrev}>
          <img src={LeftArrow} alt="Previous" />
        </button>
        <button className={`${styles.arrow} ${styles.right}`} onClick={handleNext}>
          <img src={RightArrow} alt="Next"/>
        </button> */}
        {/* </div> */}

       {/* </div> */}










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
                style={testimonial.style ? testimonial.style : {}}
              />
            <div className={styles.profileinfo}>  
                <div>
                    <img src={testimonial.img} alt="" />
                </div>
              <p className={styles.name}>{testimonial.name} 

              <a href={testimonial.link} style={{display: 'flex'}}>
              <img
                src={testimonial.linkedinPic}
                alt="LinkedIn Logo"
                className={styles.linkedinPic}
              />
              </a>

              </p>
              <p className={styles.title}>{testimonial.title}</p>
             </div> 

          </div>    
                {/* Horizontal Line */}
                {/* <hr className={styles.linedivider} /> */}
                  


{/* <p className={styles.feedback}>
  {testimonial?.feedback?.slice(0, 163)}...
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
</p> */}


              {/* <div className={styles.linkedinbox}>
              <img
                src={testimonial.linkedinPic}
                alt="LinkedIn Logo"
                className={styles.linkedinPic}
              /> */}
              {/* <a
                href={testimonial.linkedinURL}
                className={styles.linkedin}
                target="_blank"
                rel="noopener noreferrer"
              >
                {testimonial.linkedin}
              </a> */}
              {/* </div> */}
            </div>
          ))}
        </div>
      </div>

       
      

  {/* Modal */}
  {modalOpen && selectedTestimonial && (
    <div className={styles.modalOverlay} onClick={closeModal}>
      <div
        className={styles.modal}
        style={{ width: "1251px", height: "358px" }}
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


        <div className={styles.linkedinbox}>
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
      {/* <div className={styles.dots}>
        {testimonials.map((_, index) => (
          <span
            key={index}
            className={`${styles.dot} ${
              index === currentIndex ? styles.activeDot : ""
            }`}
            onClick={() => setCurrentIndex(index)}
          ></span>
        ))}
      </div> */}
    </div>
     </div>
  );
};

export default SuccessStoriesCard;

