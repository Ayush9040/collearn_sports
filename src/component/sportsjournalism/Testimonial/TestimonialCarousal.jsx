import { useState, useRef } from "react";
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
import HemanthRajkumar from "../../../assets/HemanthRajkumar_Linkedin.png";
import ChetanRaj from "../../../assets/Chetanraj_Linkedin.png";
import RoshanSuvarna from "../../../assets/RoshanSuvarna_Linkedin.png";
import AdityaKulyelekhar from "../../../assets/AdityaKukalyekar_Linkedin.png";
import KshitijKumar from "../../../assets/KshitijKumar_Linkedin.png";
import PranavKhandele from "../../../assets/PranavKhandale_Linkedin.png";
import SayemHosen from "../../../assets/SayemHosen_Linkedin.png";
import OmkarGaonkar from "../../../assets/OmkarGaonkar_Linkedin.png";
import SudharshanSridharan from "../../../assets/SudharshanSridharan_Linkedin.png";
import LinkedinPicture from "../../../assets/linkedin_logo.png";
import real_stories_linkedin1 from "../../../assets/real_stories_linkedin1.jpg";
import Aaniqa_real_stories_2 from "../../../assets/Aaniqa_real_stories_2.jpg";
import Swati_bhatia_3 from "../../../assets/Swati.jpg"
import Snigdha from "../../../assets/Snighdha.png";
import Avdhoot from "../../../assets/Avdhoot.jpg";
import Nandana from "../../../assets/Nandana.jpg"
import Neha from "../../../assets/Neha Shenoy.jpg"

