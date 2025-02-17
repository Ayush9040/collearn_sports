
import { useState } from "react";
import styles from "./index.module.css";
import LeftArrow from "../../../assets/left_arrow.svg";
import RightArrow from "../../../assets/right_arrow.svg";




import AllenJames from '../../../assets/Allen James.jpg'
import Joy from '../../../assets/Joy.jpeg'

import LinkedinPicture from '../../../assets/linkedin_logo.png'
import NeeravWadhwani  from "../../../assets/Neerav Wadhwani.jpg";


const testimonials = [
 
  {
    name: "Nirav Wadhwani",
    // title: "Sports Analyst",
    feedback:
      "CoLLearn is a one stop solution for exploring niche careers within India's growing sports ecosystem. It has provided me and 1000s of other students and working professionals with a platform and a community of like-minded individuals to explore careers within sports.",
    linkedin: "LinkedIn",
    linkedinURL:"https://www.linkedin.com/in/nirav-wadhwani-10398217a/",
    profilePic: NeeravWadhwani,
    linkedinPic: LinkedinPicture,
  },
  {
    name: "Allen James",
    // title: "Assistant Editor - Sports India TV",
    feedback:
      "Since my first gig with the IDFC Deaf Women's T10 League, I’ve covered over ten local tournaments (cricket, football) and the Rugby Nationals in Pune. CoLLearn has helped me immensely. Now, I’ve arrived in Uttarakhand for the 38th National Games, organized by the Ministry of Youth Affairs and Sports.",
    linkedin: "LinkedIn",
    linkedinURL:"https://www.linkedin.com/in/allen-james-524a27216/",
    profilePic: AllenJames,
    linkedinPic: LinkedinPicture,
  },
  {
    name: "Joy Roy",
    // title: "Sports Content Writer",
    feedback:
      "Last year, I had the opportunity to cover the West Bengal District Final Competition, the Mehndipur State Athlete Competition, the Corporate Football League, the Indian Football Federation’s football competition, and the IFA Youth Development Football Leagues. All of this was possible thanks to CoLLearn’s invaluable support and guidance.",
    linkedin: "LinkedIn",
    linkedinURL:"https://www.linkedin.com/posts/srishtyjain_commentary-entrepreneurship-cricketcommentary-activity-7057573128629096448-O0PL?utm_source=share&utm_medium=member_desktop",
    profilePic: Joy,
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
     

        <div className={styles.carousel}>
          <div
            className={styles.cards}
            style={{ "--current-index": currentIndex }}
          >
            {testimonials.map((testimonial, index) => (
              <div
                key={index}
                className={`${styles.card} ${index === currentIndex ? styles.active : styles.inactive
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

      
      </div>
      
    </div>
  );
};

export default TestimonialsCarousel2;

