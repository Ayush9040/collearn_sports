
import { useState, Suspense, lazy } from "react";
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
import Vigneshram from '../../../assets/Vigneshram.jpg'
import Snighdha from "../../../assets/Snighdha.png";
import Avdhoot from '../../../assets/Avdhoot.jpg';
import Nandana from "../../../assets/Nandana.jpg";
import aaniqa from '../../../assets/aaniqa.jpeg';
import anusha from '../../../assets/anusha.jpeg';
import Swati from "../../../assets/Swati.jpg";
import Neha from '../../../assets/Neha.jpg'
import JunaidAhmed from '../../../assets/Junaid Ahmed.jpg'
import AllenJames from '../../../assets/Allen James.jpg'
import Joy from '../../../assets/Joy.jpeg'
import NeeravWadhwani from "../../../assets/Neerav Wadhwani.jpg";
import Bhavesh from "../../../assets/Bhavesh.jpg";
import Pari from '../../../assets/Pari.jpg'
import Raj from '../../../assets/Raj.jpeg'
import Ayraa from '../../../assets/Ayraa.jpg'
import Vivek_Tyagi from '../../../assets/Vivek Tyagi .png'
import SayantaSengupta1 from '../../../assets/SayantaSengupta1.jpg'
import CA_Aneesh_Chitale from '../../../assets/CA Aneesh Chitale.png'
import Rakshith from '../../../assets/Rakshith.jpg'
import Vishwaa from '../../../assets/Vishwaa.jpg'
import Krishna from '../../../assets/Krishna.jpg'
import Amit from '../../../assets/Amit.jpg'
import Erfanullah_Syed from '../../../assets/Erfanullah Syed.jpg'
import rishi_ramsai from "../../../assets/rishi_ramsai.jpg";
import GauriDhandharphale from "../../../assets/GauriDhandharphale.png";
import Sagar_raghavendra from "../../../assets/Sagar Raghavendra 02.jpeg"
import hariharan from "../../../assets/hariharan.jpg";
import erfanullah from "../../../assets/Erfanullah Syed.jpg"
import prashant from "../../../assets/Prashantbapat.jpeg"
import nitin_2 from "../../../assets/Nithini_hca.jpg"
import rohan_2 from "../../../assets/Rohan Hulyalkar - Cricket Umpiring trainer and mentor.jpeg"
import Girish_Thorwade from "../../../assets/Girish Thorwade_2.png"
import yashraj_2 from "../../../assets/yashraj_2.jpg";
import Balaganesh from "../../../assets/Balaganesh.jpeg"
import Vedant_1 from '../../../assets/Vedant_1.jpg'
import Aditya from "../../../assets/Aditya Srikar.jpg"
import SandeepChavan from "../../../assets/Sandeep S R.jpg"
import RohitHande from "../../../assets/Rohit Hande - PDCA.jpg"
import SayakDas from "../../../assets/Sayak Das.jpg"
import KshiteejKulkarni from "../../../assets/Kshiteej Kulkarni.png"
import YogeshAyyappan from "../../../assets/Yogesh Ayyappa.jpg"
import ManishBhatt from "../../../assets/Manish Bhatt.jpg"
import SiddharthPanwar from "../../../assets/Siddharth Panwar.jpg"
import { SahilMathur, ApurvEkansh, Omkar, Shahid, Aniket, Zeerak, HariPrasad, Amey, Nikhil, AshishSagar, Rohan, Sudharshan, Ankit, Akshay, Lovekush, Nakul, AswathGanesh, ShashankRamesh, Vinay, Srijay } from "../../../images/images";
// import { Deep_Gadhia, Pranav_Khandale, Vigneshram, AswathGanesh, ShashankRamesh, Vinay, SahilMathur, ApurvEkansh, Omkar, Srijay, Shahid, Aniket, Zeerak, HariPrasad, Amey, Nikhil, AshishSagar, Rohan, Sudharshan, Ankit, Akshay, Lovekush, Nakul, } from "../../../images/images";
import Bhavya from "../../../assets/Bhavya Nailwal.jpg"
import Remesh from "../../../assets/Remesh R Krishnan -  MCA, CSA.jpg"
import HariPrasadDevendran from "../../../assets/HariPrasad.jpg"
import Afzal_1 from '../../../assets/Afzal_1.jpg'
import Ardhendhu_1 from '../../../assets/Ardhendhu_1.jpeg'
import Chaya_Mughal from "../../../assets/Chaya Mughal.jpg"
import Devansh_1 from '../../../assets/Devansh_1.jpg'
// import {
  
//   Aniket,
//   Zeerak,
 
// } from "../../../images/images";
import AmeyKulkkarni from "../../../assets/Amey.jpg"



