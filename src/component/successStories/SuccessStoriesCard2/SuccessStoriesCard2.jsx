
import { useState, Suspense, lazy } from "react";
import styles from "./index.module.css";
import LeftArrow from "../../../assets/left_arrow.svg";
import RightArrow from "../../../assets/right_arrow.svg";

import ANavatejaReddy from "../../../assets/ANavatejaReddy_Linkedin.png";
import GauravShinkar from "../../../assets/GauravShinkar_Linkedin.png";
// import OkechukwuJamal from "../../../assets/OmkarGaonkar_Linkedin.png";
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
// import anusha from '../../../assets/anusha.jpeg';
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
import success_4 from '../../../assets/success_4.svg'
import success_logo_4 from '../../../assets/success_logo_4.svg'
import success_5 from '../../../assets/success_5.svg'
import success_logo_5 from '../../../assets/success_logo_5.svg'
import success_6 from '../../../assets/success_6.jpeg'
import { cricTracker, espn } from "../../../images/AnalyticsBrandLogoImage";
import success_logo_6 from '../../../assets/success_logo_6.png'
import add_1 from '../../../assets/success stories/success/add_1.jpeg'
import add_logo_1 from '../../../assets/success stories/success/add_logo_1.png'
import s1Student21 from '../../../assets/s1Student21.png'
import Bangladesh_Cricket_Board_Logo from '../../../assets/Bangladesh_Cricket_Board_Logo.png'
import OkechukwuJamal from '../../../assets/OkechukwuJamal.png'
import company8 from '../../../assets/company8.png'
import SujayShetty from '../../../assets/success stories/success/SujayShetty.jpg'
import groupmworldwide_logo from '../../../assets/groupmworldwide_logo.jpg'
import seethapathirao from '../../../assets/seethapathirao.jpg';
import  SportsVillage from '../../../assets/SportsVillage.png';
import Shivang from '../../../assets/Shivang.jpg'
import cricbuzzcom_logo from '../../../assets/cricbuzzcom_logo.jpg'
import Sudharshan from '../../../assets/Sudharshan.jpg'
import RealTiger from '../../../assets/RealTiger.jpg'
import tanvi_takane from '../../../assets/tanvi_takane.png'
import Kolhapur_tuskers from '../../../assets/Kolhapur_tuskers.svg'
import anusha from '../../../assets/anusha.jpeg'
import SFA from '../../../assets/SFA.png'
import Madhu from '../../../assets/Madhu.jpg'
import kadamba1 from '../../../assets/kadamba1.jpeg'
import ajay1 from '../../../assets/ajay1.jpg'
import kevin from '../../../assets/kevin.jpeg'
import SURYANARAYANANS from '../../../assets/SURYANARAYANAN S.jpg'
import cricketcom_logo from '../../../assets/cricketcom_logo.jpg'
import ANMOLJAIN from '../../../assets/ANMOLJAIN.jpg'
import Crictracker from '../../../assets/Crictracker.jpg'
import TANISHQ from '../../../assets/TANISHQ.jpg'
import indianexpress from '../../../assets/indianexpress.png'
import BISWAJIT from '../../../assets/BISWAJIT.jpg'
import Telangana from '../../../assets/Telangana.jpg'
import Roop from '../../../assets/Roop.jpg'
import Aromal from '../../../assets/Aromal.jpg'
import alumini5 from "../../../assets/alumini5.png";
import alumini6 from "../../../assets/alumini6.png";
import alumini7 from "../../../assets/alumini7.png";
import alumini8 from "../../../assets/alumini8.png";
import company1 from "../../../assets/company1.png";
import company2 from "../../../assets/company2.png";
import company3 from "../../../assets/company3.png";
import company4 from "../../../assets/company4.png";
import company5 from "../../../assets/company5.png";
import Akshay_1 from '../../../assets/Akshay_1.jpg'
import mca_1 from '../../../assets/mca_1.png'
import csa_1 from '../../../assets/csa_1.jpg'
import Ashish from '../../../assets/Ashish.svg'
import Bhavesh_CU_1 from '../../../assets/Bhavesh_CU_1.jpg'
import Darish_1 from '../../../assets/Darish_1.jpg'
import DatrimRay from '../../../assets/DatrimRay.jpg'
import Gururaj_1 from '../../../assets/Gururaj_1.jpg'
import mhc_1 from '../../../assets/mhc_1.jpg'
import Kunal_1 from '../../../assets/Kunal_1.jpg'
import hca_1 from '../../../assets/hca_1.png'
import Navateja_1 from '../../../assets/Navateja_1.jpg'
import Nithini_hca from '../../../assets/Nithini_hca.jpg'
import RobinLuke from "../../../assets/Dr Robin Luke Varghese - QDCA,CSA.jpg"
import Gururaj from "../../../assets/Gururaj Rao - KSCA,CSA.jpg"
import Santhosh from "../../../assets/Santhosh - CSA.jpg"
import Siddarth from "../../../assets/Siddarth - CSA, Jodhpur Cricket Association.jpg"
import Remesh from "../../../assets/Remesh R Krishnan -  MCA, CSA.jpg"
import Taljeet from "../../../assets/Taljeet - DDCA.jpg"
import TaljeetLogo from "../../../assets/umpireBrandLogo/Delhi district CA.png"
import RohitHande from "../../../assets/Rohit Hande - PDCA.jpg"
import RohitHandeLogo from "../../../assets/pune district CA (2).png"
import RaghavendraLogo from "../../../assets/umpireBrandLogo/COIMBATORE district CA.png"
import Raghavendra from "../../../assets/raghavendra.png"
import RohithMelkoteLogo from "../../../assets/Karnataka State cricket association.png"
import RohithMelkote from "../../../assets/Rohith Melkot - KSCA.jpg"  
import SrinikethRao from "../../../assets/Sriniketh - CSA.jpg"
import RohanJadhav from "../../../assets/Rohan Jadhav3.jpg"
import { Anmol } from "../../../images/images";
import logo_fmsci from '../../../assets/logo_fmsci.png';
import { santhoshTrophy } from "../../../images/umpiringBrandLogo";
import IDCA_1 from '../../../assets/success stories/success/IDCA_1.png'
import SporiaSports from '../../../assets/success stories/success/SporiaSports.jpg'
import SportVot from '../../../assets/success stories/success/SportVot.png'
import Swati_bhatia_31 from '../../../assets/Swati.jpg'
import company9_1 from '../../../assets/The Playoffs.jpg'
import krithika_2 from '../../../assets/Krithika P.png'
import company10_1 from '../../../assets/company10.jpg'
import samarth_joshi from '../../../assets/SamarthJoshi_2.jpg'
import career_io_logo from '../../../assets/42 TV.jpg'
import Neha_Shenoy from "../../../assets/Neha Shenoy.jpg"
import Neha_Shenoy_logo from "../../../assets/Bengaluru Torpedoes.jpg"
import Mohit from "../../../assets/Mohit Raghav 2.jpg"
import Neha_1 from '../../../assets/Neha_1.jpg'
import Kadamba_tech from '../../../assets/Kadamba_tech.png';
import Vishwaa_1 from '../../../assets/Vishwaa.jpg'
import sportwalk_logo from '../../../assets/sportwalk_logo.jpg'
import Rakshith_1 from '../../../assets/Rakshith.jpg'
import Bharat_a_22 from '../../../assets/Bharat_a_22.jpg'




