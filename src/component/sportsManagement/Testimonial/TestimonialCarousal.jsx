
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
import icons from '../../../icons/icons';
import { Paresh_Mahapatra,Gautham, Krupa_Choksi, Kalyaniblankimg, Aniket_Shinde, Sudharshan_Sridharan, Yashraj_Kulkarni, Nitin_Murage,Arvindh_Sukumar,
    Aaniqa_Hemnani,CA_Aneesh_Chitale,Vivek_Tyagi,Sayanta_Sengupta,Anusha_Ramachandran,Kshiteej_Kulkarni,Sayem_Hosen,Bi_quote,
    Vigneshram,
    Deep_Gadhia,
    PranavKhandale1,
    OkechukwuJamal_Linkedin,
    SayemHossen,
    JunaidAhmed,
    NeeravWadhwani,
    AllenJames,} from '../../../images/images'

const AlumniStoriesOfSuccess=[
  {img:Vigneshram,name:'Vigneshram',role:'Intern',stories:`🌟 Thrilled to announce my completion of the Sports Analytics course conducted by Srishty Jain and the entire CoLLearn team ,  under the invaluable guidance of Gaurav Sundararaman.
Throughout the course, I worked on hands on projects in cricket, football, and tennis, collaborating with two renowned industry companies to gain practical experience.`,link: 'https://www.linkedin.com/posts/vigneshram-s-4003a0203_sports-analytics-certification-activity-7172931073595625472-MPa4?utm_source=share&utm_medium=member_desktop'},
{img:PranavKhandale1,name:'Pranav Khandale',role:'Intern',stories:`Last few months have been pretty exciting with CoLLearn, Thanks to Gaurav Sundararaman and Roshan Shetty I got a complete different perspective over sports. After a long time I felt that i had taken a right decisions to enrol for the Sports Analysis and Sports Commentary courses. Don't know how far would i go, but trust me this has been an excellent start to a new career. Thanks Srishty Jain, CFA, CAIA for providing this platform.`,link: 'https://www.linkedin.com/posts/pranav-khandale-22167213_last-few-months-have-been-pretty-exciting-activity-6778339853491855360-r6ym'},
  {img:Deep_Gadhia,name:'Deep Gadhia',role:'Editorial Analyst',stories:`I’m delighted to share that I’m starting a new position as an Editorial Analyst at Disney Star and ESPN Cricinfo! 
Looking forward to the exciting opportunities ahead and working with the wonderful team. Would like to thank Gaurav Sundararaman, Srishty Jain and CoLLearn for this opportunity and the constant guidance throughout. Really grateful to them! `,link: 'https://www.linkedin.com/posts/vigneshram-s-4003a0203_sports-analytics-certification-activity-7172931073595625472-MPa4?utm_source=share&utm_medium=member_desktop'},
    {img:SayemHossen,name:'Sayem Hossen',role:'Performance Analyst',stories:`Just finished a course on Sports Analytics with Gaurav Sundararaman by CoLLearn.
I really appreciate Gaurav Sundararaman  to incorporate most of the topics and explain in such an organized and simple manner. As Cricket Coach I just understand Cricket Analysis.  Even as a person with no prior analytical knowledge of other Sports like : Football, Tennis, Table Tennis, Hockey & Other Sports , it was really comfortable for me to follow each of the Classes. I generally enjoyed the course and I think that it's a good option to start working Sports Data Analytics. I would recommend the course to everyone who wants to grasp basic to intermediate level skill in Sports Analytics
I'd like to thank Srishty Jain, CFA, CAIA for arranging this amazing course. Looking forward to use everything that I've learnt from the course.
All the best CoLLearn`,link: 'https://www.linkedin.com/posts/sayem-hosen-61065b17_sports-analytics-activity-6807361475615846400-OLwf?utm_source=share&utm_medium=member_desktop'},
      {img:OkechukwuJamal_Linkedin,name:'Okechukwu Jamal',role:'Team Performance Analyst',stories:`We don’t stop learning!! Finally got certified as a Sport Analyts by CoLLearn under the guidance and mentorship of Gaurav Sundararaman. I have always wanted to tow the line of Sport Performance analysis but didn’t know how to go about it until I came in contact with Mrs. Srishty Jain who encouraged me to partake in the course and trust me I didn’t regret one bit. Thank you Gaurav Sundararaman for the wonderful lectures and hands on project that put us all on our feet. And also to CoLLearn, thank you so much for bringing this course close to me. Indeed their is no distance in learning.`,link: 'https://www.linkedin.com/posts/okechukwu-jamal-onwudiwe-471828182_we-dont-stop-learning-finally-got-certified-activity-7094768914626191360-I9E3?utm_source=share&utm_medium=member_desktop'},
        {img:JunaidAhmed,name:'Junaid Ahmed',role:'Commentary',stories:`An early morning call from Srishty Jain on 7th Sept gave me a chance to step into something I’m truly passionate about. In just 30 days, I’ve had the honor of calling 2 junior national finals, 3 semi-finals, and 32 other matches. Today, I had the privilege of lending my voice to the prestigious 77th Santosh Trophy, a legacy of Indian football since 1941. Thank you, Srishty Jain and CoLLearn, for making this incredible journey possible!`,link: 'https://www.linkedin.com/posts/junaid-ahmed-4ba85613a_an-early-morning-call-on-7th-sept-from-srishty-activity-7116663271264325633-Ys3z?utm_source=share&utm_medium=member_desktop'},
          {img:NeeravWadhwani,name:'Neerav Wadhwani',role:'Commentary',stories:`CoLLearn is a platform connecting 1000s of students and professionals with India's expanding sports industry. It's a one-stop shop for exploring niche sports careers, offering resources and a like-minded community`,link: 'https://www.linkedin.com/in/nirav-wadhwani-10398217a/'},
            {img:AllenJames,name:'Allen James',role:'Commentary',stories:`Since my first gig in Jan’24 last year with the IDFC Deaf Women’s T10 League, I’ve covered multiple local tournaments (>10)
( cricket, football).Covered the Rugby Nationals held in Pune last year. And right now I’ve just landed in Uttarakhand for the 38th National Games organised by the Ministry of Youth Affairs and Sports. 
I’m with the Rugby team as a commentator for their games. Will be starting on the 29th January.`,link: 'https://www.linkedin.com/in/allen-james-524a27216/'},
//     {img:Paresh_Mahapatra,name:'Paresh Mahapatra ',role:'Sports Analytics',stories:`As someone who has always had a passion for Cricket from childhood, I recently completed a Sports Analytics course with CoLLearn to deepen my understanding of how data and video analysis are transforming the game. The course gave me invaluable insights into how data-driven decisions shape strategies in cricket and other sports.

// I had the privilege of engaging with Gaurav Sundararaman, discussing the critical role Data Analysts play in cricket, and learning the finer details of the job. Additionally, Madan Rajagopal provided an exciting glimpse into the Ludimos app they've developed, which is currently employed by various cricket teams to enhance performance.

// A special thanks to Srishty Jain and the CoLLearn team for making this course accessible and for creating a platform to learn from such incredible professionals. Beyond the learning, I also had the opportunity to connect with a group of talented individuals like Susan DSilva, and Zoshua Colah and at the same time made some great friends, who share the same passion.

// I am excited to take this knowledge forward and enrich my passion for Cricket !!!`, link: 'https://www.linkedin.com/posts/paresh-mahapatra-4b3285153_as-someone-who-has-always-had-a-passion-for-activity-7253447711302078464-7hKD/?utm_source=share&utm_medium=member_desktop'},

//     {img:Gautham,name:'Gautham V A ',role:'Sports Analytics',stories:'Thrilled to announce that I\'ve successfully completed the Sports Analytics Course by CoLLearn. A huge thanks to Gaurav Sundararaman for the excellent instruction and Srishty Jain for the opportunity. Onward and upward! ', link: 'https://www.linkedin.com/posts/gautham-v-a-156022255_sportsanalytics-dataanalytics-collearn-activity-7226242688478498816-rjnx/?utm_source=share&utm_medium=member_desktop'},

//     // {img:Krupa_Choksi,name:'Krupa Choksi ',role:'Cricket Umpiring',stories:`I am thrilled to share that I have successfully completed Cricket Umpiring Certification from CoLLearn.\nThis certification not only marks a significant milestone in my sports career but also fuels my passion for cricket. The knowledge and experience gained will undoubtedly contribute`},

//     {img:Kalyaniblankimg,name:'Yanni (Kalyani)',role:'Sports Journalism',stories:'Just completed a Sports Journalism Program with CoLLearn which was so much fun and loads of learning. Thank you to Sayanta Sengupta Srishty Jain Rica Roy for this excellent program and would definitely recommend it!'},

//     {img:Aniket_Shinde,name:'Aniket Shinde',role:'Sports Analytics',stories:'The last few weeks have been an inspiration and a massive awakening for me as I experienced the use of data and analytics in Sports. Having played competitive cricket, I was curious to know more about the role of analytics in sports. Gaurav Sundararaman, Senior Data Analyst, ESPN along with CoLLearn, Srishty Jain, CFA, CAIA imparted an exceptional program which introduced the best in class analytics and techniques used in modern day sports. Worked on several projects which ranged from Strategizing Chennai Super Kings (CSK) Kings 2021 IPL comeback strategy, identifying the GOAT in Tennis - Roger Federer - Rafael Nadal - Novak Djokovic and executing some sharp video analytics in soccer. And it didnot end there, got a real low down of how data is used by Indian Cricket Team, Indian Premier League, through some fascinating case studies. Never did I realize there was an ocean of opportunities for me to bring my passion and analytics together.A new journey BEGINS... ', link: 'https://www.linkedin.com/posts/aaniketshinde_sportsanalytics-cricket-tennis-activity-6759252841279438848-tXf8/'},

//     {img:Sudharshan_Sridharan,name:'Sudharshan Sridharan ',role:'Sports Analytics',stories:`Being very much passionate about cricket stats and numbers I decided to do this course to get to know more about the Sports Analytics and its wide range of application in Sports industry.

// This course gave a clarity of how Sports Industry works and how it is viewed in a different perspective from the point of an analyst and the media house. Real-time case studies and class assignments have been very integral in the learning process, Thanks to my team mate Sahil Mathur who helped our team in a tough situation to deal those case studies in an effective manner.

// Thanks you Gaurav Sundararaman sir for your valuable inputs during the course and Thanks to CoLLearn team for arranging this course`, link: 'https://www.linkedin.com/posts/sudharshan-sridharan-95b5a4156_sports-analytics-ugcPost-6807267970419703808-9W4O/'},

//     {img:Yashraj_Kulkarni,name:'Yashraj Kulkarni ',role:'Cricket Umpiring',stories:'I had an absolutely lovely experience of attending and completing the hashtag#Cricket hashtag#Umpiring Fundamentals online course offered through CoLLearn and taught by sriharsha kuchimanchi. The sessions were well organized over Zoom, thanks to Srishty Jain, CFA, CAIA. It was a pleasure listening to Sriharsha, who was extremely patient in explaining the Laws of Cricket and answering all our questions to our satisfaction.I would definitely recommend this course to anyone interested in learning about the rules of the game and building a network with aspiring umpires. You can fill in the following form to express your interest in it.', link: 'https://www.linkedin.com/posts/yashraj-kulkarni-5171564b_collearn-sports-courses-activity-6738828725955178496-e60B/'},

//     {img:Nitin_Murage,name:'Nitin Murage ',role:'Cricket Umpiring',stories:`Hi, Everyone !! pleased to informed you that I have successfully completed the Cricket south Africa Level 1 Umpire Examination with 91.71%.
// I'm really thankfull to sriharsha kuchimanchi, Srishty jain , CFA, CAIA, and CoLLearn to support me reach out there .and also Thanks to Entire team of CSA .`, link: 'https://www.linkedin.com/posts/nitin-murage-4b05a211a_india-ipl-bcci-activity-6823638131628212224-13vX/'},

//     {img:Arvindh_Sukumar,name:'Arvindh Sukumar ',role:'Cricket Umpiring',stories:`The umpiring course with CoLLearn mentored by sriharsha kuchimanchi was amazing, actually before taking up this course, I thought umpiring is some boring job when compared to cricket players. But after completion of this courses and the insights given by our mentor sriharsha kuchimanchi, I love umpiring more and keen to take up this challenge ASAP. And least but not last I am grateful and thankful to Tawfiq Ismail to help me to took this course.`, link: 'https://www.linkedin.com/posts/arvindh-sukumar-bbb0a56b_umpiring-cricketnews-cricket-activity-6751537836345970688-aGMn/'},

//     {img:Aaniqa_Hemnani,name:'Aaniqa Hemnani',role:'Sports Journalism',stories:`I've always loved sports, but as I grew, I discovered another passion: writing. Why not combine two of my favourite things and create a career out of it? This is how I considered pursuing a degree in sports journalism at the university level. This course by CoLLearn was given by someone who is not only a great journalist but also a great cricketer Snehal Pradhan. Ms Snehal provided us with an overview of how multimedia sports journalism works and what we may expect from the organization. The training exposed me to a variety of writing styles and forms. Not only that, but the three-month mentorship will be quite beneficial. Can't wait to be writing as she taught this IPL season!

// Thank you for having such effective courses CoLLearn 

// Special thanks to Srishty Jain, CFA, CAIA and Tawfiq Ismail! `, link: 'https://www.linkedin.com/posts/aaniqa-hemnani-8263b11b7_journalism-sports-career-activity-6845286280830431232-CaZI/'},

//     {img:CA_Aneesh_Chitale,name:'CA Aneesh Chitale ',role:'Sports Commentary',stories:`I am an extremely passionate guy when it comes to sports especially cricket and football. I had this thought of somehow trying to enter this industry, when I came across this education management startup CoLLearn managed by Srishty Jain, CFA, CAIA who is its founder and CEO, who were offering a course around Sports Commentary and Broadcasting with Roshan Shetty as our Instructor, who is a National Sports Commentator and Presenter. I must say it was an absolute pleasure to be a part of this. It was quite comprehensive covering the overview of the functioning of sports industry, different tips, nuances, skills and approach required to be a successful commentator, host/ co- host of a TV channel/ show, was highly interactive, including coming up with practical assignments for practice. So overall, it was a great learning experience coupled with fun and that I would like to thank the CoLlearn team for coming up with such unique interesting course. Cheers!`, link: 'https://www.linkedin.com/posts/ca-aneesh-chitale-004795191_i-am-an-extremely-passionate-guy-when-it-activity-6780894713202413568-sPyD/'},

//     {img:Vivek_Tyagi,name:'Vivek Tyagi',role:'Sports Commentary',stories:`One day I saw a post on LinkedIn about a course on sports broadcasting and commentary from CoLLearn, being a cricket enthusiast myself and knowing how big part commentary play in live sports, my curiosity motivated me to know more nuances about it and I registered myself without a second thought.

// Now after completing and attaining the classes over the span of 4 weeks , I can say I got to learn a lot about the field , loved each piece of information told by Roshan Shetty. Really enjoyed and looked forward to his each and every session. Most importantly made some really cool friends and get to learn form them along the way.

// Thank you Srishty for providing this amazing platform.`, link: 'https://www.linkedin.com/posts/vivektyagi21_vivek-certificate-activity-6778294628027260928-QuI8/'},

//     {img:Sayanta_Sengupta,name:'Sayanta Sengupta',role:'Sports Commentary',stories:`Completed an insightful, detailed and practical-oriented sports broadcasting course organized by CoLLearn and Roshan Shetty sir. My aim in life is to get into the sports broadcasting industry and there was absolutely no better way I could get an insight and top-class advice than this amazing course. 
//  A huge shout-out to Srishty Jain, CFA, CAIA ma'am and Team CoLLearn for successfully organizing this course and I would like to convey my gratitude and appreciation to Roshan Shetty sir for his valuable advices. A stalwart in the sports broadcasting industry, sir gave us his first-hand experiences and knowledge, which really helped us dive deep into this enigmatic world of sports broadcasting! :D`, link: 'https://www.linkedin.com/posts/sayanta-sengupta-0970791b1_completed-an-insightful-detailed-and-practical-oriented-activity-6777985234446102528-2Lj5/'},

//     {img:Anusha_Ramachandran,name:'Anusha Ramachandran ',role:'Sports Journalism',stories:`I am so happy to have completed the Sports journalism course by Snehal Pradhan, conducted by CoLLearn.
// I enjoy talking, writing, reading about sports and used to do it without any guidance. Hence, decided to take up this course & it was a superb decision!
// The course covered writing, video & podcasts and provided a well rounded view of the journalism opportunities. 
// The structure was brilliant & it flowed seamlessly from one part to the other.
// Snehal also told us the ground realities of the journalism world & gave some incredible tips to start/progress in the field.
// We all think writing, creating videos or podcasts are too complicated.
// Just attend this course and it will open your eyes to the endless opportunities that exist in journalism.

// All this, with a lot of fun!

// Thank you Snehal Pradhan & Srishty Jain, CFA, CAIA for this wonderful course!
// I thoroughly enjoyed it!`, link: 'https://www.linkedin.com/posts/anusha-ramachandran-50a4779_sports-journalism-completion-certificate-activity-6823477130727448576-v8l2/'},

//     {img:Kshiteej_Kulkarni,name:'Kshiteej Kulkarni ',role:'Cricket Umpiring',stories:`I Have Cleared The Cricket South Africa Level 1 Umpire's Exam..... \nA Big Thanks To sriharsha kuchimanchi Sir & Srishty Jain, CFA, CAIA Mam, For The Guidence & Team CoLLearn For Providing Golden Platform🙏🏻.....`, link: 'https://www.linkedin.com/posts/kshiteej-kulkarni-744082210_i-have-cleared-the-cricket-south-africa-level-activity-6814949315958624256-PdYI/'},

//     {img:Sayem_Hosen,name:'Sayem Hosen ',role:'Sports Analytics',stories:`I am really happy to inform you that I have completed my course on "Analyze and Visualise Cricket using Tableau " .

// I really appreciate CoLLearn Instructor Zoshua Colah to incorporate most of the topics and explain in such an organised and simple manner. Even as a person with no prior knowledge of Tableau, it was really comfortable for me to follow each of the Classes. I generally enjoyed the course and I think that it's a good option to start working with Tableau.

// I'd like to thank Srishty Jain, CFA, CAIA for arranging this amazing course. Looking forward to use everything that I've learnt from the course.

// I would recommend the course to everyone who wants to grasp basic to intermediate level skill in Analyze & Visualize Cricket using Tableau.

// All the best CoLLearn.`, link: 'https://www.linkedin.com/posts/sayem-hosen-61065b17_analyze-activity-6795060127591485440-vTuP/'},

]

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