const testimonials = [
  // {
  //     name: "A Navateja Reddy",
  //     title: "Kadamba Technologies, Sports Analyst",
  //     feedback:
  //      "I received a lot of guidance in this course on Sports Analysis, which I'm striving to comprehend at work. For my findings to be more insightful, they also made me aware of several crucial factors I need to take into account and a framework I should follow when studying the sports industry. The finest part of the course is the assignment where you get to comprehend the precise scenario in Sports Analysis and it made me feel thrilled. All insights about the sector were provided with practical examples. The mentorship and Job Opportunities Provided by them are excellent I would like to personally thank my Mentor Gaurav Sundararaman for effectively directing me and Srishty Jain for guiding me through Job opportunities and network formation in the sports industry.",
  //     linkedin: "LinkedIn",
  //     linkedinURL: "https://www.linkedin.com/in/anavatejareddy/",
  //     profilePic: ANavatejaReddy,
  //     linkedinPic: LinkedinPicture,
  //   },
  //   {
  //     name: "GauravShinkar",
  //     title: "Rise Worldwide, Senior Data Analyst",
  //     feedback:
  //     "I am glad to share that I have successfully completed the course on Sports Analytics under the guidance of Gaurav Sundararaman, Senior Data Analyst at ESPN. This comprehensive course was designed to provide in-depth knowledge of the sports industry, focusing on key analytical frameworks and crucial factors to consider when studying the field. The assignments were structured to replicate real-world scenarios, enabling me to gain practical insights into Sports Analytics, which made the learning process thrilling and enriching.The mentorship provided was exceptional, and I am especially thankful to Gaurav Sundararaman for his expertise and Srishty Jain for her guidance in exploring job opportunities and building a professional network in the sports industry. This course has enhanced my skills and prepared me for better opportunities in this field.",
  //     linkedin: "LinkedIn",
  //     linkedinURL: "https://www.linkedin.com/in/gauravshinkar/",
  //     profilePic: GauravShinkar,
  //     linkedinPic: LinkedinPicture,
  //   },
  //   {
  //     name: "OkechukwuJamal",
  //     title: "Nigeria Cricket Federation, Team Performance Analyst",
  //     feedback:
  //       "Finally, I am thrilled to share that I got certified as a Sports Analyst by CoLLearn under the guidance and mentorship of Gaurav Sundararaman. This certification has been a significant milestone in my journey, as I have always aspired to pursue a career in sports analytics. The course provided me with in-depth knowledge of analytical frameworks, the crucial factors influencing the sports industry, and practical applications to solve real-world problems.Gaurav Sundararaman’s mentorship has been invaluable in enhancing my skills and understanding of this dynamic field. Additionally, I would like to thank CoLLearn for offering this structured program that not only enriched my knowledge but also provided networking and growth opportunities. This achievement motivates me to further explore and excel in the sports analytics domain.",
  //     linkedin: "LinkedIn",
  //     linkedinURL: "https://www.linkedin.com/in/okechukwujamal/",
  //     profilePic: OkechukwuJamal,
  //     linkedinPic: LinkedinPicture,
  //   },
  // {
  //   name: "Anusha Ramachandran",
  //   title: "Sports For All (SFA), Head of Customer Experience",
  //   feedback:
  //    "I am so happy to have completed the Sports journalism course by Snehal Pradhan, conducted by CoLLearn. I enjoy talking, writing, reading about sports and used to do it without any guidance. Hence, decided to take up this course & it was a superb decision! The course covered writing, video & podcasts and provided a well rounded view of the journalism opportunities. The structure was brilliant & it flowed seamlessly from one part to the other.Snehal also told us the ground realities of the journalism world & gave some incredible tips to start/progress in the field. We all think writing, creating videos or podcasts are too complicated. Just attend this course and it will open your eyes to the endless opportunities that exist in journalism. All this, with a lot of fun! Thank you Snehal Pradhan & Srishty Jain, CFA, CAIA for this wonderful course! I thoroughly enjoyed it!",
  //   linkedin: "LinkedIn",
  //   linkedinURL: "https://www.linkedin.com/in/anusha-ramachandran-50a4779/",
  //   profilePic: real_stories_linkedin1,
  //   linkedinPic: LinkedinPicture,
  // },
  // {
  //   name: "Aaniqa Hemnani",
  //   title: "The Aga Khan Academy Hyderabad, Professional Communications @ TMU",
  //   feedback:
  //   "I've always loved sports, but as I grew, I discovered another passion: writing. Why not combine two of my favourite things and create a career out of it? This is how I considered pursuing a degree in sports journalism at the university level. This course by CoLLearn was given by someone who is not only a great journalist but also a great cricketer Snehal Pradhan. Ms Snehal provided us with an overview of how multimedia sports journalism works and what we may expect from the organization. The training exposed me to a variety of writing styles and forms. Not only that, but the three-month mentorship will be quite beneficial. Can't wait to be writing as she taught this IPL season! Thank you for having such effective courses CoLLearn  Special thanks to Srishty Jain, CFA, CAIA and Tawfiq Ismail! ",
  //   linkedin: "LinkedIn",
  //   linkedinURL: "https://www.linkedin.com/in/aaniqa-hemnani-8263b11b7/",
  //   profilePic: Aaniqa_real_stories_2,
  //   linkedinPic: LinkedinPicture,
  // },
  // {
  //   name: "Swati Bhatia",
  //   title: "The Playoffs, Sports Editor | Content Strategist | Creative Consultant",
  //   feedback:
  //     "Another course done and what a course it was. Learned about the fine art of writing from one and only Snehal Pradhan. Thank You CoLLearn.",
  //   linkedin: "LinkedIn",
  //   linkedinURL: "https://www.linkedin.com/in/swati-bhatia-bb69b6197/",
  //   profilePic: Swati_bhatia_3,
  //   linkedinPic: LinkedinPicture,
  // },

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
  //     "I would like to share my learning experience with CoLLearn. The sessions were informative and engaging, with a focus on the practical applications of sports analytics.",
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
  //     "I’m delighted to inform you that I successfully completed CoLLearn’s Sports Analytics Course.",
  //   linkedin: "LinkedIn",
  //   profilePic: HemanthRajkumar,
  //   linkedinPic: LinkedinPicture,
  // },
  // {
  //   name: "Chetan Raj",
  //   title: "Sports Event Management",
  //   feedback:
  //     "Hi everyone, I’m glad to share that I successfully completed Sports Analytics Course offered by CoLLearn.",
  //   linkedin: "LinkedIn",
  //   profilePic: ChetanRaj,
  //   linkedinPic: LinkedinPicture,
  // },
 

  {
    name: "Snigdha Chatterjee",
    feedback: "I recently created a documentary on the Bengal Pro T20 League, blending my love for sports and interest in filmmaking. My mentor, Sayanta Sir, has been instrumental, offering invaluable feedback and pushing me to take creative risks. A journalism course further strengthened my foundation, providing practical experience through various assignments, including the documentary. These experiences have fueled my passion for impactful storytelling and inspired me to pursue more sports and community-related projects.",
    linkedin: "LinkedIn",
    linkedinURL: "https://www.linkedin.com/in/snigdha-chatterjee-b80a811b6/",
    profilePic: Snighdha,
    linkedinPic: LinkedinPicture,
  },
  {
    name: "Avdhoot Tisgaonkar",
    // title: "Sports Content Writer",
    feedback:
      "Sports Journalism course with CoLLearn provided a strong foundation in the principles of sports reporting, content creation, and media storytelling. It focused on enhancing my skills in crafting compelling narratives, conducting interviews, and covering live events, with a practical approach to understanding the nuances of sports media.",
    linkedin: "LinkedIn",
    linkedinURL: "https://www.linkedin.com/in/avdhoot-tisgaonkar-7b0180213/?utm_source=share&utm_campaign=share_via&utm_content=profile&utm_medium=ios_app",
    profilePic: Avdhoot,
    linkedinPic: LinkedinPicture,
  },
  {
    name: "Nandana K S",
    // title: "Sports Analyst",
    feedback:
      "Currently I'm interning at FirstSportz as a social media manager. I'm really glad that I got to do real work. Sayanta sir was simply amazing at his role as a mentor. He always gave perfect suggestions and carefully gave us feedback on our assignments. The course was really well designed covering every aspect of the beat. Classes were managed well and the assignments gave us an assessment of the real work.",
    linkedin: "LinkedIn",
    linkedinURL: "https://www.linkedin.com/in/nandana-k-s-7bba4828b/",
    profilePic: Nandana,
    linkedinPic: LinkedinPicture,
  },

  // {
  //   name: "Roshan Suvarna",
  //   title: "Sports Analyst",
  //   feedback:
  //     "The only thing I never tired of is watching, eating, and breathing sports. Completed my Sports Analytics course with CoLLearn.",
  //   linkedin: "LinkedIn",
  //   linkedinURL: "https://www.linkedin.com/posts/roshan-suvarna_team-analytics-experience-activity-7042537153423097856-tzxw?utm_source=share&utm_medium=member_desktop",
  //   profilePic: RoshanSuvarna,
  //   linkedinPic: LinkedinPicture,
  // },
  // {
  //   name: "Aditya Kulyelekhar",
  //   title: "Assistant Editor - Sports India TV",
  //   feedback:
  //     "Took up this course to learn something new in cricket and other sports. At the end of it, I am very much thankful for Gaurav Sundararaman and CoLLearn.",
  //   linkedin: "LinkedIn",
  //   linkedinURL: "https://www.linkedin.com/posts/aditya-kukalyekar-9a949b109_sportsanalytics-dataanalytics-cricket-activity-6807220902166630400-1wHc?utm_source=share&utm_medium=member_desktop",
  //   profilePic: AdityaKulyelekhar,
  //   linkedinPic: LinkedinPicture,
  // },
  // {
  //   name: "Kshitij Kumar",
  //   title: "Sports Content Writer",
  //   feedback:
  //     "I am glad to share that I have completed the course on Sports Analytics with Gaurav Sundararaman. I got a different perspective on how sports.",
  //   linkedin: "LinkedIn",
  //   linkedinURL: "https://www.linkedin.com/posts/kshitij-kumar-818b27158_sports-analytics-activity-6786987753776279552-NALs?utm_source=share&utm_medium=member_desktop",
  //   profilePic: KshitijKumar,
  //   linkedinPic: LinkedinPicture,
  // },
  // {
  //   name: "Pranav Khandele",
  //   title: "Sports Analyst",
  //   feedback:
  //     "Last few months have been pretty exciting with CoLLearn. Thanks to Gaurav Sundararaman and Rohan Shetty for their guidance.",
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

const additionalTestimonials = [

  // {
  //   name: "Vigneshram S",
  //   title: "Sports Data Analyst Intern - Spoda AI",
  //   feedback: "Thrilled to announce my completion of the Sports Analytics course conducted by Srishty Jain and the entire CoLLearn team.",
  //   linkedinURL: "https://www.linkedin.com/posts/vigneshram-s-4003a0203_sports-analytics-certification-activity-7172931073595625472-MPa4",
  //   profilePic: Vigneshram,
  //   linkedinPic: LinkedinPicture,
  // },
  
  // {
  //   name: "Avdhoot Tisgaonkar",
  //   // title: "Sports Content Writer",
  //   feedback:
  //     "Sports Journalism course with CoLLearn provided a strong foundation in the principles of sports reporting, content creation, and media storytelling. It focused on enhancing my skills in crafting compelling narratives, conducting interviews, and covering live events, with a practical approach to understanding the nuances of sports media.",
  //   linkedin: "LinkedIn",
  //   linkedinURL: "https://www.linkedin.com/in/avdhoot-tisgaonkar-7b0180213/?utm_source=share&utm_campaign=share_via&utm_content=profile&utm_medium=ios_app",
  //   profilePic: Avdhoot,
  //   linkedinPic: LinkedinPicture,
  // },
  
  

  {
    name: "Aaniqa Hemnani",
    // title: "Assistant Editor - Sports India TV",
    feedback:
      "This course by CoLLearn was given by someone who is not only a great journalist but also a great cricketer Snehal Pradhan. Ms Snehal provided us with an overview of how Multimedia Sports Journalism works and what we may expect from the organization. The training exposed me to a variety of writing styles and forms. Not only that, but the three-month mentorship will be quite beneficial. Thank you for having such effective courses CoLLearn.",
    linkedin: "LinkedIn",
    linkedinURL: "https://www.linkedin.com/posts/aaniqa-hemnani-8263b11b7_journalism-sports-career-activity-6845286280830431232-CaZI?utm_source=share&utm_medium=member_desktop",
    profilePic: aaniqa,
    linkedinPic: LinkedinPicture,
  },

  {
    name: "Anusha Ramachandran",
    // title: "Sports Content Writer",
    feedback:
      "I am so happy to have completed the Sports journalism course by Snehal Pradhan, conducted by CoLLearn. I decided to take up this course & it was a superb decision! The structure was brilliant & it flowed seamlessly from one part to the other. Snehal also told us the ground realities of the journalism world & gave some incredible tips to start/progress in the field. Just attend this course and it will open your eyes to the endless opportunities that exist in journalism. All this, with a lot of fun! Thank you, Snehal Pradhan & Srishty Jain, CFA, CAIA for this wonderful course! I thoroughly enjoyed it!",
    linkedin: "LinkedIn",
    linkedinURL: "https://www.linkedin.com/posts/anusha-ramachandran-50a4779_sports-journalism-completion-certificate-activity-6823477130727448576-v8l2?utm_source=share&utm_medium=member_desktop",
    profilePic: anusha,
    linkedinPic: LinkedinPicture,
  },

  {
    name: "Swati Bhatia",
    // title: "Sports Analyst",
    feedback:
      "Another course done and what a course it was. Learned about the fine art of writing from one and only Snehal Pradhan. Thank You CoLLearn.",
    linkedin: "LinkedIn",
    linkedinURL: "https://www.linkedin.com/posts/swati-bhatia-bb69b6197_another-course-done-and-what-a-course-it-activity-6845326900135555072-zCWw?utm_source=share&utm_medium=member_desktop",
    profilePic: Swati,
    linkedinPic: LinkedinPicture,
  },
  {
    name: "Neha Shenoy",
    // title: "Assistant Editor - Sports India TV",
    feedback:
      "My trainer, Sayanta, was really helpful throughout my journey. He was always supportive, guiding me through any challenges and making sure I understood each step of the course. The course was amazing, and thanks to it, I was able to start my own YouTube channel. That’s definitely been the best part of the experience!",
    linkedin: "LinkedIn",
    linkedinURL: "https://www.linkedin.com/in/neha-shenoy-a130b0280/",
    profilePic: Neha,
    linkedinPic: LinkedinPicture,
  },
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
    name: "Bhavesh Dodia",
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
    name: "Vivek Tyagi",
    // title: "Sports Content Writer",
    feedback:
      "One day I saw a post on LinkedIn about a course on sports broadcasting and commentary from CoLLearn, being a cricket enthusiast myself and knowing how big part commentary play in live sports, my curiosity motivated me to know more nuances about it and I registered myself without a second thought. Now after completing and attaining the classes over the span of 4 weeks , I can say I got to learn a lot about the field , loved each piece of information told by Roshan Shetty. Really enjoyed and looked forward to his each and every session. Most importantly made some really cool friends and get to learn form them along the way.",
    linkedin: "LinkedIn",
    linkedinURL: "https://www.linkedin.com/posts/vivektyagi21_vivek-certificate-activity-6778294628027260928-QuI8",
    profilePic: Vivek_Tyagi,
    linkedinPic: LinkedinPicture,
  },
  {
    name: "Sayanta Sengupta",
    // title: "Sports Content Writer",
    feedback:
      "Completed an insightful, detailed and practical-oriented sports broadcasting course organized by CoLLearn and Roshan Shetty sir. My aim in life is to get into the sports broadcasting industry and there was absolutely no better way I could get an insight and top-class advice than this amazing course. A huge shout-out to Srishty Jain, CFA, CAIA ma'am and Team CoLLearn for successfully organizing this course and I would like to convey my gratitude and appreciation to Roshan Shetty sir for his valuable advices. A stalwart in the sports broadcasting industry, sir gave us his first-hand experiences and knowledge, which really helped us dive deep into this enigmatic world of sports broadcasting! 😀",
    linkedin: "LinkedIn",
    linkedinURL: "https://www.linkedin.com/feed/update/urn:li:activity:6777985234446102528?updateEntityUrn=urn%3Ali%3Afs_feedUpdate%3A%28V2%2Curn%3Ali%3Aactivity%3A6777985234446102528%29",
    profilePic: SayantaSengupta1,
    linkedinPic: LinkedinPicture,
  },
  {
    name: "C A Anish Chitale",
    // title: "Sports Content Writer",
    feedback:
      "I am an extremely passionate guy when it comes to sports especially cricket and football. I had this thought of somehow trying to enter this industry, when I came across this education management startup CoLLearn managed by Srishty Jain, CFA, CAIA who is its founder and CEO, who were offering a course around Sports Commentary and Broadcasting with Roshan Shetty as our Instructor, who is a National Sports Commentator and Presenter. I must say it was an absolute pleasure to be a part of this. It was quite comprehensive covering the overview of the functioning of sports industry, different tips, nuances, skills and approach required to be a successful commentator, host/ co- host of a TV channel/ show, was highly interactive, including coming up with practical assignments for practice. So overall, it was a great learning experience coupled with fun and that I would like to thank the CoLlearn team for coming up with such unique interesting course. Cheers! ",
    linkedin: "LinkedIn",
    linkedinURL: "https://www.linkedin.com/posts/ca-aneesh-chitale-004795191_i-am-an-extremely-passionate-guy-when-it-activity-6780894713202413568-sPyD",
    profilePic: CA_Aneesh_Chitale,
    linkedinPic: LinkedinPicture,
  },
  {
    name: "Kandukuri Dharma Rakshith",
    // title: "Sports Content Writer",
    feedback:
      "Bharath Ganesh’s mentorship, through CoLLearn's Sports Social Media Management course, gave me a clear understanding of creating engaging content during live cricket matches and managing platforms like LinkedIn and YouTube effectively. Course guides to you to be how to be a perfect Social media Manager this course is important for all the upcoming young talent who wanted to do something in sports.",
    linkedin: "LinkedIn",
    linkedinURL: "https://www.linkedin.com/in/kandukuri-dharma-rakshith-54088a1a7/",
    profilePic: Rakshith,
    linkedinPic: LinkedinPicture,
  },
  {
    name: "Vishwaa Rajesh",
    // title: "Sports Content Writer",
    feedback:
      "I’ve had the privilege of leading social media for renowned pages like The Bharat Army, Trichy Grand Cholas (TNPL), White Town DropThought Giants (PPL), Bangalore Bashers (ECL), and The Performance Doctor. Bharath Ganesh’s expertise in sports social media marketing provided invaluable insights, transforming my perspective on cricket from a social media standpoint. The course was exceptional, helping me transition from sales to digital media while equipping me with the skills and knowledge to grow in this field. It’s been a truly transformative experience for my career!",
    linkedin: "LinkedIn",
    linkedinURL: "https://www.linkedin.com/in/vishwaa-rajesh-3329a21b3/?utm_source=share&utm_campaign=share_via&utm_content=profile&utm_medium=android_app",
    profilePic: Vishwaa,
    linkedinPic: LinkedinPicture,
  },
  {
    name: "Krishna Shinde",
    // title: "Sports Content Writer",
    feedback:
      "CoLLearn has done an excellent job bridging the gap between aspiring sports professionals and the right courses to help them succeed. Bharath Sir, as a mentor, was fantastic—his interactive and engaging sessions made learning from scratch enjoyable. The course covered all aspects of sports social media management, from niche details to mainstream strategies, and was both insightful and practical. I’d highly recommend it to anyone looking to build a career in this field! ",
    linkedin: "LinkedIn",
    linkedinURL: "https://www.linkedin.com/in/krishna-shinde-a4632a165?utm_source=share&utm_campaign=share_via&utm_content=profile&utm_medium=android_app",
    profilePic: Krishna,
    linkedinPic: LinkedinPicture,
  },
  {
    name: "Amit Khairnar",
    // title: "Sports Content Writer",
    feedback:
      "Enrolling in the Sports Social Media Management course by Bharath Ganesh Sir at CoLLearn has been an incredibly enriching experience. The course was a perfect blend of insightful strategies, real-world applications, and hands-on learning, providing me with a deep understanding of how digital platforms shape the sports industry. Bharath Sir is truly a master of his art. ♥️ I feel extremely fortunate to have been mentored by Bharath Sir, whose depth of knowledge and experience in the industry is truly inspiring. His interactive approach made learning both exciting and impactful. A big thank you to Srishty Jain Ma’am 🙌🏻 and the entire CoLLearn team 🙌🏻 for curating such a fantastic course and providing us with the opportunity to learn from the best.",
    linkedin: "LinkedIn",
    linkedinURL: "https://www.linkedin.com/in/amit-khairnar09/",
    profilePic: Amit,
    linkedinPic: LinkedinPicture,
  },
  {
    name: "Erfanullah Syed",
    // title: "Sports Content Writer",
    feedback:
      "CoLLearn’s Cricket Umpiring course played a key role in shaping my career. The knowledge and skills I gained under Sriharsha K’s mentorship helped me officiate over 500 matches in prestigious tournaments like the US Open, MiLC, and ICC events. I’ve also had the privilege of mentoring future umpires and helping implement technologies like DRS in my work. The course gave me the confidence and tools to progress to national and international levels, and I’m grateful for the guidance that continues to shape my career. Highly recommend for anyone serious about umpiring!",
    linkedin: "LinkedIn",
    linkedinURL: "https://www.linkedin.com/posts/erfanullah-syed-8361a818_cricket-south-africa-level-1-umpires-certificate-activity-6823345140548087808-ZS2Q/",
    profilePic: Erfanullah_Syed,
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
          // title: "Senior Analyst at Dell EMC",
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
          // title: "Senior Analyst at CRISIL",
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
            // title: "Postdoc Københavns Universitet - University of Copenhagen",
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
            name: "Vedant Kale",
            // title: "Frontend Developer at HCLTech",
            feedback:
              "Happy to share that I cleared the Cricket south africa level 1 Umpiring exam in first attempt. Thank you so much sriharsha kuchimanchi, CoLLearn and South Africa Cricket umpires' panel for putting in their efforts and arrangements of well crafted sessions.",
            linkedin: "LinkedIn",
            linkedinURL:
              "https://www.linkedin.com/posts/vedant-kale-97a560162_cricket-south-africa-level-1-umpiring-exam-activity-6730448408135401472-UMOE/",
            profilePic: Vedant_1,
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
                name: "Omkar Gaonkar",
                // title: "Freelancer - Sports For All",
                feedback:
                  "I have always been a Sports passionate perosn and Cricket in particular. But I couldn't pursue playing cricket as my career due to academic commitments. But I always wanted to do something related to Sports. The course helped me to know various job roles which are into Sports Analysis which I was unaware of.",
                linkedin: "LinkedIn",
                profilePic: Omkar,
                linkedinURL: "https://www.linkedin.com/posts/omkar-gaonkar-440785166_sports-analytics-with-gaurav-sundararaman-activity-6744472611046088704-3F-t/",
                linkedinPic: LinkedinPicture,
              },
              {
                name: "Ashwath Ganesh",
                // title: "Assistant Manager - ESG - Way cool foods",
                feedback:
                  "Some of you guys would've noticed me talk a little about cricket on my feed and it is something I love talking about. I also took my first step at converting this passion and interest into something bigger by diving into the sport analytics world. Stumbled upon CoLLearn just at the right time and got a chance to personally take up this course under Gaurav Sundararaman, an industry pioneer I look upto who's worked with major brands/teams in cricket. A long way to go, but I'm happy I've started somewhere.",
                linkedin: "LinkedIn",
                profilePic: AswathGanesh,
                linkedinURL: "https://www.linkedin.com/posts/aswathganesh_some-of-you-guys-wouldve-noticed-me-talk-activity-6744286495772962816-_cfI/",
                linkedinPic: LinkedinPicture,
              },
              {
                name: "Shashank Ramesh",
                // title: "Revenue Analyst - Extreme Networks",
                feedback:
                  "I've always been so passionate about cricket and have invested so much time in watching and understanding the sport!! I came across an ad about the course - Sports Analytics with Gaurav Sundararaman through CoLLearn and thought I'd give it a go. Course was 16 hours long spread across 1 week and trust me, that is the best 1 week I've ever invested in learning something. The course was interactive, fun and so much informative. I learnt a lot of stuff about data related to sports, particularly Cricket!! Gaurav helped me look at Cricket from a different perspective and this perspective is much more interesting.",
                linkedin: "LinkedIn",
                profilePic: ShashankRamesh,
                linkedinURL: "https://www.linkedin.com/posts/sashank-ramesh-a88710172_certificate-ugcPost-6787743281762709504-tM4M/",
                linkedinPic: LinkedinPicture,
              },
              {
                name: "Vinay Waingankar",
                // title: "Data Scientist - Offee",
                feedback:
                  "What's better than to trigger the year, equipping some skill. I always wanted to learn in the field of sports & I have already completed the P.G course in Data Science. This course boosted my analytical skills in Sports. Thanks for mentoring CoLLearn & Thanks for your guidance throughout the course",
                linkedin: "LinkedIn",
                profilePic: Vinay,
                linkedinURL: "https://www.linkedin.com/posts/vinaywaingankar_collearn-certified-sports-analytics-ugcPost-6758068069320417280-_hcH/",
                linkedinPic: LinkedinPicture,
              },
              {
                name: "Mohammed Shahid S",
                // title: "Senior Analyst - Accenture",
                feedback:
                  "We all need a good foundation and starting point in any field or even aspect of life! It's really amazing and enthralling to pursue your passion and take it up as a career no matter how high or hard the obstacles. My passion for sports had been so deep that I had a calling for sports which gives me happiness and happiness only The course was fun,interactive and a whole lot insightful provided by Gaurav Sundararaman through a common sharing point of passion for sports I would like to thank Srishty Jain, CFA, CAIA and CoLLearn and also Gaurav Sundararaman",
                linkedin: "LinkedIn",
                profilePic: Shahid,
                linkedinURL: "https://www.linkedin.com/posts/mohammed-shahid-s-77846a68_sports-analytics-with-gaurav-sundararaman-ugcPost-6744284606369034240-WwcG/",
                linkedinPic: LinkedinPicture,
              },
              {
                name: "Bhavya Nailwal",
                // title: "Kadamba Technologies, Sports Analyst",
                feedback:
                  "Excellent learning expereince CoLLearn sriharsha kuchimanchi. First out of ground learning experience.",
                linkedin: "LinkedIn",
                linkedinURL: "https://www.linkedin.com/posts/bhavya-nailwal-6936b573_excellent-learning-expereince-collearn-sriharsha-activity-6845015957337841664-b2F_/",
                profilePic: Bhavya,
                linkedinPic: LinkedinPicture,
              },
              {
                name: "Remesh Krishnan",
                // title: "Kadamba Technologies, Sports Analyst",
                feedback:
                  "Thank you CoLLearn sriharsha kuchimanchi for getting opportunity to learn more about cricket umpiring.Let's start dreaming to catch our passion",
                linkedin: "LinkedIn",
                linkedinURL: "https://www.linkedin.com/posts/remesh-radha-krishnan-b2700716_happy-to-share-the-another-interest-and-passionate-activity-7188224942411313153-wRK5?utm_source=share&utm_medium=member_desktop&rcm=ACoAADmRAR8Bg7l8CEx8X5c32erke6odAztV1GM",
                profilePic: Remesh,
                linkedinPic: LinkedinPicture,
              },
              {
                name: "Aniket Shinde",
                // title: "Kadamba Technologies, Sports Analyst",
                feedback:
                  "The last few weeks have been an inspiration and a massive awakening for me as I experienced the use of data and analytics in Sports. Having played competitive cricket, I was curious to know more about the role of analytics in sports. Gaurav Sundararaman, Senior Data Analyst, ESPN along with CoLLearn, Srishty Jain, CFA, CAIA imparted an exceptional program which introduced the best in class analytics and techniques used in modern day sports. Worked on several projects which ranged from Strategizing Chennai Super Kings (CSK) Kings 2021 IPL comeback strategy, identifying the GOAT in Tennis - Roger Federer - Rafael Nadal - Novak Djokovic and executing some sharp video analytics in soccer. And it didn't end there, got a real low down of how data is used by Indian Cricket Team, Indian Premier League, through some fascinating case studies.",
                linkedin: "LinkedIn",
                linkedinURL: "https://www.linkedin.com/posts/aaniketshinde_sportsanalytics-cricket-tennis-activity-6759252841279438848-tXf8/",
                profilePic: Aniket,
                linkedinPic: LinkedinPicture,
              },
              {
                name: "Zeerak Mehdi",
                // title: "Kadamba Technologies, Sports Analyst",
                feedback:
                  "For people interested in sports analytics careers in India, do check out CoLLearn's Sports Analytics with Gaurav Sundararaman. A really great course if you want an insight into the inner workings of this industry. The sessions were great and informative, and the assignments were a hoot and a half!",
                linkedin: "LinkedIn",
                linkedinURL: "https://www.linkedin.com/posts/zeerak-mehdi-ab6a9134_for-people-interested-in-sports-analytics-activity-6807209943029153792-5it6/",
                profilePic: Zeerak,
                linkedinPic: LinkedinPicture,
              },
              {
                name: "Hari Prasad Devendran",
                // title: "Kadamba Technologies, Sports Analyst",
                feedback:
                  "I had a very good learning experience in Sports Analytics offered by CoLLearn. I liked the way the course was structured with interesting exercises and assignments. I have gained a lot of insights about Sports Analytics and different avenues in the field and the state of the field in India. Gaurav Sundararaman made every session very interactive and lively.",
                linkedin: "LinkedIn",
                linkedinURL: "https://www.linkedin.com/posts/hari-prasad-devendran-ba5131112_i-had-a-very-good-learning-experience-in-activity-6758344850455846912-oX8m/",
                profilePic: HariPrasadDevendran,
                linkedinPic: LinkedinPicture,
              },
              {
                name: "Amey Kulkarni",
                // title: "Kadamba Technologies, Sports Analyst",
                feedback:
                  "CoLLearn It was a great course about sports analytics learnt a lot of new things from Gaurav Sundararaman about sports data and how to use it effectively not only by just looking at it but also how to dig deep into it. It was also great to hear different experiences from him and how to deal with the problems and situations in the sports industry.",
                linkedin: "LinkedIn",
                linkedinURL: "https://www.linkedin.com/posts/amey-kulkarni-786a5016b_collearn-it-was-a-great-course-about-sports-activity-6744285017045901312-iBx3/",
                profilePic: AmeyKulkkarni,
                linkedinPic: LinkedinPicture,
              },
            
            {
              name: "Nikhil Pendse",
              // title: "Director - Elastik Team",
              feedback:
                "So glad that I went through this unique and enlightening Sports Analytics Course with the Best in Industry - Gaurav Sundararaman. The Perspective, Key Differentiators, Analysis Details and Actual Industry examples and case studies all well packaged in one course. Thanks CoLLearn and Gaurav Sundararaman!",
              linkedin: "LinkedIn",
              profilePic: Nikhil,
              linkedinURL: "https://www.linkedin.com/posts/nikhilpendse301_certificate-sports-analytics-with-gaurav-activity-6846313199529275392-GYDB/",
              linkedinPic: LinkedinPicture,
            },
            {
              name: "Ashish Sagar",
              // title: "Senior Vice President - HDFC",
              feedback:
                "When Learning and Passion combine... Thanks Gaurav Sundararaman and CoLLearn for this amazing course ..",
              linkedin: "LinkedIn",
              profilePic: AshishSagar,
              linkedinURL: "https://www.linkedin.com/posts/ashishsagar_when-learning-and-passion-combine-thanks-activity-6807207733171908608-DDjO/",
              linkedinPic: LinkedinPicture,
            },
            {
              name: "Rohan Swarnkar",
              // title: "Cricket Statistician",
              feedback:
                "Thanks Gaurav Sundararaman for this very insightful course and sharing your experience with us. For me, this course has been a great learning, expanding my understanding of sports and data associated with it. Special mention to CoLLearn for bringing out this amazing course.",
              linkedin: "LinkedIn",
              profilePic: Rohan,
              linkedinURL: "https://www.linkedin.com/posts/rohanswarnkar_sports-analytics-activity-6758069299975372800-n7VQ/",
              linkedinPic: LinkedinPicture,
            },
            {
              name: "Sudharshan Sridharan",
              // title: "Sports Statistician - Sports Tiger",
              feedback:
                "Being very much passionate about cricket stats and numbers I decided to do this course to get to know more about the Sports Analytics and its wide range of application in Sports industry. This course gave a clarity of how Sports Industry works and how it is viewed in a different perspective from the point of an analyst and the media house. Real-time case studies and class assignments have been very integral in the learning process, Thanks to my team mate Sahil Mathur who helped our team in a tough situation to deal those case studies in an effective manner.",
              linkedin: "LinkedIn",
              profilePic: Sudharshan,
              linkedinURL: "https://www.linkedin.com/posts/sudharshan-sridharan-95b5a4156_sports-analytics-ugcPost-6807267970419703808-9W4O/",
              linkedinPic: LinkedinPicture,
            },
            {
              name: "Nakul Deshpande",
              // title: "Delivery Leader - NuSummit",
              feedback:
                "Analytics and Sports both are of my interest and thus it was fun doing this course. Thanks Gaurav Sundararaman and CoLLearn for organising such a detailed course.",
              linkedin: "LinkedIn",
              profilePic: Nakul,
              linkedinURL: "https://www.linkedin.com/posts/nakul-deshpande-49018443_sports-analytics-with-gaurav-sundararaman-ugcPost-6787444650740391937-4eqA/",
              linkedinPic: LinkedinPicture,
            },
            {
              name: "Akshay",
              // title: "Robotics Engineer - EarthSense, Inc",
              feedback:
                "I have always been an ardent sports fan be it Football, Cricket, Tennis, Formula1, etc. I have watched them with the same enthusiasm or have followed them over the years with different levels of commitment. After the last week that I spent listening to Gaurav Sundararaman and attending his course on Sports Analytics, I got a different perspective on how sports can be viewed as an analyst. How data analytics and data visualization can help sports franchises to achieve success, how it needs to be implemented in India",
              linkedin: "LinkedIn",
              profilePic: Akshay,
              linkedinURL: "https://www.linkedin.com/posts/akshay1212_sportsanalyticsakshay-ugcPost-6785952696009666560--t_T/",
              linkedinPic: LinkedinPicture,
            },
            {
              name: "Ankit ",
              // title: "Senior Analytics Manager - II - Walmart Global Tech India",
              feedback:
                "Happy to have completed the course Sports Analytics with Gaurav Sundararaman. Thank you for your effort in providing invaluable insights into the world of Sports Analytics! Had a great time learning with a fun batch of collearners 🙂",
              linkedin: "LinkedIn",
              profilePic: Ankit,
              linkedinURL: "https://www.linkedin.com/posts/ankit-baheti-57310334_sports-analytics-certificate-ugcPost-6747767844156637184-ej68/",
              linkedinPic: LinkedinPicture,
            },
            {
              name: "Afzal Jiwani ",
              // title: "Senior Analytics Manager - II - Walmart Global Tech India",
              feedback:
                "If you're an enthusiastic sports fan who wishes to dive into the field of Sports Data Analytics but are unsure of the path that lies ahead - Sports Analytics with Gaurav Sundararaman by CoLLearn is the answer to all your queries. An exciting and enriching course that helps you clear out all your doubts regarding the role of data in sports and the career opportunities available for passionate sports buffs. It was an honour learning from Gaurav Sundararaman sir, a man with great experience in the field of Sports Data Analytics.",
              linkedin: "LinkedIn",
              profilePic: Afzal_1,
              linkedinURL: "https://www.linkedin.com/posts/afzal-jiwani-93aab9126_certificate-ugcPost-6744285500745506816-m-z5/",
              linkedinPic: LinkedinPicture,
            },
            {
              name: "Ardhendhu Sekhar Majumder ",
              // title: "Senior Analytics Manager - II - Walmart Global Tech India",
              feedback:
                "Myself Ardhendu,recently did a Sports Analytics Course from Collearn which was mentored by Mr Gaurav Sunderarman. I must say that this course was valuable to me as I got to know the different areas of Sports Analytics. The different tools and softwares used by professional analysts. Gaurav Sir, made us understand in a simpler way by showing live videos alongwith case studies. He gave assignements to test our skills which was necessary for our understanding. I would definitely recommend the course to other sports enthusiast who are looking to pursue a career in sports analytics.",
              linkedin: "LinkedIn",
              profilePic: Ardhendhu_1,
              linkedinURL: "https://www.linkedin.com/posts/ardhendu-sekhar-mazumder-76388a206_collearngaurav-sundararaman-myself-ardhendu-activity-6846718828718768128-KEWy?utm_source=share&utm_medium=member_desktop&rcm=ACoAADfUShEBE1LSP0hSUM9dMNxOR2c_cfFL6EA",
              linkedinPic: LinkedinPicture,
            },
             {
    name: "Aratrick Mondal",
    // title: "Chief Content Producer, Sports - Hindustan Times",
    feedback:
      "Just finished a course on Sports Analytics with Gaurav Sundararaman by CoLLearn. It was truly a great experience. Learned a lot of things that I truly did not know about and some that I knew about but had considered insignificant until now. We were also given assignments during class hours and as homework. Sir was very patient with the doubt clearing part which makes it easier for students to interact and also shared his personal experiences from the field of work which gives us an insight into this new industry",
    linkedin: "LinkedIn",
    profilePic: Vinay,
    linkedinURL: "https://www.linkedin.com/posts/aratrick-mondal-592528138_work-activity-6744285481942466560-CSjd/",
    linkedinPic: LinkedinPicture,
  },
  {
    name: "Lovekush Singhania",
    // title: "Consultant - Trinity Life Sciences",
    feedback:
      "I signed up for a Sports Analytics programme and the thing that most impressed me is that I am now asking questions that I never knew were part of Data Analytics and Analysis. Looking forward to doing great work in this field. Credit to Gaurav Sundararaman and CoLLearn",
    linkedin: "LinkedIn",
    profilePic: Lovekush,
    linkedinURL: "https://www.linkedin.com/posts/lovekush-singhania-4281a116_i-signed-up-for-a-sports-analytics-programme-activity-6744284753547137024-1Gr6/",
    linkedinPic: LinkedinPicture,
  },
  {
    name: "Sahil Mathur",
    // title: "Sub Editor/ Reporter - Sportstar",
    feedback:
      "I took up this sports analytics course because I wanted to learn more about the industry and know how to get going to start a career in it and I was not disappointed. With the help of this course, I got good insights into how things work and what to expect. I want to thank CoLLearn and Gaurav Sundararaman for providing this opportunity to help me take the first step towards my dream. While there’s still some time to go when I hopefully get to enter this industry, I now know exactly how to approach things that I was earlier clueless about.",
    linkedin: "LinkedIn",
    profilePic: SahilMathur,
    linkedinURL: "https://www.linkedin.com/posts/sahil-mathur-7aa731154_certificate-of-completion-ugcPost-6807268614572441600-v857/",
    linkedinPic: LinkedinPicture,
  },
  {
    name: "Apurv Ekansh",
    // title: "Senior Assoicate - JPMorgan Chase & Co",
    feedback:
      "Mind processes visuals more efficiently and effectively than words. Have always been a fanatic whenever it comes to sports especially Cricket and Lawn Tennis. The desire to analyze sports data was something that was long pending on my bucket list. With the help of this course I got an opportunity to learn about Sports Analytics from Gaurav Sundararaman who's the best in business.",
    linkedin: "LinkedIn",
    profilePic: ApurvEkansh,
    linkedinURL: "https://www.linkedin.com/posts/apurv-ekansh_sports-analytics-with-gaurav-sundararaman-ugcPost-6807677097197264896-aC79/",
    linkedinPic: LinkedinPicture,
  },
  {
    name: "Devansh Khanna",
    // title: "Assistant Editor - Sports India TV",
    feedback:
      "The last few weeks have been interesting, a course which I wished to attend because of my interest in sports. I am glad that I attended it. The course covered the role of analytics, how to approach & use it in various sports. It also provided current and future opportunities along with the maturity of the industry.",
    linkedin: "LinkedIn",
    linkedinURL: "https://www.linkedin.com/posts/devansh-khanna21_sport-analytics-certificate-activity-6759398734347436032-Xw-W/",
    profilePic: Devansh_1,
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
  {
    name: "Srijay TR",
    // title: "International Rifel Shooter - NRAI",
    feedback:
      "I have been associated with collearn when I came across their sports analysis course back in 2023 which I had completed under the guidance of Mr.Gaurav Sundararaman. I use my sports analysis skills in rifle shooting which is a data driven sport and it helps me in understanding and analysing my performance on a day to day basis to find patterns and to document my scores in a consistent manner",
    linkedin: "LinkedIn",
    profilePic: Srijay,
    linkedinURL: "https://www.linkedin.com/in/srijay-ranjan-b95728159/?originalSubdomain=in",
    linkedinPic: LinkedinPicture,
  },
         

  
  

  
  
 

 
  
 
  
  
  
  
 
  
 
  
  
 

];

const TestimonialsCarousel2 = () => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [modalOpen, setModalOpen] = useState(false);
  const [selectedTestimonial, setSelectedTestimonial] = useState(null);
  const [showMore, setShowMore] = useState(false);

  const allTestimonials = showMore
    ? [...testimonials, ...additionalTestimonials]
    : testimonials;

  const handleNext = () => {
    setCurrentIndex((prevIndex) => (prevIndex + 1) % allTestimonials.length);
  };

  const handlePrev = () => {
    setCurrentIndex((prevIndex) =>
      (prevIndex - 1 + allTestimonials.length) % allTestimonials.length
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

  const toggleShowMore = () => {
    setShowMore(!showMore);
    setCurrentIndex(0); // Reset to first testimonial when toggling
  };

  return (
    <div className={styles.fullcontainer}>
      <div className={styles.container}>
        <div className={styles.carousel}>
          <div
            className={styles.cards}
            style={{ "--current-index": currentIndex }}
          >
            {allTestimonials.map((testimonial, index) => (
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
                    {testimonial.title && (
                      <p className={styles.title}>{testimonial.title}</p>
                    )}
                  </div>
                </div>

                <hr className={styles.linedivider} />

                <p className={styles.feedback}>
                  {testimonial.feedback.slice(0, 163)}...
                  <a
                    className={styles.readMore}
                    onClick={(e) => {
                      e.preventDefault();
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
                    {testimonial.linkedin || "LinkedIn"}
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
                  {selectedTestimonial.title && (
                    <p className={styles.modalTitle}>{selectedTestimonial.title}</p>
                  )}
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
                  {selectedTestimonial.linkedin || "LinkedIn"}
                </a>
              </div>
            </div>
          </div>
        )}

        <div className={styles.hero_buttons}>
          <button className={styles.btn_secondary} onClick={toggleShowMore}>
            Read <span>{showMore ? "Less" : "More"}</span>
          </button>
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
//   const [openMore, setOpenMore] = useState(false);


//    // Lazy load the additional carousels
//   const TestimonialCarousel6 = lazy(() => import('../../../component/successStories/Testimonial6/TestimonialCarousal.jsx'));
//    const TestimonialCarousel7 = lazy(() => import('../../../component/successStories/Testimonial7/TestimonialCarousal.jsx'));
//    const TestimonialCarousel8 = lazy(() => import('../../../component/successStories/Testimonial8/TestimonialCarousal.jsx'));
//    const TestimonialCarousel9 = lazy(() => import('../../../component/successStories/Testimonial9/TestimonialCarousal.jsx'));
//    const TestimonialCarousel10 = lazy(() => import('../../../component/successStories/Testimonial10/TestimonialCarousal.jsx'));
//    const TestimonialCarousel11 = lazy(() => import('../../../component/successStories/Testimonial11/TestimonialCarousal.jsx'));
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

//   const handleOpenMore = () => {
//     setOpenMore((prevState) => !prevState);
// };

//   return (
//     <div className={styles.fullcontainer}>
//       <div className={styles.container}>
//         {/* <h3 className={styles.subtitle}>Discover the Impact of our Programs</h3> */}

//         {/* <div className={styles.singlecontainer}> */}
//         {/* <h3 className={styles.title1}>Real Stories, Real Success</h3> */}

//         {/* Button */}

//         {/* <div className={styles.controls}> */}
//         {/* <button className={`${styles.arrow} ${styles.left}`} onClick={handlePrev}>
//           <img src={LeftArrow} alt="Previous" />
//         </button>
//         <button className={`${styles.arrow} ${styles.right}`} onClick={handleNext}>
//           <img src={RightArrow} alt="Next"/>
//         </button> */}
//         {/* </div> */}

//         {/* </div> */}










//         <div className={styles.carousel}>
//           <div
//             className={styles.cards}
//             style={{ "--current-index": currentIndex }}
//           >
//             {testimonials.map((testimonial, index) => (
//               <div
//                 key={index}
//                 className={`${styles.card} ${index === currentIndex ? styles.active : styles.inactive
//                   }`}
//               >

//                 <div className={styles.profiledetailcontainer}>
//                   <img
//                     src={testimonial.profilePic}
//                     alt={`${testimonial.name}'s profile`}
//                     className={styles.profilePic}
//                   />
//                   <div className={styles.profileinfo}>
//                     <p className={styles.name}>{testimonial.name}</p>
//                     <p className={styles.title}>{testimonial.title}</p>
//                   </div>

//                 </div>
//                 {/* Horizontal Line */}
//                 <hr className={styles.linedivider} />

//                 <p className={styles.feedback}>
//                   {testimonial.feedback.slice(0, 163)}...
//                   <a
//                     className={styles.readMore}
//                     onClick={(e) => {
//                       e.preventDefault(); // Prevent default navigation behavior of <a> tags
//                       openModal(testimonial);
//                     }}
//                     href="#"
//                   >
//                     Read More
//                   </a>
//                 </p>
//                 <div className={styles.linkedinbox}>
//                   <img
//                     src={testimonial.linkedinPic}
//                     alt="LinkedIn Logo"
//                     className={styles.linkedinPic}
//                   />
//                   <a
//                     href={testimonial.linkedinURL}
//                     className={styles.linkedin}
//                     target="_blank"
//                     rel="noopener noreferrer"
//                   >
//                     {testimonial.linkedin}
//                   </a>
//                 </div>
//               </div>
//             ))}
//           </div>
//         </div>


//         {/* Modal */}
//         {modalOpen && selectedTestimonial && (
//           <div className={styles.modalOverlay} onClick={closeModal}>
//             <div
//               className={styles.modal}
//               style={{ width: "1251px", height: "358px" }}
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
//                   <h4 className={styles.modalName}>{selectedTestimonial.name}</h4>
//                   <p className={styles.modalTitle}>{selectedTestimonial.title}</p>
//                 </div>
//               </div>


//               <hr className={styles.modallinedivider} />
//               <p className={styles.modalFeedback}>{selectedTestimonial.feedback}</p>


//               <div className={styles.linkedinbox}>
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

//         {/* Dots */}
//         {/* <div className={styles.dots}>
//         {testimonials.map((_, index) => (
//           <span
//             key={index}
//             className={`${styles.dot} ${
//               index === currentIndex ? styles.activeDot : ""
//             }`}
//             onClick={() => setCurrentIndex(index)}
//           ></span>
//         ))}
//       </div> */}
//         {/* Show more testimonials when clicked */}
//         {openMore && (
//           <div className={styles.additionalCarousels}>
//             <Suspense fallback={<div>Loading...</div>}>
//               <TestimonialCarousel6 />
//               <TestimonialCarousel7 />
//               <TestimonialCarousel8 />
//              <TestimonialCarousel9 />
//              <TestimonialCarousel10 />
//             <TestimonialCarousel11 />
//             </Suspense>
//           </div>
//         )}

//         <div className={styles.hero_buttons}>
//           <button className={styles.btn_secondary} onClick={handleOpenMore}>
//             Read <span>{openMore ? "Less" : "More"}</span>
//           </button>
//         </div>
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
//       "Finally got certified as a Sport Analyst by CoLLearn under the guidance and mentorship of Gaurav Sundararaman. I have always wanted to tow the line...",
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