const testimonials = [
 
  {
    name: "Aakash D K",
    title: "Sports Analyst",
    img: success_logo_4,
    feedback:
      "The only thing I never tired of is watching, eating, and breathing sports. Completed my Sports Analytics course with CoLLearn.",
    linkedin: "LinkedIn",
    linkedinURL: "https://www.linkedin.com/posts/roshan-suvarna_team-analytics-experience-activity-7042537153423097856-tzxw?utm_source=share&utm_medium=member_desktop",
    profilePic: success_4,
    linkedinPic: LinkedinPicture,
    link: 'https://www.linkedin.com/in/aakash-d-k-385273202/'
  },
  {
    name: "Pranav Khandale",
    title: "Team Manager",
    img: success_logo_5,
    feedback:
      "Took up this course to learn something new in cricket and other sports. At the end of it, I am very much thankful for Gaurav Sundararaman and CoLLearn.",
    linkedin: "LinkedIn",
    linkedinURL: "https://www.linkedin.com/posts/aditya-kukalyekar-9a949b109_sportsanalytics-dataanalytics-cricket-activity-6807220902166630400-1wHc?utm_source=share&utm_medium=member_desktop",
    profilePic: success_5,
    linkedinPic: LinkedinPicture,
    link: 'https://www.linkedin.com/posts/pranav-khandale-22167213_last-few-months-have-been-pretty-exciting-activity-6778339853491855360-r6ym/?utm_source=share&utm_medium=member_desktop'
  },
  {
    name: "Deep Gadhia",
    title: "Editorial Analyst",
    img: success_logo_6,
    feedback:
      "I am glad to share that I have completed the course on Sports Analytics with Gaurav Sundararaman. I got a different perspective on how sports.",
    linkedin: "LinkedIn",
    linkedinURL: "https://www.linkedin.com/posts/kshitij-kumar-818b27158_sports-analytics-activity-6786987753776279552-NALs?utm_source=share&utm_medium=member_desktop",
    profilePic: success_6,
    linkedinPic: LinkedinPicture,
    link: 'https://www.linkedin.com/in/deep-gadhia/'
  },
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
  {
    name: "Shikar Mehrotra",
    title: "Graphics Operator",
    img: add_logo_1,
    style: { objectPosition: 'top'},
    feedback: "Thrilled to announce my completion of the Sports Analytics course conducted by Srishty Jain and the entire CoLLearn team.",
    linkedinURL: "https://www.linkedin.com/posts/vigneshram-s-4003a0203_sports-analytics-certification-activity-7172931073595625472-MPa4",
    profilePic: add_1,
    linkedinPic: LinkedinPicture,
    link: 'https://www.linkedin.com/in/shikhar-mehrotra-656742186/'
  },
  {
    name: "Sayem Hossen",
    title: 'Performance Analyst',
    feedback: "I recently created a documentary on the Bengal Pro T20 League, blending my love for sports and interest in filmmaking. My mentor, Sayanta Sir, has been instrumental, offering invaluable feedback and pushing me to take creative risks. A journalism course further strengthened my foundation, providing practical experience through various assignments, including the documentary. These experiences have fueled my passion for impactful storytelling and inspired me to pursue more sports and community-related projects.",
    linkedin: "LinkedIn",
    linkedinURL: "https://www.linkedin.com/in/snigdha-chatterjee-b80a811b6/",
    profilePic: s1Student21,
    linkedinPic: LinkedinPicture,
    img: Bangladesh_Cricket_Board_Logo,
    link: 'https://www.linkedin.com/posts/sayem-hosen-61065b17_sports-analytics-activity-6807361475615846400-OLwf/?utm_source=share&utm_medium=member_desktop'
  },
  {
    name: "Okechukwu Jamal",
    // title: "Sports Content Writer",
    feedback:
      "Sports Journalism course with CoLLearn provided a strong foundation in the principles of sports reporting, content creation, and media storytelling. It focused on enhancing my skills in crafting compelling narratives, conducting interviews, and covering live events, with a practical approach to understanding the nuances of sports media.",
    linkedin: "LinkedIn",
    linkedinURL: "https://www.linkedin.com/in/avdhoot-tisgaonkar-7b0180213/?utm_source=share&utm_campaign=share_via&utm_content=profile&utm_medium=ios_app",
    profilePic: OkechukwuJamal,
    linkedinPic: LinkedinPicture,
    img: company8,
    title: 'Team Performance Analyst ',
    link: 'https://www.linkedin.com/posts/okechukwu-jamal-onwudiwe-471828182_we-dont-stop-learning-finally-got-certified-activity-7094768914626191360-I9E3/?utm_source=share&utm_medium=member_desktop'
  },
  {
    name: "Sujay Shetty",
    title: "Business Director",
    feedback:
      "Currently I'm interning at FirstSportz as a social media manager. I'm really glad that I got to do real work. Sayanta sir was simply amazing at his role as a mentor. He always gave perfect suggestions and carefully gave us feedback on our assignments. The course was really well designed covering every aspect of the beat. Classes were managed well and the assignments gave us an assessment of the real work.",
    linkedin: "LinkedIn",
    linkedinURL: "https://www.linkedin.com/in/nandana-k-s-7bba4828b/",
    profilePic: SujayShetty,
    linkedinPic: LinkedinPicture,
    img: groupmworldwide_logo,
    link: 'https://www.linkedin.com/in/sujay-shetty-377972b2/'
  },
  {
    name: "Seethapathi Rao Voolapalli",
    title: "Data Science consultant",
    style: { objectPosition: 'top'},
    feedback:
      "This course by CoLLearn was given by someone who is not only a great journalist but also a great cricketer Snehal Pradhan. Ms Snehal provided us with an overview of how Multimedia Sports Journalism works and what we may expect from the organization. The training exposed me to a variety of writing styles and forms. Not only that, but the three-month mentorship will be quite beneficial. Thank you for having such effective courses CoLLearn.",
    linkedin: "LinkedIn",
    linkedinURL: "https://www.linkedin.com/posts/aaniqa-hemnani-8263b11b7_journalism-sports-career-activity-6845286280830431232-CaZI?utm_source=share&utm_medium=member_desktop",
    profilePic: seethapathirao,
    linkedinPic: LinkedinPicture,
    img: SportsVillage,
    link: 'https://www.linkedin.com/in/seethapathi-rao-voolapalli-35b680205/'
  },
  {
    name: "Shivang Gaba",
    title: "Content Specialist",
    img: cricbuzzcom_logo,
    link: 'https://www.linkedin.com/in/shivanggaba/',
    feedback:
      "I am so happy to have completed the Sports journalism course by Snehal Pradhan, conducted by CoLLearn. I decided to take up this course & it was a superb decision! The structure was brilliant & it flowed seamlessly from one part to the other. Snehal also told us the ground realities of the journalism world & gave some incredible tips to start/progress in the field. Just attend this course and it will open your eyes to the endless opportunities that exist in journalism. All this, with a lot of fun! Thank you, Snehal Pradhan & Srishty Jain, CFA, CAIA for this wonderful course! I thoroughly enjoyed it!",
    linkedin: "LinkedIn",
    linkedinURL: "https://www.linkedin.com/posts/anusha-ramachandran-50a4779_sports-journalism-completion-certificate-activity-6823477130727448576-v8l2?utm_source=share&utm_medium=member_desktop",
    profilePic: Shivang,
    linkedinPic: LinkedinPicture,
    
  },

  {
    name: "Sudharshan Sridharan",
    title: "Cricket Statistician",
    style: { objectPosition: 'top'},
    img: RealTiger,
    feedback:
      "Another course done and what a course it was. Learned about the fine art of writing from one and only Snehal Pradhan. Thank You CoLLearn.",
    linkedin: "LinkedIn",
    linkedinURL: "https://www.linkedin.com/posts/swati-bhatia-bb69b6197_another-course-done-and-what-a-course-it-activity-6845326900135555072-zCWw?utm_source=share&utm_medium=member_desktop",
    profilePic: Sudharshan,
    linkedinPic: LinkedinPicture,
    link: 'https://www.linkedin.com/in/sudharshan-sridharan-95b5a4156/'
  },
  {
    name: "Tanvi Takane",
    title: "Performance Analyst",
    style: { objectPosition: 'top'},
    img: Kolhapur_tuskers,
    link: 'https://www.linkedin.com/in/tanvi-takane-b5270843/',
    feedback:
      "My trainer, Sayanta, was really helpful throughout my journey. He was always supportive, guiding me through any challenges and making sure I understood each step of the course. The course was amazing, and thanks to it, I was able to start my own YouTube channel. That’s definitely been the best part of the experience!",
    linkedin: "LinkedIn",
    linkedinURL: "https://www.linkedin.com/in/neha-shenoy-a130b0280/",
    profilePic: tanvi_takane,
    linkedinPic: LinkedinPicture,
  },
  {
    name: "Ajay Santhanam",
    title: "Cricket Analyst",
    img: kadamba1,
    link: 'https://www.linkedin.com/in/ajay-santhanam-4696a1219/',
    feedback:
      "An early morning call from Srishty Jain on 7th Sept gave me a chance to step into something I’m truly passionate about. In just 30 days, I’ve had the honor of calling 2 junior national finals, 3 semi-finals, and 32 other matches. Today, I had the privilege of lending my voice to the prestigious 77th Santosh Trophy, a legacy of Indian football since 1941. Thank you, Srishty Jain and CoLLearn, for making this incredible journey possible!",
    linkedin: "LinkedIn",
    linkedinURL: "https://www.linkedin.com/posts/junaid-ahmed-4ba85613a_an-early-morning-call-on-7th-sept-from-srishty-activity-7116663271264325633-Ys3z?utm_source=share&utm_medium=member_desktop",
    profilePic: ajay1,
    linkedinPic: LinkedinPicture,
  },

  {
    name: "Madhusoodhanan",
    title: "Cricket Analyst",
    feedback:
      "CoLLearn is a one stop solution for exploring niche careers within India's growing sports ecosystem. It has provided me and 1000s of other students and working professionals with a platform and a community of like-minded individuals to explore careers within sports.",
    linkedin: "LinkedIn",
    linkedinURL: "https://www.linkedin.com/in/nirav-wadhwani-10398217a/",
    profilePic: Madhu,
    linkedinPic: LinkedinPicture,
    img: kadamba1,
    link: 'https://www.linkedin.com/in/madhusoodhanan210/'
  },
  {
    name: "Kevin Xaviour",
    title: "Data Analyst",
    feedback:
      "Since my first gig with the IDFC Deaf Women's T10 League, I’ve covered over ten local tournaments (cricket, football) and the Rugby Nationals in Pune. CoLLearn has helped me immensely. Now, I’ve arrived in Uttarakhand for the 38th National Games, organized by the Ministry of Youth Affairs and Sports.",
    linkedin: "LinkedIn",
    linkedinURL: "https://www.linkedin.com/in/allen-james-524a27216/",
    profilePic: kevin,
    img: kadamba1,
    link: 'https://www.google.com/url?q=https://www.linkedin.com/in/kevin-xaviour/&sa=D&source=editors&ust=1741067178966049&usg=AOvVaw0mo3VWu1uZeJ36e_y7X3wg',
    linkedinPic: LinkedinPicture,
  },
  {
    name: "Anusha Ramchandran",
    title: "Ex Head of Customer Experience",
    feedback:
      "Last year, I had the opportunity to cover the West Bengal District Final Competition, the Mehndipur State Athlete Competition, the Corporate Football League, the Indian Football Federation’s football competition, and the IFA Youth Development Football Leagues. All of this was possible thanks to CoLLearn’s invaluable support and guidance.",
    linkedin: "LinkedIn",
    linkedinURL: "https://www.linkedin.com/posts/srishtyjain_commentary-entrepreneurship-cricketcommentary-activity-7057573128629096448-O0PL?utm_source=share&utm_medium=member_desktop",
    profilePic: anusha,
    linkedinPic: LinkedinPicture,
    img: SFA,
    link: 'https://www.linkedin.com/in/anusha-ramachandran-50a4779/'
  },
  {
    name: "SURYANARAYANAN S",
    title: "Senior Data Scientist",
    feedback:
      "The commentary class with CoLLearn has been pivotal in my life. Learning under Roshan was super fun—he paid attention to each and every student in the class and ensured that everyone took something valuable from it. CoLLearn team ensures that all her students get great exposure. She connects with each student individually, and being part of CoLLearn allows us to network with like-minded people. Shrishti is always there to help me whenever I need advice or support. ",
    linkedin: "LinkedIn",
    linkedinURL: "https://www.linkedin.com/in/bhavesh-dodia-2622ba32/",
    profilePic: SURYANARAYANANS,
    linkedinPic: LinkedinPicture,
    img: cricketcom_logo,
    link: 'https://www.linkedin.com/in/ssurya1696/'
  },
  {
    name: "Krishna Reddy",
    title: "Performance Analyst",
    feedback:
      "CoLLearn is an amazing institution for sports fans. It has help me to polish my sports knowledge with deep understanding with Roshan Shetty. And also has provided many opportunities to work in sports field.",
    linkedin: "LinkedIn",
    linkedinURL: "https://www.linkedin.com/in/pari-shukla-5130272a4?utm_source=share&utm_campaign=share_via&utm_content=profile&utm_medium=android_app",
    profilePic: alumini5,
    linkedinPic: LinkedinPicture,
    img: company5,
    link: 'https://www.linkedin.com/in/krishna-reddy-3330811bb/'
  },
  {
    name: "Anmol Jain",
    title: "Social Media Executive",
    feedback:
      "CoLLearn is not Just an Institute which teaches us courses in sports industry. The courses which I have done at collearn are sports Journalism and Sports commentary. Let me thank my Gurus and mentor Sayanta Sen Gupta and Roshan Shetty both are real gems in their own field. Got multiple opportunities to do commentary for Cricket which is my passion and also made to work on other sports and game. I worked as a cricket commentator for sports Vot on multiple tournaments.",
    linkedin: "LinkedIn",
    linkedinURL: "https://www.linkedin.com/in/raj-krishna-0a7a6726/",
    profilePic: ANMOLJAIN,
    linkedinPic: LinkedinPicture,
    link: 'https://www.linkedin.com/in/anmol2000/',
    img: Crictracker
  },
  {
    name: "Tanishq Vaddi",
    title: "Journalist, Researcher",
    feedback:
      "Roshan Shetty sir as a mentor has been a phenomenal personality, he is a well trained person and knows what he has to convey. We also had other panel members who were our guest lecturers/trainers . It was really helpful for me to, being a journalism student. Would really thank  team CoLLearn for always helping me out and having my back. ",
    // linkedin: "LinkedIn",
    // linkedinURL:"https://www.linkedin.com/in/raj-krishna-0a7a6726/",
    profilePic: TANISHQ,
    linkedinPic: LinkedinPicture,
    img: indianexpress,
    link: 'https://www.linkedin.com/in/vaddi-tanishq-274613112/'
    // linkedinPic: LinkedinPicture,
  },
  {
    name: "Biswajit Talukdar",
    title: "Journalist ",
    feedback:
      "One day I saw a post on LinkedIn about a course on sports broadcasting and commentary from CoLLearn, being a cricket enthusiast myself and knowing how big part commentary play in live sports, my curiosity motivated me to know more nuances about it and I registered myself without a second thought. Now after completing and attaining the classes over the span of 4 weeks , I can say I got to learn a lot about the field , loved each piece of information told by Roshan Shetty. Really enjoyed and looked forward to his each and every session. Most importantly made some really cool friends and get to learn form them along the way.",
    linkedin: "LinkedIn",
    linkedinURL: "https://www.linkedin.com/posts/vivektyagi21_vivek-certificate-activity-6778294628027260928-QuI8",
    profilePic: BISWAJIT,
    img: Telangana,
    link: 'https://www.linkedin.com/in/biswajit-talukdar-04b174190/',
    linkedinPic: LinkedinPicture,
  },
  {
    name: "Roop Ashwin",
    title: "Sports Analyst",
    feedback:
      "Completed an insightful, detailed and practical-oriented sports broadcasting course organized by CoLLearn and Roshan Shetty sir. My aim in life is to get into the sports broadcasting industry and there was absolutely no better way I could get an insight and top-class advice than this amazing course. A huge shout-out to Srishty Jain, CFA, CAIA ma'am and Team CoLLearn for successfully organizing this course and I would like to convey my gratitude and appreciation to Roshan Shetty sir for his valuable advices. A stalwart in the sports broadcasting industry, sir gave us his first-hand experiences and knowledge, which really helped us dive deep into this enigmatic world of sports broadcasting! 😀",
    linkedin: "LinkedIn",
    linkedinURL: "https://www.linkedin.com/feed/update/urn:li:activity:6777985234446102528?updateEntityUrn=urn%3Ali%3Afs_feedUpdate%3A%28V2%2Curn%3Ali%3Aactivity%3A6777985234446102528%29",
    profilePic: Roop,
    link: 'https://www.linkedin.com/in/roopashwin/',
    img: kadamba1,
    linkedinPic: LinkedinPicture,
  },
  {
    name: "Akshay Chitre",
    title: "Practicing Umpire",
    feedback:
      "I am an extremely passionate guy  when it comes to sports especially cricket and football. I had this thought of somehow trying to enter this industry, when I came across this education management startup CoLLearn managed by Srishty Jain, CFA, CAIA who is its founder and CEO, who were offering a course around Sports Commentary and Broadcasting with Roshan Shetty as our Instructor, who is a National Sports Commentator and Presenter. I must say it was an absolute pleasure to be a part of this. It was quite comprehensive covering the overview of the functioning of sports industry, different tips, nuances, skills and approach required to be a successful commentator, host/ co- host of a TV channel/ show, was highly interactive, including coming up with practical assignments for practice. So overall, it was a great learning experience coupled with fun and that I would like to thank the CoLlearn team for coming up with such unique interesting course. Cheers! ",
    linkedin: "LinkedIn",
    linkedinURL: "https://www.linkedin.com/posts/ca-aneesh-chitale-004795191_i-am-an-extremely-passionate-guy-when-it-activity-6780894713202413568-sPyD",
    profilePic: Akshay_1,
    link: 'https://www.linkedin.com/in/akshay-chitre-36a9ba185/',
    img: mca_1,
    linkedinPic: LinkedinPicture,
  },
  {
    name: "Ashish",
    title: "Practicing Umpire",
    img: csa_1,
    feedback:
      "Bharath Ganesh’s mentorship, through CoLLearn's Sports Social Media Management course, gave me a clear understanding of creating engaging content during live cricket matches and managing platforms like LinkedIn and YouTube effectively. Course guides to you to be how to be a perfect Social media Manager this course is important for all the upcoming young talent who wanted to do something in sports.",
    linkedin: "LinkedIn",
    linkedinURL: "https://www.linkedin.com/in/kandukuri-dharma-rakshith-54088a1a7/",
    profilePic: Ashish,
    linkedinPic: LinkedinPicture,
    link:'https://www.linkedin.com/in/ashish-jadhav-749490149/'
  },
  {
    name: "Bhavesh Panjwani",
    title: "Practicing Umpire",
    link: 'https://www.linkedin.com/in/bpanjwani/',
    img: csa_1,
    feedback:
      "I’ve had the privilege of leading social media for renowned pages like The Bharat Army, Trichy Grand Cholas (TNPL), White Town DropThought Giants (PPL), Bangalore Bashers (ECL), and The Performance Doctor. Bharath Ganesh’s expertise in sports social media marketing provided invaluable insights, transforming my perspective on cricket from a social media standpoint. The course was exceptional, helping me transition from sales to digital media while equipping me with the skills and knowledge to grow in this field. It’s been a truly transformative experience for my career!",
    linkedin: "LinkedIn",
    linkedinURL: "https://www.linkedin.com/in/vishwaa-rajesh-3329a21b3/?utm_source=share&utm_campaign=share_via&utm_content=profile&utm_medium=android_app",
    profilePic: Bhavesh_CU_1,
    linkedinPic: LinkedinPicture,
  },
  {
    name: "A Navateja Reddy",
    title: "Practicing Umpire",
    feedback:
      "CoLLearn has done an excellent job bridging the gap between aspiring sports professionals and the right courses to help them succeed. Bharath Sir, as a mentor, was fantastic—his interactive and engaging sessions made learning from scratch enjoyable. The course covered all aspects of sports social media management, from niche details to mainstream strategies, and was both insightful and practical. I’d highly recommend it to anyone looking to build a career in this field! ",
    linkedin: "LinkedIn",
    linkedinURL: "https://www.linkedin.com/in/krishna-shinde-a4632a165?utm_source=share&utm_campaign=share_via&utm_content=profile&utm_medium=android_app",
    img: hca_1,
    profilePic: Navateja_1,
    link: 'https://www.linkedin.com/in/a-navateja-reddy-1644b2178/?originalSubdomain=in',
    linkedinPic: LinkedinPicture,
  },
  {
    name: "Santhosh Srinivasan",
    title: "Practicing Umpire",
    img: csa_1,
    link: 'https://www.linkedin.com/in/santhosh-srinivasan-17093810/',
    feedback:
      "Enrolling in the Sports Social Media Management course by Bharath Ganesh Sir at CoLLearn has been an incredibly enriching experience. The course was a perfect blend of insightful strategies, real-world applications, and hands-on learning, providing me with a deep understanding of how digital platforms shape the sports industry. Bharath Sir is truly a master of his art. ♥️ I feel extremely fortunate to have been mentored by Bharath Sir, whose depth of knowledge and experience in the industry is truly inspiring. His interactive approach made learning both exciting and impactful. A big thank you to Srishty Jain Ma’am 🙌🏻 and the entire CoLLearn team 🙌🏻 for curating such a fantastic course and providing us with the opportunity to learn from the best.",
    linkedin: "LinkedIn",
    linkedinURL: "https://www.linkedin.com/in/amit-khairnar09/",
    profilePic: Santhosh,
    linkedinPic: LinkedinPicture,
  },
  {
    name: "Siddharth Panwar",
    title: "Practicing Umpire",
    img: csa_1,
    link: 'https://www.linkedin.com/in/siddharth-panwar-3a69a2175/',
    feedback:
      "CoLLearn’s Cricket Umpiring course played a key role in shaping my career. The knowledge and skills I gained under Sriharsha K’s mentorship helped me officiate over 500 matches in prestigious tournaments like the US Open, MiLC, and ICC events. I’ve also had the privilege of mentoring future umpires and helping implement technologies like DRS in my work. The course gave me the confidence and tools to progress to national and international levels, and I’m grateful for the guidance that continues to shape my career. Highly recommend for anyone serious about umpiring!",
    linkedin: "LinkedIn",
    linkedinURL: "https://www.linkedin.com/posts/erfanullah-syed-8361a818_cricket-south-africa-level-1-umpires-certificate-activity-6823345140548087808-ZS2Q/",
    profilePic: Siddarth,
    linkedinPic: LinkedinPicture,
  },
  {
    name: "Taljeet Singh",
    title: "Practicing Umpire",
    img: csa_1,
    feedback:
      "CoLLearn’s Cricket Umpiring course played a key role in shaping my career. The knowledge and skills I gained under Sriharsha K’s mentorship helped me officiate over 500 matches in prestigious tournaments like the US Open, MiLC, and ICC events. I’ve also had the privilege of mentoring future umpires and helping implement technologies like DRS in my work. The course gave me the confidence and tools to progress to national and international levels, and I’m grateful for the guidance that continues to shape my career. Highly recommend for anyone serious about umpiring!",
    linkedin: "LinkedIn",
    linkedinURL: "https://www.linkedin.com/posts/erfanullah-syed-8361a818_cricket-south-africa-level-1-umpires-certificate-activity-6823345140548087808-ZS2Q/",
    profilePic: Taljeet,
    img: TaljeetLogo,
    link: 'https://www.linkedin.com/in/finalchief/',
    linkedinPic: LinkedinPicture,
  },
  {
    name: "Rohit Hande",
    title: "Practicing Umpire",
    img: csa_1,
    link: 'https://www.linkedin.com/in/rohit-hande-74893176/',
    feedback:
      "CoLLearn’s Cricket Umpiring course played a key role in shaping my career. The knowledge and skills I gained under Sriharsha K’s mentorship helped me officiate over 500 matches in prestigious tournaments like the US Open, MiLC, and ICC events. I’ve also had the privilege of mentoring future umpires and helping implement technologies like DRS in my work. The course gave me the confidence and tools to progress to national and international levels, and I’m grateful for the guidance that continues to shape my career. Highly recommend for anyone serious about umpiring!",
    linkedin: "LinkedIn",
    linkedinURL: "https://www.linkedin.com/posts/erfanullah-syed-8361a818_cricket-south-africa-level-1-umpires-certificate-activity-6823345140548087808-ZS2Q/",
    profilePic: RohitHande,
    img: RohitHandeLogo,
    linkedinPic: LinkedinPicture,
  },
  {
    name: "Darish Antony",
    title: "Practicing Umpire",
    img: csa_1,
    link: 'https://www.linkedin.com/in/darish-antony-915409268?utm_source=share&utm_campaign=share_via&utm_content=profile&utm_medium=ios_app',
    feedback:
      "CoLLearn’s Cricket Umpiring course played a key role in shaping my career. The knowledge and skills I gained under Sriharsha K’s mentorship helped me officiate over 500 matches in prestigious tournaments like the US Open, MiLC, and ICC events. I’ve also had the privilege of mentoring future umpires and helping implement technologies like DRS in my work. The course gave me the confidence and tools to progress to national and international levels, and I’m grateful for the guidance that continues to shape my career. Highly recommend for anyone serious about umpiring!",
    linkedin: "LinkedIn",
    linkedinURL: "https://www.linkedin.com/posts/erfanullah-syed-8361a818_cricket-south-africa-level-1-umpires-certificate-activity-6823345140548087808-ZS2Q/",
    profilePic: Darish_1,
    linkedinPic: LinkedinPicture,
  },
  {
    name: "Nitin Murage",
    title: "Practicing Umpire",
    img: mca_1,
    link: 'https://www.linkedin.com/posts/nitin-murage-4b05a211a_collearn-sriharsha-kuchimanchi-srishty-jain-activity-6769309188049944576-SGVF',
    feedback:
      "CoLLearn’s Cricket Umpiring course played a key role in shaping my career. The knowledge and skills I gained under Sriharsha K’s mentorship helped me officiate over 500 matches in prestigious tournaments like the US Open, MiLC, and ICC events. I’ve also had the privilege of mentoring future umpires and helping implement technologies like DRS in my work. The course gave me the confidence and tools to progress to national and international levels, and I’m grateful for the guidance that continues to shape my career. Highly recommend for anyone serious about umpiring!",
    linkedin: "LinkedIn",
    linkedinURL: "https://www.linkedin.com/posts/erfanullah-syed-8361a818_cricket-south-africa-level-1-umpires-certificate-activity-6823345140548087808-ZS2Q/",
    profilePic: Nithini_hca,
    linkedinPic: LinkedinPicture,
  },
  {
    name: "Raghavendra C",
    title: "Practicing Umpire",
    img: RaghavendraLogo,
    style: {objectPosition: 'top'},
    link: 'https://www.linkedin.com/in/raghavendran-chandrasekar-508200210?utm_source=share&utm_campaign=share_via&utm_content=profile&utm_medium=ios_app',
    feedback:
      "CoLLearn’s Cricket Umpiring course played a key role in shaping my career. The knowledge and skills I gained under Sriharsha K’s mentorship helped me officiate over 500 matches in prestigious tournaments like the US Open, MiLC, and ICC events. I’ve also had the privilege of mentoring future umpires and helping implement technologies like DRS in my work. The course gave me the confidence and tools to progress to national and international levels, and I’m grateful for the guidance that continues to shape my career. Highly recommend for anyone serious about umpiring!",
    linkedin: "LinkedIn",
    linkedinURL: "https://www.linkedin.com/posts/erfanullah-syed-8361a818_cricket-south-africa-level-1-umpires-certificate-activity-6823345140548087808-ZS2Q/",
    profilePic: Raghavendra,
    linkedinPic: LinkedinPicture,
  },
  {
    name: "Rohith Melkote",
    title: "Practicing Umpire",
    img: RohithMelkoteLogo,
    link: 'https://www.linkedin.com/in/rohith-melkote-737848184/',
    feedback:
      "CoLLearn’s Cricket Umpiring course played a key role in shaping my career. The knowledge and skills I gained under Sriharsha K’s mentorship helped me officiate over 500 matches in prestigious tournaments like the US Open, MiLC, and ICC events. I’ve also had the privilege of mentoring future umpires and helping implement technologies like DRS in my work. The course gave me the confidence and tools to progress to national and international levels, and I’m grateful for the guidance that continues to shape my career. Highly recommend for anyone serious about umpiring!",
    linkedin: "LinkedIn",
    linkedinURL: "https://www.linkedin.com/posts/erfanullah-syed-8361a818_cricket-south-africa-level-1-umpires-certificate-activity-6823345140548087808-ZS2Q/",
    profilePic: RohithMelkote,
    linkedinPic: LinkedinPicture,
  },

  {
    name: "Sriniketh Rao",
    title: "Practicing Umpire",
    img: csa_1,
    link: 'https://www.linkedin.com/in/shrinikethrao?utm_source=share&utm_campaign=share_via&utm_content=profile&utm_medium=ios_app',
    feedback:
      "CoLLearn’s Cricket Umpiring course played a key role in shaping my career. The knowledge and skills I gained under Sriharsha K’s mentorship helped me officiate over 500 matches in prestigious tournaments like the US Open, MiLC, and ICC events. I’ve also had the privilege of mentoring future umpires and helping implement technologies like DRS in my work. The course gave me the confidence and tools to progress to national and international levels, and I’m grateful for the guidance that continues to shape my career. Highly recommend for anyone serious about umpiring!",
    linkedin: "LinkedIn",
    linkedinURL: "https://www.linkedin.com/posts/erfanullah-syed-8361a818_cricket-south-africa-level-1-umpires-certificate-activity-6823345140548087808-ZS2Q/",
    profilePic: SrinikethRao,
    linkedinPic: LinkedinPicture,
  },
  {
    name: "Rohan Jadhav",
    title: "Practicing Umpire",
    img: csa_1,
    link: 'https://www.linkedin.com/in/rohan-shrikrishna-jadhav-25a372212?utm_source=share&utm_campaign=share_via&utm_content=profile&utm_medium=ios_app',
    feedback:
      "CoLLearn’s Cricket Umpiring course played a key role in shaping my career. The knowledge and skills I gained under Sriharsha K’s mentorship helped me officiate over 500 matches in prestigious tournaments like the US Open, MiLC, and ICC events. I’ve also had the privilege of mentoring future umpires and helping implement technologies like DRS in my work. The course gave me the confidence and tools to progress to national and international levels, and I’m grateful for the guidance that continues to shape my career. Highly recommend for anyone serious about umpiring!",
    linkedin: "LinkedIn",
    linkedinURL: "https://www.linkedin.com/posts/erfanullah-syed-8361a818_cricket-south-africa-level-1-umpires-certificate-activity-6823345140548087808-ZS2Q/",
    profilePic: RohanJadhav,
    linkedinPic: LinkedinPicture,
  },
  {
    name: "Anmol",
    title: "",
    img: logo_fmsci,
    style: {objectPosition: 'top'},
    link: 'https://www.linkedin.com/in/anmolsayshalo/',
    feedback:
      "CoLLearn’s Cricket Umpiring course played a key role in shaping my career. The knowledge and skills I gained under Sriharsha K’s mentorship helped me officiate over 500 matches in prestigious tournaments like the US Open, MiLC, and ICC events. I’ve also had the privilege of mentoring future umpires and helping implement technologies like DRS in my work. The course gave me the confidence and tools to progress to national and international levels, and I’m grateful for the guidance that continues to shape my career. Highly recommend for anyone serious about umpiring!",
    linkedin: "LinkedIn",
    linkedinURL: "https://www.linkedin.com/posts/erfanullah-syed-8361a818_cricket-south-africa-level-1-umpires-certificate-activity-6823345140548087808-ZS2Q/",
    profilePic: Anmol,
    linkedinPic: LinkedinPicture,
  },
  {
    name: "Junaid Ahmed",
    style: {objectPosition: 'top'},
    // title: "Practicing Umpire",
    img: santhoshTrophy,
    link: 'https://www.linkedin.com/posts/junaid-ahmed-4ba85613a_an-early-morning-call-on-7th-sept-from-srishty-activity-7116663271264325633-Ys3z?utm_source=share&utm_medium=member_desktop',
    feedback:
      "CoLLearn’s Cricket Umpiring course played a key role in shaping my career. The knowledge and skills I gained under Sriharsha K’s mentorship helped me officiate over 500 matches in prestigious tournaments like the US Open, MiLC, and ICC events. I’ve also had the privilege of mentoring future umpires and helping implement technologies like DRS in my work. The course gave me the confidence and tools to progress to national and international levels, and I’m grateful for the guidance that continues to shape my career. Highly recommend for anyone serious about umpiring!",
    linkedin: "LinkedIn",
    linkedinURL: "https://www.linkedin.com/posts/erfanullah-syed-8361a818_cricket-south-africa-level-1-umpires-certificate-activity-6823345140548087808-ZS2Q/",
    profilePic: JunaidAhmed,
    linkedinPic: LinkedinPicture,
  },
  {
    name: "Allen James",
    title: "Sports Commentator",
    img: IDCA_1,
    link: 'https://www.linkedin.com/in/allen-james-524a27216/',
    feedback:
      "CoLLearn’s Cricket Umpiring course played a key role in shaping my career. The knowledge and skills I gained under Sriharsha K’s mentorship helped me officiate over 500 matches in prestigious tournaments like the US Open, MiLC, and ICC events. I’ve also had the privilege of mentoring future umpires and helping implement technologies like DRS in my work. The course gave me the confidence and tools to progress to national and international levels, and I’m grateful for the guidance that continues to shape my career. Highly recommend for anyone serious about umpiring!",
    linkedin: "LinkedIn",
    linkedinURL: "https://www.linkedin.com/posts/erfanullah-syed-8361a818_cricket-south-africa-level-1-umpires-certificate-activity-6823345140548087808-ZS2Q/",
    profilePic: AllenJames,
    style: {objectPosition:'top'},
    linkedinPic: LinkedinPicture,
  },
  {
    name: "Joy Roy",
    title: "Sports Commentator",
    img: IDCA_1,
    link: 'https://www.linkedin.com/posts/srishtyjain_commentary-entrepreneurship-cricketcommentary-activity-7057573128629096448-O0PL?utm_source=share&utm_medium=member_desktop',
    feedback:
      "CoLLearn’s Cricket Umpiring course played a key role in shaping my career. The knowledge and skills I gained under Sriharsha K’s mentorship helped me officiate over 500 matches in prestigious tournaments like the US Open, MiLC, and ICC events. I’ve also had the privilege of mentoring future umpires and helping implement technologies like DRS in my work. The course gave me the confidence and tools to progress to national and international levels, and I’m grateful for the guidance that continues to shape my career. Highly recommend for anyone serious about umpiring!",
    linkedin: "LinkedIn",
    linkedinURL: "https://www.linkedin.com/posts/erfanullah-syed-8361a818_cricket-south-africa-level-1-umpires-certificate-activity-6823345140548087808-ZS2Q/",
    profilePic: Joy,
    linkedinPic: LinkedinPicture,
  },
  {
    name: "Pari Shukla",
    title: "Cricket Commentator ",
    img: SporiaSports,
    link: 'https://www.linkedin.com/in/pari-shukla-5130272a4?utm_source=share&utm_campaign=share_via&utm_content=profile&utm_medium=android_app',
    feedback:
      "CoLLearn’s Cricket Umpiring course played a key role in shaping my career. The knowledge and skills I gained under Sriharsha K’s mentorship helped me officiate over 500 matches in prestigious tournaments like the US Open, MiLC, and ICC events. I’ve also had the privilege of mentoring future umpires and helping implement technologies like DRS in my work. The course gave me the confidence and tools to progress to national and international levels, and I’m grateful for the guidance that continues to shape my career. Highly recommend for anyone serious about umpiring!",
    linkedin: "LinkedIn",
    linkedinURL: "https://www.linkedin.com/posts/erfanullah-syed-8361a818_cricket-south-africa-level-1-umpires-certificate-activity-6823345140548087808-ZS2Q/",
    profilePic: Pari,
    linkedinPic: LinkedinPicture,
  },
  {
    name: "Raj Krishna",
    title: "Sports Commentator",
    img: SportVot,
    link: 'https://www.linkedin.com/in/raj-krishna-0a7a6726/',
    feedback:
      "CoLLearn’s Cricket Umpiring course played a key role in shaping my career. The knowledge and skills I gained under Sriharsha K’s mentorship helped me officiate over 500 matches in prestigious tournaments like the US Open, MiLC, and ICC events. I’ve also had the privilege of mentoring future umpires and helping implement technologies like DRS in my work. The course gave me the confidence and tools to progress to national and international levels, and I’m grateful for the guidance that continues to shape my career. Highly recommend for anyone serious about umpiring!",
    linkedin: "LinkedIn",
    linkedinURL: "https://www.linkedin.com/posts/erfanullah-syed-8361a818_cricket-south-africa-level-1-umpires-certificate-activity-6823345140548087808-ZS2Q/",
    profilePic: Raj,
    style: {objectPosition: 'top'},
    linkedinPic: LinkedinPicture,
  },
  {
    name: "Swati Bhatia",
    title: "Content Strategist(The Playoffs )",
    img: company9_1,
    link: 'https://www.linkedin.com/posts/swati-bhatia-bb69b6197_another-course-done-and-what-a-course-it-activity-6845326900135555072-zCWw/?utm_source=share&utm_medium=member_desktop',
    feedback:
      "CoLLearn’s Cricket Umpiring course played a key role in shaping my career. The knowledge and skills I gained under Sriharsha K’s mentorship helped me officiate over 500 matches in prestigious tournaments like the US Open, MiLC, and ICC events. I’ve also had the privilege of mentoring future umpires and helping implement technologies like DRS in my work. The course gave me the confidence and tools to progress to national and international levels, and I’m grateful for the guidance that continues to shape my career. Highly recommend for anyone serious about umpiring!",
    linkedin: "LinkedIn",
    linkedinURL: "https://www.linkedin.com/posts/erfanullah-syed-8361a818_cricket-south-africa-level-1-umpires-certificate-activity-6823345140548087808-ZS2Q/",
    profilePic: Swati_bhatia_31,
    linkedinPic: LinkedinPicture,
  },
  {
    name: "P Kruthika",
    title: "Associate - Content (Sports)",
    img: company10_1,
    style: {objectPosition: 'top'},
    link: 'https://www.linkedin.com/in/krithika-padmanabhan-865565215/',
    feedback:
      "CoLLearn’s Cricket Umpiring course played a key role in shaping my career. The knowledge and skills I gained under Sriharsha K’s mentorship helped me officiate over 500 matches in prestigious tournaments like the US Open, MiLC, and ICC events. I’ve also had the privilege of mentoring future umpires and helping implement technologies like DRS in my work. The course gave me the confidence and tools to progress to national and international levels, and I’m grateful for the guidance that continues to shape my career. Highly recommend for anyone serious about umpiring!",
    linkedin: "LinkedIn",
    linkedinURL: "https://www.linkedin.com/posts/erfanullah-syed-8361a818_cricket-south-africa-level-1-umpires-certificate-activity-6823345140548087808-ZS2Q/",
    profilePic: krithika_2,
    linkedinPic: LinkedinPicture,
  },
  {
    name: "Samarth Joshi",
    title: "Content Writer",
    img: career_io_logo,
    link: 'https://www.linkedin.com/posts/samarth-joshi28_internship-update-activity-6831229995000627200-EhZv?utm_source=share&utm_medium=member_desktop',
    feedback:
      "CoLLearn’s Cricket Umpiring course played a key role in shaping my career. The knowledge and skills I gained under Sriharsha K’s mentorship helped me officiate over 500 matches in prestigious tournaments like the US Open, MiLC, and ICC events. I’ve also had the privilege of mentoring future umpires and helping implement technologies like DRS in my work. The course gave me the confidence and tools to progress to national and international levels, and I’m grateful for the guidance that continues to shape my career. Highly recommend for anyone serious about umpiring!",
    linkedin: "LinkedIn",
    linkedinURL: "https://www.linkedin.com/posts/erfanullah-syed-8361a818_cricket-south-africa-level-1-umpires-certificate-activity-6823345140548087808-ZS2Q/",
    profilePic: samarth_joshi,
    linkedinPic: LinkedinPicture,
  },
  {
    name: "Neha Shenoy",
    title: "Content Writer",
    img: Neha_Shenoy_logo,
    link: 'https://www.linkedin.com/in/neha-shenoy-a130b0280/',
    feedback:
      "CoLLearn’s Cricket Umpiring course played a key role in shaping my career. The knowledge and skills I gained under Sriharsha K’s mentorship helped me officiate over 500 matches in prestigious tournaments like the US Open, MiLC, and ICC events. I’ve also had the privilege of mentoring future umpires and helping implement technologies like DRS in my work. The course gave me the confidence and tools to progress to national and international levels, and I’m grateful for the guidance that continues to shape my career. Highly recommend for anyone serious about umpiring!",
    linkedin: "LinkedIn",
    linkedinURL: "https://www.linkedin.com/posts/erfanullah-syed-8361a818_cricket-south-africa-level-1-umpires-certificate-activity-6823345140548087808-ZS2Q/",
    profilePic: Neha_Shenoy,
    linkedinPic: LinkedinPicture,
  },
  {
    name: "Mohit Raghav",
    title: "TV 42",
    img: career_io_logo,
    link: 'https://www.linkedin.com/in/mohit-raghav-7a52b4b0/',
    feedback:
      "CoLLearn’s Cricket Umpiring course played a key role in shaping my career. The knowledge and skills I gained under Sriharsha K’s mentorship helped me officiate over 500 matches in prestigious tournaments like the US Open, MiLC, and ICC events. I’ve also had the privilege of mentoring future umpires and helping implement technologies like DRS in my work. The course gave me the confidence and tools to progress to national and international levels, and I’m grateful for the guidance that continues to shape my career. Highly recommend for anyone serious about umpiring!",
    linkedin: "LinkedIn",
    linkedinURL: "https://www.linkedin.com/posts/erfanullah-syed-8361a818_cricket-south-africa-level-1-umpires-certificate-activity-6823345140548087808-ZS2Q/",
    profilePic: Mohit,
    linkedinPic: LinkedinPicture,
  },
  {
    name: "Neha Shetty",
    title: "Expert, Panellist & Consultant",
    img: kadamba1,
    link: 'https://www.linkedin.com/posts/neha-shetty-880354196_collearn-sportssocialmediamanagement-thankful-activity-7084558544871510017-LJYx?utm_source=share&utm_medium=member_desktop',
    feedback:
      "CoLLearn’s Cricket Umpiring course played a key role in shaping my career. The knowledge and skills I gained under Sriharsha K’s mentorship helped me officiate over 500 matches in prestigious tournaments like the US Open, MiLC, and ICC events. I’ve also had the privilege of mentoring future umpires and helping implement technologies like DRS in my work. The course gave me the confidence and tools to progress to national and international levels, and I’m grateful for the guidance that continues to shape my career. Highly recommend for anyone serious about umpiring!",
    linkedin: "LinkedIn",
    linkedinURL: "https://www.linkedin.com/posts/erfanullah-syed-8361a818_cricket-south-africa-level-1-umpires-certificate-activity-6823345140548087808-ZS2Q/",
    profilePic: Neha_1,
    linkedinPic: LinkedinPicture,
  },
  {
    name: "Vishwaa Rajesh",
    title: "Social Media Manager",
    img: sportwalk_logo,
    link: 'https://www.linkedin.com/in/vishwaa-rajesh-3329a21b3/?utm_source=share&utm_campaign=share_via&utm_content=profile&utm_medium=android_app',
    feedback:
      "CoLLearn’s Cricket Umpiring course played a key role in shaping my career. The knowledge and skills I gained under Sriharsha K’s mentorship helped me officiate over 500 matches in prestigious tournaments like the US Open, MiLC, and ICC events. I’ve also had the privilege of mentoring future umpires and helping implement technologies like DRS in my work. The course gave me the confidence and tools to progress to national and international levels, and I’m grateful for the guidance that continues to shape my career. Highly recommend for anyone serious about umpiring!",
    linkedin: "LinkedIn",
    linkedinURL: "https://www.linkedin.com/posts/erfanullah-syed-8361a818_cricket-south-africa-level-1-umpires-certificate-activity-6823345140548087808-ZS2Q/",
    profilePic: Vishwaa_1,
    linkedinPic: LinkedinPicture,
  },
  {
    name: "Kandukuri Dharma Rakshith ",
    title: "Operation & Community Head",
    img: Bharat_a_22,
    link: 'https://www.linkedin.com/in/kandukuri-dharma-rakshith-54088a1a7/',
    feedback:
      "CoLLearn’s Cricket Umpiring course played a key role in shaping my career. The knowledge and skills I gained under Sriharsha K’s mentorship helped me officiate over 500 matches in prestigious tournaments like the US Open, MiLC, and ICC events. I’ve also had the privilege of mentoring future umpires and helping implement technologies like DRS in my work. The course gave me the confidence and tools to progress to national and international levels, and I’m grateful for the guidance that continues to shape my career. Highly recommend for anyone serious about umpiring!",
    linkedin: "LinkedIn",
    linkedinURL: "https://www.linkedin.com/posts/erfanullah-syed-8361a818_cricket-south-africa-level-1-umpires-certificate-activity-6823345140548087808-ZS2Q/",
    profilePic: Rakshith_1,
    linkedinPic: LinkedinPicture,
  },
  {
    name: "Aromal Sen",
    title: "Sports Analyst",
    img: kadamba1,
    link: 'https://www.linkedin.com/in/aromal-sen-531257265?utm_source=share&utm_campaign=share_via&utm_content=profile&utm_medium=ios_app',
    feedback:
      "CoLLearn’s Cricket Umpiring course played a key role in shaping my career. The knowledge and skills I gained under Sriharsha K’s mentorship helped me officiate over 500 matches in prestigious tournaments like the US Open, MiLC, and ICC events. I’ve also had the privilege of mentoring future umpires and helping implement technologies like DRS in my work. The course gave me the confidence and tools to progress to national and international levels, and I’m grateful for the guidance that continues to shape my career. Highly recommend for anyone serious about umpiring!",
    linkedin: "LinkedIn",
    linkedinURL: "https://www.linkedin.com/posts/erfanullah-syed-8361a818_cricket-south-africa-level-1-umpires-certificate-activity-6823345140548087808-ZS2Q/",
    profilePic: Aromal,
    linkedinPic: LinkedinPicture,
  },
  

];

const SuccessStoriesCard2 = () => {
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
                    style={testimonial.style ? testimonial.style : {}}
                  />
                  <div className={styles.profileinfo}>
                  <div className={styles.logo_wrapper}>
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
                    {testimonial.title && (
                      <p className={styles.title}>{testimonial.title}</p>
                    )}
                  </div>
                </div>

                {/* <hr className={styles.linedivider} /> */}

                {/* <p className={styles.feedback}>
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
                </p> */}

                {/* <div className={styles.linkedinbox}>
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
                </div> */}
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

export default SuccessStoriesCard2;