// const openModal = (testimonial) => {
//   setSelectedTestimonial(testimonial);
//   setModalOpen(true);
// };

// const closeModal = () => {
//   setModalOpen(false);
//   setSelectedTestimonial(null);
// };

//   return (
//     <div className={styles.fullcontainer}>
//     <div className={styles.container}>
//       <h3 className={styles.subtitle}>Discover the Impact of our Programs</h3>

//       <div className={styles.singlecontainer}>
//       <h3 className={styles.title1}>Real Stories, Real Success</h3>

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
//                     <div
//                       className={styles.cards}
//                       style={{ "--current-index": currentIndex }}
//                     >
//                       {AlumniStoriesOfSuccess.map((testimonial, index) => (
//                         <div
//                           key={index}
//                           className={`${styles.card} ${
//                             index === currentIndex ? styles.active : styles.inactive
//                           }`}
//                         >
            
//                         <div className={styles.profiledetailcontainer}>  
//                           <img
//                             src={testimonial.img}
//                             alt={`${testimonial.name}'s profile`}
//                             className={styles.profilePic}
//                           />
//                         <div className={styles.profileinfo}>  
//                           <p className={styles.name}>{testimonial.name}</p>
//                           {/* <p className={styles.title}>{testimonial.title}</p> */}
//                          </div> 
            
