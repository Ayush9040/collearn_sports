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
import Swati_bhatia_3 from "../../../assets/Swati_bhatia_3.jpg";
import rishi_ramsai from "../../../assets/rishi_ramsai.jpg";
import GauriDhandharphale from "../../../assets/GauriDhandharphale.png";
import Sagar_raghavendra from "../../../assets/Sagar Raghavendra 02.jpeg"
import hariharan from "../../../assets/hariharan.jpg";
import erfanullah from "../../../assets/Erfanullah Syed.jpg"
import prashant from "../../../assets/Prashantbapat.jpeg"
import nitin_2 from "../../../assets/Nithini_hca.jpg"
import arvindh_2 from "../../../assets/arvindh_2.jpg";
import yashraj_2 from "../../../assets/yashraj_2.jpg";
import rohan_2 from "../../../assets/Rohan Hulyalkar - Cricket Umpiring trainer and mentor.jpeg"
import Girish_Thorwade from "../../../assets/Girish Thorwade_2.png"
import Balaganesh from "../../../assets/Balaganesh.jpeg"
import Aditya from "../../../assets/Aditya Srikar.jpg"
import SandeepChavan from "../../../assets/Sandeep S R.jpg"
import RohitHande from "../../../assets/Rohit Hande - PDCA.jpg"
import SayakDas from "../../../assets/Sayak Das.jpg"
import KshiteejKulkarni from "../../../assets/Kshiteej Kulkarni.png"
import YogeshAyyappan from "../../../assets/Yogesh Ayyappa.jpg"
import ManishBhatt from "../../../assets/Manish Bhatt.jpg"
import SiddharthPanwar from "../../../assets/Siddharth Panwar.jpg"
import Bhavya from "../../../assets/Bhavya Nailwal.jpg"
import Ramesh from "../../../assets/Remesh R Krishnan -  MCA, CSA.jpg"

