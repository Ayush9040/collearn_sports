
import { useState } from "react";
import styles from "./index.module.css";
import LeftArrow from "../../../assets/left_arrow.svg";
import RightArrow from "../../../assets/right_arrow.svg";

import Swati from "../../../assets/Swati.jpg";


import Neha from '../../../assets/Neha.jpg'
import JunaidAhmed from '../../../assets/Junaid Ahmed.jpg'

import LinkedinPicture from '../../../assets/linkedin_logo.png'


const testimonials = [
 
  {
    name: "Swati Bhatia",
    // title: "Sports Analyst",
    feedback:
      "Another course done and what a course it was. Learned about the fine art of writing from one and only Snehal Pradhan. Thank You CoLLearn.",
    linkedin: "LinkedIn",
    linkedinURL:"https://www.linkedin.com/posts/swati-bhatia-bb69b6197_another-course-done-and-what-a-course-it-activity-6845326900135555072-zCWw?utm_source=share&utm_medium=member_desktop",
    profilePic: Swati,
    linkedinPic: LinkedinPicture,
  },
  {
    name: "Neha Shenoy",
    // title: "Assistant Editor - Sports India TV",
    feedback:
      "My trainer, Sayanta, was really helpful throughout my journey. He was always supportive, guiding me through any challenges and making sure I understood each step of the course. The course was amazing, and thanks to it, I was able to start my own YouTube channel. That’s definitely been the best part of the experience!",
    linkedin: "LinkedIn",
    linkedinURL:"https://www.linkedin.com/in/neha-shenoy-a130b0280/",
    profilePic: Neha,
    linkedinPic: LinkedinPicture,
  },
  {
    name: "Junaid Ahmed",
    // title: "Sports Content Writer",
    feedback:
      "An early morning call from Srishty Jain on 7th Sept gave me a chance to step into something I’m truly passionate about. In just 30 days, I’ve had the honor of calling 2 junior national finals, 3 semi-finals, and 32 other matches. Today, I had the privilege of lending my voice to the prestigious 77th Santosh Trophy, a legacy of Indian football since 1941. Thank you, Srishty Jain and CoLLearn, for making this incredible journey possible!",
    linkedin: "LinkedIn",
    linkedinURL:"https://www.linkedin.com/posts/junaid-ahmed-4ba85613a_an-early-morning-call-on-7th-sept-from-srishty-activity-7116663271264325633-Ys3z?utm_source=share&utm_medium=member_desktop",
    profilePic: JunaidAhmed,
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