const testimonials = [
  {
    name: "Snigdha Chatterjee",
    // title: "Sports For All (SFA), Head of Customer Experience",
    feedback:
      "I recently created a documentary on the Bengal Pro T20 League, blending my love for sports and interest in filmmaking. My mentor, Sayanta Sir, has been instrumental, offering invaluable feedback and pushing me to take creative risks. A journalism course further strengthened my foundation, providing practical experience through various assignments, including the documentary. These experiences have fueled my passion for impactful storytelling and inspired me to pursue more sports and community-related projects.",
    linkedin: "LinkedIn",
    linkedinURL: "https://www.linkedin.com/in/snigdha-chatterjee-b80a811b6/",
    profilePic: Snigdha,
    linkedinPic: LinkedinPicture,
  },
  {
    name: "Avdhoot Tisgaonkar",
    // title: "Sports For All (SFA), Head of Customer Experience",
    feedback:
      "Sports Journalism course with CoLLearn provided a strong foundation in the principles of sports reporting, content creation, and media storytelling. It focused on enhancing my skills in crafting compelling narratives, conducting interviews, and covering live events, with a practical approach to understanding the nuances of sports media.",
    linkedin: "LinkedIn",
    linkedinURL: "https://www.linkedin.com/in/avdhoot-tisgaonkar-7b0180213/?utm_source=share&utm_campaign=share_via&utm_content=profile&utm_medium=ios_app",
    profilePic: Avdhoot,
    linkedinPic: LinkedinPicture,
  },
  {
    name: "Nandana K S",
    // title: "Sports For All (SFA), Head of Customer Experience",
    feedback:
      "Currently I'm interning at FirstSportz as a social media manager. I'm really glad that I got to do real work. Sayanta sir was simply amazing at his role as a mentor. He always gave perfect suggestions and carefully gave us feedback on our assignments. The course was really well designed covering every aspect of the beat. Classes were managed well and the assignments gave us an assessment of the real work.",
    linkedin: "LinkedIn",
    linkedinURL: "https://www.linkedin.com/in/nandana-k-s-7bba4828b/",
    profilePic: Nandana,
    linkedinPic: LinkedinPicture,
  },

  {
    name: "Anusha Ramachandran",
    // title: "Sports For All (SFA), Head of Customer Experience",
    feedback:
      "I am so happy to have completed the Sports journalism course by Snehal Pradhan, conducted by CoLLearn. I enjoy talking, writing, reading about sports and used to do it without any guidance. Hence, decided to take up this course & it was a superb decision! The course covered writing, video & podcasts and provided a well rounded view of the journalism opportunities. The structure was brilliant & it flowed seamlessly from one part to the other.Snehal also told us the ground realities of the journalism world & gave some incredible tips to start/progress in the field. We all think writing, creating videos or podcasts are too complicated. Just attend this course and it will open your eyes to the endless opportunities that exist in journalism. All this, with a lot of fun! Thank you Snehal Pradhan & Srishty Jain, CFA, CAIA for this wonderful course! I thoroughly enjoyed it!",
    linkedin: "LinkedIn",
    linkedinURL: "https://www.linkedin.com/in/anusha-ramachandran-50a4779/",
    profilePic: real_stories_linkedin1,
    linkedinPic: LinkedinPicture,
  },
  {
    name: "Aaniqa Hemnani",
    // title: "The Aga Khan Academy Hyderabad, Professional Communications @ TMU",
    feedback:
      "I've always loved sports, but as I grew, I discovered another passion: writing. Why not combine two of my favourite things and create a career out of it? This is how I considered pursuing a degree in sports journalism at the university level. This course by CoLLearn was given by someone who is not only a great journalist but also a great cricketer Snehal Pradhan. Ms Snehal provided us with an overview of how multimedia sports journalism works and what we may expect from the organization. The training exposed me to a variety of writing styles and forms. Not only that, but the three-month mentorship will be quite beneficial. Can't wait to be writing as she taught this IPL season! Thank you for having such effective courses CoLLearn  Special thanks to Srishty Jain, CFA, CAIA and Tawfiq Ismail! ",
    linkedin: "LinkedIn",
    linkedinURL: "https://www.linkedin.com/in/aaniqa-hemnani-8263b11b7/",
    profilePic: Aaniqa_real_stories_2,
    linkedinPic: LinkedinPicture,
  },
  {
    name: "Swati Bhatia",
    // title:
    //   "The Playoffs, Sports Editor | Content Strategist | Creative Consultant",
    feedback:
      "Another course done and what a course it was. Learned about the fine art of writing from one and only Snehal Pradhan. Thank You CoLLearn.",
    linkedin: "LinkedIn",
    linkedinURL: "https://www.linkedin.com/in/swati-bhatia-bb69b6197/",
    profilePic: Swati_bhatia_3,
    linkedinPic: LinkedinPicture,
  },
  {
    name: "Neha Shenoy",
    // title:
    //   "The Playoffs, Sports Editor | Content Strategist | Creative Consultant",
    feedback:
      "My trainer, Sayanta, was really helpful throughout my journey. He was always supportive, guiding me through any challenges and making sure I understood each step of the course.The course was amazing, and thanks to it, I was able to start my own YouTube channel. That’s definitely been the best part of the experience!",
    linkedin: "LinkedIn",
    linkedinURL: "https://www.linkedin.com/in/neha-shenoy-a130b0280/",
    profilePic: Neha,
    linkedinPic: LinkedinPicture,
  },

  // {
  //   name: "Tanvi Takane",
  //   title: "KheloMore Tukrani, Sports Analyst",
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
              <img src={RightArrow} alt="Next" />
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
              className={`${styles.dot} ${index === currentIndex ? styles.activeDot : ""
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
//   const [modalOpen, setModalOpen] = useState(false);
//   const [selectedTestimonial, setSelectedTestimonial] = useState(null);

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
//   const prevRef = useRef(null);
//   const nextRef = useRef(null);

//   return (
//     <div className={styles.fullcontainer}>
//       <div className={styles.container}>
//         <h3 className={styles.subtitle}>Discover the Impact of our Programs</h3>

//         <div className={styles.singlecontainer}>
//           <h3 className={styles.title1}>Real Stories, Real Success</h3>

//           {/* Custom Navigation Buttons */}

//           {testimonials?.length > 3 && (
//             <div className={styles.controls}>
//               <button
//                 ref={prevRef}
//                 className={`${styles.arrow} ${styles.left}`}
//               >
//                 <img src={LeftArrow} alt="Previous" />
//               </button>
//               <button
//                 ref={nextRef}
//                 className={`${styles.arrow} ${styles.right}`}
//               >
//                 <img src={RightArrow} alt="Next" />
//               </button>
//             </div>
//           )}
//         </div>

//         <Swiper
//           modules={[Navigation, Pagination]}
//           slidesPerView={1}
//           spaceBetween={20}
//           navigation={{
//             prevEl: prevRef.current,
//             nextEl: nextRef.current,
//           }}
//           pagination={{ clickable: true }}
//           breakpoints={{
//             640: { slidesPerView: 2 }, // Tablet
//             1024: { slidesPerView: 3 }, // Desktop
//           }}
//           className={`${styles.carousel} pagination-spacing`}
//           onSwiper={(swiper) => {
//             setTimeout(() => {
//               swiper.params.navigation.prevEl = prevRef.current;
//               swiper.params.navigation.nextEl = nextRef.current;
//               swiper.navigation.init();
//               swiper.navigation.update();
//             });
//           }}
//         >
//           {testimonials.map((testimonial, index) => (
//             <SwiperSlide key={index} className={styles.card}>
//               <div className={styles.profiledetailcontainer}>
//                 <img
//                   src={testimonial.profilePic}
//                   alt={`${testimonial.name}'s profile`}
//                   className={styles.profilePic}
//                 />
//                 <div className={styles.profileinfo}>
//                   <p className={styles.name}>{testimonial.name}</p>
//                   <p className={`${styles.title} line-clamp-2`}>
//                     {testimonial.title}
//                   </p>
//                 </div>
//               </div>
//               {/* Horizontal Line */}
//               <hr className={styles.linedivider} />

//               <p className={styles.feedback}>
//                 {testimonial.feedback.slice(0, 163)}...
//                 <a
//                   className={styles.readMore}
//                   onClick={(e) => {
//                     e.preventDefault(); // Prevent default navigation behavior of <a> tags
//                     openModal(testimonial);
//                   }}
//                   href="#"
//                 >
//                   Read More
//                 </a>
//               </p>

//               <div className={styles.linkedinbox}>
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
//             </SwiperSlide>
//           ))}
//         </Swiper>

//         {/* Modal */}
//         {modalOpen && selectedTestimonial && (
//           <div className={styles.modalOverlay} onClick={closeModal}>
//             <div
//               className={styles.modal}
//               // style={{ width: "1251px", height: "358px" }}
//               onClick={(e) => e.stopPropagation()}
//             >
//               <button className={styles.closeButton} onClick={closeModal}>
//                 ✖
//               </button>

//               <div className={styles.modalprofiledetailcontainer}>
//                 <img
//                   src={selectedTestimonial.profilePic}
//                   alt={`${selectedTestimonial.name}'s profile`}
//                   className={styles.modalProfilePic}
//                 />

//                 <div className={styles.modalprofileinfo}>
//                   <h4 className={styles.modalName}>
//                     {selectedTestimonial.name}
//                   </h4>
//                   <p className={styles.modalTitle}>
//                     {selectedTestimonial.title}
//                   </p>
//                 </div>
//               </div>

//               <hr className={styles.modallinedivider} />
//               <p className={styles.modalFeedback}>
//                 {selectedTestimonial.feedback}
//               </p>

//               <div className={styles.linkedinbox2}>
//                 <img
//                   src={selectedTestimonial.linkedinPic}
//                   alt="LinkedIn Logo"
//                   className={styles.linkedinPic}
//                 />
//                 <a
//                   href={selectedTestimonial.linkedinURL}
//                   target="_blank"
//                   rel="noopener noreferrer"
//                   className={styles.linkedin}
//                 >
//                   {selectedTestimonial.linkedin}
//                 </a>
//               </div>
//             </div>
//           </div>
//         )}
//       </div>
//     </div>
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