//                       </div>    
//                             {/* Horizontal Line */}
//                             <hr className={styles.linedivider} />
                              
            
            
//             <p className={styles.feedback}>
//               {testimonial.stories.slice(0, 163)}...
//               <a
//                 className={styles.readMore}
//                 onClick={(e) => {
//                   e.preventDefault(); // Prevent default navigation behavior of <a> tags
//                   openModal(testimonial);
//                 }}
//                 href="#"
//               >
//                 Read More
//               </a>
//             </p>
            
            
//                           <div className={styles.linkedinbox}>
//                           <img
//                             src={LinkedinPicture}
//                             alt="LinkedIn Logo"
//                             className={styles.linkedinPic}
//                           />
//                           <a
//                             href={testimonial.link}
//                             className={styles.linkedin}
//                             target="_blank"
//                             rel="noopener noreferrer"
//                           >
//                             Linkedin
//                           </a>
//                           </div>
//                         </div>
//                       ))}
//                     </div>
//                   </div>
            
                   
                  
            
//               {/* Modal */}
//               {modalOpen && selectedTestimonial && (
//                 <div className={styles.modalOverlay} onClick={closeModal}>
//                   <div
//                     className={styles.modal}
//                     // style={{ width: "1251px", height: "358px" }}
//                     onClick={(e) => e.stopPropagation()}
//                   >
//                     <button className={styles.closeButton} onClick={closeModal}>
//                       ✖
//                     </button>
            