const testimonials = [
  {
    name: "Erfanullah Syed",
    // title: "ICC Level 1 Coach. Cricket Australia Level 2 Coach",
    feedback:
      "CoLLearn’s Cricket Umpiring course played a key role in shaping my career. The knowledge and skills I gained under Sriharsha K’s mentorship helped me officiate over 500 matches in prestigious tournaments like the US Open, MiLC, and ICC events. I’ve also had the privilege of mentoring future umpires and helping implement technologies like DRS in my work. The course gave me the confidence and tools to progress to national and international levels, and I’m grateful for the guidance that continues to shape my career. Highly recommend for anyone serious about umpiring!",
    linkedin: "LinkedIn",
    linkedinURL:
      "https://www.linkedin.com/posts/erfanullah-syed-8361a818_cricket-south-africa-level-1-umpires-certificate-activity-6823345140548087808-ZS2Q/",
    profilePic: erfanullah,
    linkedinPic: LinkedinPicture,
  },
  {
    name: "Rishi Ramsai",
    // title: "Assistant Manager@ Genpact",
    feedback:
      "Very happy and exciting to complete the course on Cricket Umpiring. Well designed course with Video Analysis and thorough insights on all MCC laws and different playing conditions.",
    linkedin: "LinkedIn",
    linkedinURL:
      "https://www.linkedin.com/posts/rishi-ramsai-0a1800b8_very-happy-and-exciting-to-complete-the-course-activity-6769504006260817920-NTYD",
    profilePic: rishi_ramsai,
    linkedinPic: LinkedinPicture,
  },
  {
    name: "Gauri Dhandarphale",
    // title: "Assistant Manager@ Genpact",
    feedback:
      "CoLLearn and Sriharsha Kuchimanchi, Happy to have successfully completed the Umpiring course conducted by Collearn.",
    linkedin: "LinkedIn",
    linkedinURL:
      "https://www.linkedin.com/posts/gauridhongde_cricketnews-umpire-activity-6751537634289479680-ynKq?utm_source=share&utm_medium=member_desktop",
    profilePic: GauriDhandharphale,
    linkedinPic: LinkedinPicture,
  },
  {
    name: "Sagar Raghavendra",
    title: "Senior Analyst at Dell EMC",
    feedback:
      "It's was really amazing to be part of Cricket Umpiring course I really learnt a lot, being a differently able person I don't know if I get an opportunity or not but the course and my certificate and the Collearn team made me more comfortable and gave me very good platform. so thanks a lot for giving me this opportunity.",
    linkedin: "LinkedIn",
    linkedinURL:
      "https://www.linkedin.com/posts/sagar-raghavendra-76282969_hello-sriharsha-sir-colearn-team-its-activity-6738837895844630528-FRKI",
    profilePic: Sagar_raghavendra,
    linkedinPic: LinkedinPicture,
  },
  {
    name: "Rohan Hulyalkar",
    // title: "Senior Analyst at Tetra Pak - Wireless (CWNA)",
    feedback:
      "I am happy to inform that I have achieved a new certification: Cricket South Africa Level 1 Umpiring from Cricket South Africa Special thanks to Tom Mokorosi and his wonderful team. I would also like to thank sriharsha kuchimanchi & Srishty Jain for their encouragement. CoLLearn",
    linkedin: "LinkedIn",
    linkedinURL:
      "https://www.linkedin.com/feed/update/urn:li:activity:7104857242516004864/?updateEntityUrn=urn%3Ali%3Afs_feedUpdate%3A%28V2%2Curn%3Ali%3Aactivity%3A7104857242516004864%29",
    profilePic: rohan_2,
    linkedinPic: LinkedinPicture,
  },
  {
    name: "Girish Thorwade",
    // title: "Match Official @ Mumbai Cricket Association",
    feedback:
      "🏏 Thrilled to Announce: I've successfully passed the Level 1 Umpiring Exam conducted by Cricket South Africa Western Province Cricket Umpires Association! 🎉📜 This marks a significant milestone in my cricketing journey, and I'm excited to take on new challenges in the world of cricket umpiring. A big shoutout to CoLLearn sriharsha kuchimanchi Srishty Jain Tom Mokorosi and everyone who supported me along the way! 🙏🙌",
    linkedin: "LinkedIn",
    linkedinURL:
      "https://www.linkedin.com/posts/girish-thorwade-7b233015a_level-1-activity-7108132173655793665-FOa2?utm_source=share&utm_medium=member_desktop",
    profilePic: Girish_Thorwade,
    linkedinPic: LinkedinPicture,
  },
  {
    name: "Hariharan Sankaranarayanan",
    title: "Senior Analyst at CRISIL",
    feedback:
      "I’ve always had a fond passion for cricket. Though I couldn’t pursue cricket, due to my academic commitments, I’ve always wanted to do something relating to the game and umpiring in particular. That’s when I found about this course through a like-minded friend, to do something I am passionate about. The course was an eye-opener, covering from the laws of the game to handling match situations, with various anecdotes in between.",
    linkedin: "LinkedIn",
    linkedinURL:
      "https://www.linkedin.com/posts/hariharan-sankaranarayanan-9aba46187_ive-always-had-a-fond-passion-for-cricket-activity-6739507329919787009-uebJ",
    profilePic: hariharan,
    linkedinPic: LinkedinPicture,
  },
  {
    name: "Prashant Bapat",
    // title: "Transnational Institute of Sports and Management",
    feedback:
      "It was an amazing course by Sriharsha Kuchimanchi Sir. Got to learn so many new things. Many things were not known in umpiring to me. Got excellent coaching with different videos which were really helpful. Thank you for expanding my knowledge",
    linkedin: "LinkedIn",
    linkedinURL:
      "https://www.linkedin.com/posts/prashant-bapat-bb19a7202_umpire-kudos-thankyou-activity-6751706280123015168-0h7k",
    profilePic: prashant,
    linkedinPic: LinkedinPicture,
  },
  {
    name: "Nitin Murage",
    // title: "Sports Analyst",
    feedback:
      "Hii today it was great day for me cause of I completed my Cricket Umpiring course under the Guidance of Sriharsha Sir. every weekend it was Nice , knowledgeable session for us.",
    linkedin: "LinkedIn",
    linkedinURL:
      "https://www.linkedin.com/posts/nitin-murage-4b05a211a_collearn-sriharsha-kuchimanchi-srishty-jain-activity-6769309188049944576-SGVF/",
    profilePic: nitin_2,
    linkedinPic: LinkedinPicture,
  },
  {
    name: "Yashraj Kulkarni",
    title: "Postdoc Københavns Universitet - University of Copenhagen",
    feedback:
      "I had an absolutely lovely experience of attending and completing the #Cricket #Umpiring online course offered through CoLLearn and taught by sriharsha kuchimanchi. The sessions were well organized over Zoom, thanks to Srishty Jain, CFA, CAIA. It was a pleasure listening to Sriharsha, who was extremely patient in explaining the Laws of Cricket and answering all our questions to our satisfaction.",
    linkedin: "LinkedIn",
    linkedinURL:
      "https://www.linkedin.com/posts/yashraj-kulkarni-5171564b_collearn-sports-courses-activity-6738828725955178496-e60B",
    profilePic: yashraj_2,
    linkedinPic: LinkedinPicture,
  },
  {
    name: "Bala Ganesh",
    // title: "Frontend Developer at HCLTech",
    feedback:
      "Completed the Cricket Umpiring course with Sriharsha Kuchimanchi and CoLLearn. An overall enlightening experience along with the the feeling of content for having taken a step towards one's passion. A perfect pathway for a cricket enthusiast.",
    linkedin: "LinkedIn",
    linkedinURL:
      "https://www.linkedin.com/posts/balaganesh96_collearn-cricket-umpiring-certificate-activity-6751538393144025088-NDQk?utm_source=share&utm_medium=member_desktop",
    profilePic: Balaganesh,
    linkedinPic: LinkedinPicture,
  },
  {
    name: "Aditya Srikar",
    // title: "Frontend Developer at HCLTech",
    feedback:
      "Cricket umpiring is Something that I always wanted to explore from my age of 14. Finally, I discovered something from where I can get things started. Thanks CoLLearn for coming up with this wonderful course.",
    linkedin: "LinkedIn",
    linkedinURL:
      "https://www.linkedin.com/posts/aditya-srikar_cricket-umpiring-is-something-that-i-always-activity-6739049884202209280-3gmd/",
    profilePic: Aditya,
    linkedinPic: LinkedinPicture,
  },
  {
    name: "Sandeep Chavan",
    // title: "Frontend Developer at HCLTech",
    feedback:
      "Completed umpiring course through CoLLearn. It was an Amazing session, where was able to learn the all the Laws of cricket 🏏. Thanks to sriharsha kuchimanchi guidance. He has an abundance of Cricket knowledge. He solved all queries with calm and composed manner. I am truly inspired with Harsha cricket knowledge and would love to have similar knowledge.",
    linkedin: "LinkedIn",
    linkedinURL:
      "https://www.linkedin.com/posts/sandeep-chavan-245607157_cricketumpiring-activity-6845026268602265600-PlGn/",
    profilePic: SandeepChavan,
    linkedinPic: LinkedinPicture,
  },
  {
    name: "Rohit Hande",
    // title: "Frontend Developer at HCLTech",
    feedback:
      "Thanks sriharsha sir, sristy mam, entire collearn team and all our team mates for successful completion of this course.hope to join you in advance level as well.keep doing your good work.",
    linkedin: "LinkedIn",
    linkedinURL:
      "https://www.linkedin.com/posts/rohit-hande-74893176_thanks-sriharsha-sirsristy-mamentire-collearn-activity-6739014229422174209-5Yt0/",
    profilePic: RohitHande,
    linkedinPic: LinkedinPicture,
  },
  {
    name: "Sayak Das",
    // title: "Frontend Developer at HCLTech",
    feedback:
      "Thank you CoLLearn and sriharsha kuchimanchi providing this opportunity of learning 'Cricket Umpiring' basics and know how to make a professional career out of it. It's a great way to stay connected to the game.",
    linkedin: "LinkedIn",
    linkedinURL:
      "https://www.linkedin.com/posts/sayakdasmba_collearn-sports-courses-activity-6738828661501239296-LNvs/",
    profilePic: SayakDas,
    linkedinPic: LinkedinPicture,
  },
  {
    name: "Kshiteej Kulkarni",
    // title: "Frontend Developer at HCLTech",
    feedback:
      "I Have Cleared The Cricket South Africa Level 1 Umpire's Exam..... A Big Thanks To sriharsha kuchimanchi Sir & Srishty Jain, CFA, CAIA Mam, For The Guidence & Team CoLLearn For Providing Golden Platform🙏🏻.....",
    linkedin: "LinkedIn",
    linkedinURL:
      "https://www.linkedin.com/posts/kshiteej-kulkarni-744082210_i-have-cleared-the-cricket-south-africa-level-activity-6814949315958624256-PdYI/",
    profilePic: KshiteejKulkarni,
    linkedinPic: LinkedinPicture,
  },
  {
    name: "Yogesh Ayyappan",
    // title: "Frontend Developer at HCLTech",
    feedback:
      "Recently completed my Cricket Umpiring Course With CoLLearn ... Really a Happy Moment for every Cricket fans. And this Course Covers all the 42 laws needed for Umpiring With sriharsha kuchimanchi as a instructor who is really kind and humble.Thankyou Harsha for Instructing me for this. I also recommend CoLLearn to everyone who are looking for Career in Cricket Umpiring",
    linkedin: "LinkedIn",
    linkedinURL:
      "https://www.linkedin.com/posts/yogesh-ayyappan-ba9491188_thankyou-careers-activity-6738829172803796992-h2D3/",
    profilePic: YogeshAyyappan,
    linkedinPic: LinkedinPicture,
  },
  {
    name: "Manish Bhatt",
    // title: "Frontend Developer at HCLTech",
    feedback:
      "Thank you so much CoLLearn sriharsha kuchimanchi. For great session and nurishing my umpring skill. Which help me in future games. Now I can say I will more skillful umpire in field. Special thanks to Srishty Jain, CFA, CAIA for giving me this valuable sessions..",
    linkedin: "LinkedIn",
    linkedinURL:
      "https://www.linkedin.com/posts/manish-bhatt-62839248_thank-you-collearn-activity-6738830243357827072-bE_0/",
    profilePic: ManishBhatt,
    linkedinPic: LinkedinPicture,
  },
  {
    name: "Siddharth Panwar",
    // title: "Frontend Developer at HCLTech",
    feedback:
      "Cricket is such an amazing, outstanding, exhilarating, entertaining, exciting and curious game and when you are close to this game then what to say! Hey guys! Pleased to inform you that I have successfully cleared the Cricket South Africa level 1 umpire examination securing the first rank among the top, young and talented candidates in the world to scoring 95.65% I'm grateful to sriharsha kuchimanchi Srishty Jain, CFA, CAIA and CoLLearn to help me reach out there. Thanks Cricket South Africa n everyone for your well wishes!",
    linkedin: "LinkedIn",
    linkedinURL:
      "https://www.linkedin.com/posts/siddharth-panwar-3a69a2175_cricketsouthafrica-southafrica-india-activity-6823437078295126016-DwzJ/",
    profilePic: SiddharthPanwar,
    linkedinPic: LinkedinPicture,
  },
  {
    name: "Bhavya Nailwal",
    // title: "Frontend Developer at HCLTech",
    feedback:
      "Excellent learning expereince CoLLearn sriharsha kuchimanchi. First out of ground learning experience.",
    linkedin: "LinkedIn",
    linkedinURL:
      "https://www.linkedin.com/posts/bhavya-nailwal-6936b573_excellent-learning-expereince-collearn-sriharsha-activity-6845015957337841664-b2F_/",
    profilePic: Bhavya,
    linkedinPic: LinkedinPicture,
  },
  {
    name: "Remesh Krishnan",
    // title: "Frontend Developer at HCLTech",
    feedback:
      "Thank you CoLLearn sriharsha kuchimanchi for getting opportunity to learn more about cricket umpiring.Let's start dreaming to catch our passion",
    linkedin: "LinkedIn",
    linkedinURL:
      "https://www.linkedin.com/posts/remesh-krishnan-b2700716_cricket-umpiring-with-sriharsha-activity-6845021791447076864-06ZF/",
    profilePic: Ramesh,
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
