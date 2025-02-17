
import { useState } from "react";
import styles from "./index.module.css";
import LeftArrow from "../../../assets/left_arrow.svg";
import RightArrow from "../../../assets/right_arrow.svg";




import Pari from '../../../assets/Pari.jpg'
import Raj from '../../../assets/Raj.jpeg'

import LinkedinPicture from '../../../assets/linkedin_logo.png'
import Bhavesh  from "../../../assets/Bhavesh.jpg";


const testimonials = [
 
  {
    name: "Bhavesh Dodhia",
    // title: "Sports Analyst",
    feedback:
      "The commentary class with CoLLearn has been pivotal in my life. Learning under Roshan was super fun—he paid attention to each and every student in the class and ensured that everyone took something valuable from it. CoLLearn team ensures that all her students get great exposure. She connects with each student individually, and being part of CoLLearn allows us to network with like-minded people. Shrishti is always there to help me whenever I need advice or support. ",
    linkedin: "LinkedIn",
    linkedinURL:"https://www.linkedin.com/in/bhavesh-dodia-2622ba32/",
    profilePic: Bhavesh,
    linkedinPic: LinkedinPicture,
  },
  {
    name: "Pari Shukla",
    // title: "Assistant Editor - Sports India TV",
    feedback:
      "CoLLearn is an amazing institution for sports fans. It has help me to polish my sports knowledge with deep understanding with Roshan Shetty. And also has provided many opportunities to work in sports field.",
    linkedin: "LinkedIn",
    linkedinURL:"https://www.linkedin.com/in/pari-shukla-5130272a4?utm_source=share&utm_campaign=share_via&utm_content=profile&utm_medium=android_app",
    profilePic: Pari,
    linkedinPic: LinkedinPicture,
  },
  {
    name: "Raj Krishna",
    // title: "Sports Content Writer",
    feedback:
      "CoLLearn is not Just an Institute which teaches us courses in sports industry. The courses which I have done at collearn are sports Journalism and Sports commentary. Let me thank my Gurus and mentor Sayanta Sen Gupta and Roshan Shetty both are real gems in their own field. Got multiple opportunities to do commentary for Cricket which is my passion and also made to work on other sports and game. I worked as a cricket commentator for sports Vot on multiple tournaments.",
    linkedin: "LinkedIn",
    linkedinURL:"https://www.linkedin.com/in/raj-krishna-0a7a6726/",
    profilePic: Raj,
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