//                     <div className={styles.modalprofiledetailcontainer}> 
//                     <img
//                       src={selectedTestimonial.img}
//                       alt={`${selectedTestimonial.name}'s profile`}
//                       className={styles.modalProfilePic}
//                     />
            
//                   <div className={styles.modalprofileinfo}>  
//                     <h4 className={styles.modalName}>{selectedTestimonial.name}</h4>
//                     {/* <p className={styles.modalTitle}>{selectedTestimonial.title}</p> */}
//                    </div>
//                    </div>
            
            
//                     <hr className={styles.modallinedivider} />
//                     <p className={styles.modalFeedback}>{selectedTestimonial.stories}</p>
            
            
//                     <div className={styles.linkedinbox2}>
//                     <img
//                         src={LinkedinPicture}
//                         alt="LinkedIn Logo"
//                         className={styles.linkedinPic}
//                       />
//                     <a
//                       href={selectedTestimonial.link}
//                       target="_blank"
//                       rel="noopener noreferrer"
//                       className={styles.linkedin}
//                     >
                     
//                       Linkedin
//                     </a>
//                     </div>
                    
            
//                   </div>
//                 </div>
                
//               )}

//  {/* Dots */}
//       <div className={styles.dots}>
//         {AlumniStoriesOfSuccess.map((_, index) => (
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


const TestimonialsCarousel2 = () => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [modalOpen, setModalOpen] = useState(false);
  const [selectedTestimonial, setSelectedTestimonial] = useState(null);

  const handleNext = () => {
    setCurrentIndex((prevIndex) => (prevIndex + 1) % AlumniStoriesOfSuccess.length);
  };

  const handlePrev = () => {
    setCurrentIndex((prevIndex) => (prevIndex - 1 + AlumniStoriesOfSuccess.length) % AlumniStoriesOfSuccess.length);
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
          <div className={styles.cards} style={{ "--current-index": currentIndex }}>
            {AlumniStoriesOfSuccess.map((testimonial, index) => (
              <div
                key={index}
                className={`${styles.card} ${index === currentIndex ? styles.active : styles.inactive}`}
              >
                <div className={styles.profiledetailcontainer}>
                  <img src={testimonial.img} alt={`${testimonial.name}'s profile`} className={styles.profilePic} />
                  <div className={styles.profileinfo}>
                    <p className={styles.name}>{testimonial.name}</p>
                  </div>
                </div>
                <hr className={styles.linedivider} />
                <p className={styles.feedback}>
                  {testimonial.stories.slice(0, 163)}...
                  <a className={styles.readMore} onClick={(e) => { e.preventDefault(); openModal(testimonial); }} href="#">
                    Read More
                  </a>
                </p>
                <div className={styles.linkedinbox}>
                  <img src={LinkedinPicture} alt="LinkedIn Logo" className={styles.linkedinPic} />
                  <a href={testimonial.link} className={styles.linkedin} target="_blank" rel="noopener noreferrer">
                    Linkedin
                  </a>
                </div>
              </div>
            ))}
          </div>
        </div>
        {modalOpen && selectedTestimonial && (
          <div className={styles.modalOverlay} onClick={closeModal}>
            <div className={styles.modal} onClick={(e) => e.stopPropagation()}>
              <button className={styles.closeButton} onClick={closeModal}>✖</button>
              <div className={styles.modalprofiledetailcontainer}>
                <img src={selectedTestimonial.img} alt={`${selectedTestimonial.name}'s profile`} className={styles.modalProfilePic} />
                <div className={styles.modalprofileinfo}>
                  <h4 className={styles.modalName}>{selectedTestimonial.name}</h4>
                </div>
              </div>
              <hr className={styles.modallinedivider} />
              <p className={styles.modalFeedback}>{selectedTestimonial.stories}</p>
              <div className={styles.linkedinbox2}>
                <img src={LinkedinPicture} alt="LinkedIn Logo" className={styles.linkedinPic} />
                <a href={selectedTestimonial.link} target="_blank" rel="noopener noreferrer" className={styles.linkedin}>
                  Linkedin
                </a>
              </div>
            </div>
          </div>
        )}
        <div className={styles.dots}>
          {AlumniStoriesOfSuccess.map((_, index) => (
            <span
              key={index}
              className={`${styles.dot} ${index === currentIndex ? styles.activeDot : ""}`}
              onClick={() => setCurrentIndex(index)}
            ></span>
          ))}
        </div>
      </div>
    </div>
  );
};

export default TestimonialsCarousel2;
