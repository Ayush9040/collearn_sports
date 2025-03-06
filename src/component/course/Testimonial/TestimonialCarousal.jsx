
import { useState } from "react";
import styles from "./index.module.css";
import LeftArrow from "../../../assets/left_arrow.svg";
import RightArrow from "../../../assets/right_arrow.svg";
import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";
import ANavatejaReddy from "../../../assets/ANavatejaReddy_Linkedin.png";
import GauravShinkar from "../../../assets/GauravShinkar_Linkedin.png";
import OkechukwuJamal from "../../../assets/OmkarGaonkar_Linkedin.png";
import OkechukwuJamal_1 from '../../../assets/OkechukwuJamal.png'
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
import SayemHosen from '../../../assets/Sayem Hossen.jpg'
import OmkarGaonkar from '../../../assets/OmkarGaonkar_Linkedin.png'
import SudharshanSridharan from '../../../assets/SudharshanSridharan_Linkedin.png'
import LinkedinPicture   from '../../../assets/linkedin_logo.png'
import { Deep_Gadhia, Pranav_Khandale, Vigneshram, AswathGanesh, ShashankRamesh, Vinay, SahilMathur, ApurvEkansh, Omkar, Srijay, Shahid, Aniket, Zeerak, HariPrasad, Amey, Nikhil, AshishSagar, Rohan, Sudharshan, Ankit, Akshay, Lovekush, Nakul, } from "../../../images/images";


const testimonials = [
  // {
  //   name: "A Navateja Reddy",
  //   title: "Kadamba Technologies, Sports Analyst",
  //   feedback:
  //    "I received a lot of guidance in this course on Sports Analysis, which I'm striving to comprehend at work. For my findings to be more insightful, they also made me aware of several crucial factors I need to take into account and a framework I should follow when studying the sports industry. The finest part of the course is the assignment where you get to comprehend the precise scenario in Sports Analysis and it made me feel thrilled. All insights about the sector were provided with practical examples. The mentorship and Job Opportunities Provided by them are excellent I would like to personally thank my Mentor Gaurav Sundararaman for effectively directing me and Srishty Jain for guiding me through Job opportunities and network formation in the sports industry.",
  //   linkedin: "LinkedIn",
  //   linkedinURL: "https://www.linkedin.com/in/anavatejareddy/",
  //   profilePic: ANavatejaReddy,
  //   linkedinPic: LinkedinPicture,
  // },
  {
    name: "Gaurav Shinkar",
    title: "Senior Data Analyst - Reliance Foundation",
    feedback:
    "I am glad to share that I have completed the course on Sports Analytics with Gaurav Sundararaman, Senior Data Analyst, ESPN. This course was designed with such perfection that it gave me clarity about what do I need to do for getting into the Indian sports Industry/ Eco-System. We also had some hands-on assignments which gave me experience & perspective of how to do sports Analysis. Gaurav Sundararaman answered all the questions with such a realistic approach & irrespective of time, which I found very different from others. Recommended for those who want to figure out his or her way into the sports Industry. I would also like to thank CoLLearn & Srishty Jain, CFA, CAIA for this amazing opportunity. #SportsAnalytics #sportsindustry #SportsJobs #Datascience",
    linkedin: "LinkedIn",
    linkedinURL: "https://www.linkedin.com/in/gauravshinkar/",
    profilePic: GauravShinkar,
    linkedinPic: LinkedinPicture,
  },
  {
    name: "Okechukwu Jamal",
    title: "Team Performance Analyst Team Performance Analyst - Nigeria Cricket Federation",
    feedback:
      "We don’t stop learning!! Finally got certified as a Sport Analyts by CoLLearn under the guidance and mentorship of Gaurav Sundararaman. I have always wanted to tow the line of Sport Performance analysis but didn’t know how to go about it until I came in contact with Mrs. Srishty Jain who encouraged me to partake in the course and trust me I didn’t regret one bit. Thank you Gaurav Sundararaman for the wonderful lectures and hands on project that put us all on our feet. And also to CoLLearn, thank you so much for bringing this course close to me. Indeed their is no distance in learning.",
    linkedin: "LinkedIn",
    linkedinURL: "https://www.linkedin.com/posts/okechukwu-jamal-onwudiwe-471828182_we-dont-stop-learning-finally-got-certified-activity-7094768914626191360-I9E3?utm_source=share&utm_medium=member_desktop",
    profilePic: OkechukwuJamal_1,
    linkedinPic: LinkedinPicture,
  },
    
  // {
  //   name: "Tanvi Takane",
  //   title: "Performance Analyst - Kolhapur Tuskers",
  //   feedback:
  //     "Excited to share my Cricket Analysis course completion certificate! All ready to use data-driven insights to fuel my passion for the game.",
  //   linkedin: "LinkedIn",
  //   profilePic: TanviTakane,
  //   linkedinURL: "https://www.linkedin.com/in/deep-gadhia/",
  //   linkedinPic: LinkedinPicture,
  // },
  // {
  //   name: "Riddhi Kandoli",
  //   title: "Transnational Institute of Sports and Management",
  //   feedback:
  //     "I would like to share my learning experience with CoLearn. The sessions were informative and engaging, with a focus on the practical applications of sports analytics.",
  //   linkedin: "LinkedIn",
  //   profilePic: RiddhiKandoli,
  //   linkedinURL: "https://www.linkedin.com/in/deep-gadhia/",
  //   linkedinPic: LinkedinPicture,
  // },
  // {
  //   name: "Pratik Dash",
  //   title: "Sports Analyst",
  //   feedback:
  //     "2002: Sourav Ganguly waved his T-shirt from Lord’s balcony as Yuvraj Kaif and Yuvraj Singh scored match-breaking innings and helped India clinch the series against England.",
  //   linkedin: "LinkedIn",
  //   profilePic: PratikDash,
  //   linkedinURL: "https://www.linkedin.com/in/deep-gadhia/",
  //   linkedinPic: LinkedinPicture,
  // },
  // {
  //   name: "Ashish Mehrotra",
  //   title: "Sports Analyst",
  //   feedback:
  //     "I am glad to share that I have completed Sports Analytics Course by Gaurav Sundararaman. The course structure was very interactive and hands-on assignments gave me insight.",
  //   linkedin: "LinkedIn",
  //   profilePic: AshishMehrotra,
  //   linkedinURL: "https://www.linkedin.com/in/deep-gadhia/",
  //   linkedinPic: LinkedinPicture,
  // },
  // {
  //   name: "Hemanth Rajkumar",
  //   title: "Sports Management Professional",
  //   feedback:
  //     "I’m delighted to inform you that I successfully completed CoLearn’s Sports Analytics Course.",
  //   linkedin: "LinkedIn",
  //   profilePic: HemanthRajkumar,
  //   linkedinURL: "https://www.linkedin.com/in/deep-gadhia/",
  //   linkedinPic: LinkedinPicture,
  // },
  // {
  //   name: "Chetan Raj",
  //   title: "Sports Event Management",
  //   feedback:
  //     "Hi everyone, I’m glad to share that I successfully completed Sports Analytics Course offered by CoLearn.",
  //   linkedin: "LinkedIn",
  //   profilePic: ChetanRaj,
  //   linkedinURL: "https://www.linkedin.com/in/deep-gadhia/",
  //   linkedinPic: LinkedinPicture,
  // },
  // {
  //   name: "Roshan Suvarna",
  //   title: "Sports Analyst",
  //   feedback:
  //     "The only thing I never tired of is watching, eating, and breathing sports. Completed my Sports Analytics course with CoLearn.",
  //   linkedin: "LinkedIn",
  //   profilePic: RoshanSuvarna,
  //   linkedinURL: "https://www.linkedin.com/in/deep-gadhia/",
  //   linkedinPic: LinkedinPicture,
  // },
  // {
  //   name: "Aditya Kulyelekhar",
  //   title: "Assistant Editor - Sports India TV",
  //   feedback:
  //     "Took up this course to learn something new in cricket and other sports. At the end of it, I am very much thankful for Gaurav Sundararaman and CoLearn.",
  //   linkedin: "LinkedIn",
  //   profilePic: AdityaKulyelekhar,
  //   linkedinURL: "https://www.linkedin.com/in/deep-gadhia/",
  //   linkedinPic: LinkedinPicture,
  // },
  // {
  //   name: "Kshitij Kumar",
  //   title: "Sports Content Writer",
  //   feedback:
  //     "I am glad to share that I have completed the course on Sports Analytics with Gaurav Sundararaman. I got a different perspective on how sports.",
  //   linkedin: "LinkedIn",
  //   profilePic: KshitijKumar,
  //   linkedinURL: "https://www.linkedin.com/in/deep-gadhia/",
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
  {
    name: "Sayem Hosen",
    title: "Performance Analyst - Bangladesh Cricket Board",
    feedback:
      "Just finished a course on Sports Analytics with Gaurav Sundararaman by CoLLearn. I really appreciate Gaurav Sundararaman  to incorporate most of the topics and explain in such an organized and simple manner. As Cricket Coach I just understand Cricket Analysis.  Even as a person with no prior analytical knowledge of other Sports like : Football, Tennis, Table Tennis, Hockey & Other Sports , it was really comfortable for me to follow each of the Classes. I generally enjoyed the course and I think that it's a good option to start working Sports Data Analytics. I would recommend the course to everyone who wants to grasp basic to intermediate level skill in Sports Analytics I'd like to thank Srishty Jain, CFA, CAIA for arranging this amazing course. Looking forward to use everything that I've learnt from the course. All the best CoLLearn",
    linkedin: "LinkedIn",
    profilePic: SayemHosen,
    linkedinURL: "https://www.linkedin.com/posts/sayem-hosen-61065b17_sports-analytics-activity-6807361475615846400-OLwf?utm_source=share&utm_medium=member_desktop",
    linkedinPic: LinkedinPicture,
  },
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
  //   title: "Sports Statistician - Sports Tiger",
  //   feedback:
  //     "Being very much passionate about cricket stats and numbers I decided to do this course to get to know more about the Sports Analytics and its wide range of application in Sports industry. This course gave a clarity of how Sports Industry works and how it is viewed in a different perspective from the point of an analyst and the media house. Real-time case studies and class assignments have been very integral in the learning process, Thanks to my team mate Sahil Mathur who helped our team in a tough situation to deal those case studies in an effective manner.",
  //   linkedin: "LinkedIn",
  //   profilePic: SudharshanSridharan,
  //   linkedinURL: "https://www.linkedin.com/posts/sudharshan-sridharan-95b5a4156_sports-analytics-ugcPost-6807267970419703808-9W4O/",
  //   linkedinPic: LinkedinPicture,
  // },
  {
    name: "Deep Gadhia",
    title: "Editorial Analyst - ESPN",
    feedback:
      "I’m delighted to share that I’m starting a new position as an Editorial Analyst at Disney Star and ESPN Cricinfo! Looking forward to the exciting opportunities ahead and working with the wonderful team. Would like to thank Gaurav Sundararaman, Srishty Jain and CoLLearn for this opportunity and the constant guidance throughout. Really grateful to them! ",
    linkedin: "LinkedIn",
    profilePic: Deep_Gadhia,
    linkedinURL: "https://www.linkedin.com/in/deep-gadhia/",
    linkedinPic: LinkedinPicture,
  },
  {
    name: "Pranav Khandale",
    title: "Team Manager - Raigad Royals",
    feedback:
      "Last few months have been pretty exciting with CoLLearn, Thanks to Gaurav Sundararaman and Roshan Shetty I got a complete different perspective over sports. After a long time I felt that i had taken a right decisions to enrol for the Sports Analysis and Sports Commentary courses. Don't know how far would i go, but trust me this has been an excellent start to a new career. ",
    linkedin: "LinkedIn",
    profilePic: Pranav_Khandale,
    linkedinURL: "https://www.linkedin.com/posts/pranav-khandale-22167213_last-few-months-have-been-pretty-exciting-activity-6778339853491855360-r6ym/?utm_source=share&utm_medium=member_desktop",
    linkedinPic: LinkedinPicture,
  },
  {
    name: "Vigneshram S",
    title: "Sports Data Analyst Intern - Spoda AI",
    feedback:
      "🌟 Thrilled to announce my completion of the Sports Analytics course conducted by Srishty Jain and the entire CoLLearn team ,  under the invaluable guidance of Gaurav Sundararaman. Throughout the course, I worked on hands on projects in cricket, football, and tennis, collaborating with two renowned industry companies to gain practical experience. ",
    linkedin: "LinkedIn",
    profilePic: Vigneshram,
    linkedinURL: "https://www.linkedin.com/posts/vigneshram-s-4003a0203_sports-analytics-certification-activity-7172931073595625472-MPa4?utm_source=share&utm_medium=member_desktop",
    linkedinPic: LinkedinPicture,
  },
  // {
  //   name: "Rajat Katyal",
  //   title: "Head Aikyam - JSW Steel",
  //   feedback:
  //     "Very happy to state that have taken another step towards my passion in Cricket & Sports. Thanks a lot Team CoLLearn and Gaurav for the excellent course which gives a very accurate picture of the World Of Sports in India and things to do to succeed in the same.",
  //   linkedin: "LinkedIn",
  //   // profilePic: Vigneshram,
  //   linkedinURL: "https://www.linkedin.com/posts/rajat-katyal-594b901a_one-more-step-activity-6785936266190966784-rXr4/",
  //   linkedinPic: LinkedinPicture,
  // },
  {
    name: "Omkar Gaonkar",
    title: "Freelancer - Sports For All",
    feedback:
      "I have always been a Sports passionate perosn and Cricket in particular. But I couldn't pursue playing cricket as my career due to academic commitments. But I always wanted to do something related to Sports. The course helped me to know various job roles which are into Sports Analysis which I was unaware of.",
    linkedin: "LinkedIn",
    profilePic: Omkar,
    linkedinURL: "https://www.linkedin.com/posts/omkar-gaonkar-440785166_sports-analytics-with-gaurav-sundararaman-activity-6744472611046088704-3F-t/",
    linkedinPic: LinkedinPicture,
  },
  {
    name: "Ashwath Ganesh",
    title: "Assistant Manager - ESG - Way cool foods",
    feedback:
      "Very happy to state that have taken another step towards my passion in Cricket & Sports. Thanks a lot Team CoLLearn and Gaurav for the excellent course which gives a very accurate picture of the World Of Sports in India and things to do to succeed in the same.",
    linkedin: "LinkedIn",
    profilePic: AswathGanesh,
    linkedinURL: "https://www.linkedin.com/posts/aswathganesh_some-of-you-guys-wouldve-noticed-me-talk-activity-6744286495772962816-_cfI/",
    linkedinPic: LinkedinPicture,
  },
  {
    name: "Shashank Ramesh",
    title: "Revenue Analyst - Extreme Networks",
    feedback:
      "I've always been so passionate about cricket and have invested so much time in watching and understanding the sport!! I came across an ad about the course - Sports Analytics with Gaurav Sundararaman through CoLLearn and thought I'd give it a go. Course was 16 hours long spread across 1 week and trust me, that is the best 1 week I've ever invested in learning something. The course was interactive, fun and so much informative. I learnt a lot of stuff about data related to sports, particularly Cricket!! Gaurav helped me look at Cricket from a different perspective and this perspective is much more interesting.",
    linkedin: "LinkedIn",
    profilePic: ShashankRamesh,
    linkedinURL: "https://www.linkedin.com/posts/sashank-ramesh-a88710172_certificate-ugcPost-6787743281762709504-tM4M/",
    linkedinPic: LinkedinPicture,
  },
  {
    name: "Vinay Waingankar",
    title: "Data Scientist - Offee",
    feedback:
      "What's better than to trigger the year, equipping some skill. I always wanted to learn in the field of sports & I have already completed the P.G course in Data Science. This course boosted my analytical skills in Sports. Thanks for mentoring CoLLearn & Thanks for your guidance throughout the course",
    linkedin: "LinkedIn",
    profilePic: Vinay,
    linkedinURL: "https://www.linkedin.com/posts/vinaywaingankar_collearn-certified-sports-analytics-ugcPost-6758068069320417280-_hcH/",
    linkedinPic: LinkedinPicture,
  },
  {
    name: "Mohammed Shahid S",
    title: "Senior Analyst - Accenture",
    feedback:
      "We all need a good foundation and starting point in any field or even aspect of life! It's really amazing and enthralling to pursue your passion and take it up as a career no matter how high or hard the obstacles. My passion for sports had been so deep that I had a calling for sports which gives me happiness and happiness only The course was fun,interactive and a whole lot insightful provided by Gaurav Sundararaman through a common sharing point of passion for sports I would like to thank Srishty Jain, CFA, CAIA and CoLLearn and also Gaurav Sundararaman",
    linkedin: "LinkedIn",
    profilePic: Shahid,
    linkedinURL: "https://www.linkedin.com/posts/mohammed-shahid-s-77846a68_sports-analytics-with-gaurav-sundararaman-ugcPost-6744284606369034240-WwcG/",
    linkedinPic: LinkedinPicture,
  },
  {
    name: "Aniket Shinde",
    title: "Business Intelligence Manager - Haleon",
    feedback:
      "The last few weeks have been an inspiration and a massive awakening for me as I experienced the use of data and analytics in Sports. Having played competitive cricket, I was curious to know more about the role of analytics in sports. Gaurav Sundararaman, Senior Data Analyst, ESPN along with CoLLearn, Srishty Jain, CFA, CAIA imparted an exceptional program which introduced the best in class analytics and techniques used in modern day sports. Worked on several projects which ranged from Strategizing Chennai Super Kings (CSK) Kings 2021 IPL comeback strategy, identifying the GOAT in Tennis - Roger Federer - Rafael Nadal - Novak Djokovic and executing some sharp video analytics in soccer. And it didn't end there, got a real low down of how data is used by Indian Cricket Team, Indian Premier League, through some fascinating case studies.",
    linkedin: "LinkedIn",
    profilePic: Aniket,
    linkedinURL: "https://www.linkedin.com/posts/aaniketshinde_sportsanalytics-cricket-tennis-activity-6759252841279438848-tXf8/",
    linkedinPic: LinkedinPicture,
  },
  {
    name: "Zeerak Mehdi",
    title: "Lead Software Engineer - Tekion Corp",
    feedback:
      "For people interested in sports analytics careers in India, do check out CoLLearn's Sports Analytics with Gaurav Sundararaman. A really great course if you want an insight into the inner workings of this industry. The sessions were great and informative, and the assignments were a hoot and a half!",
    linkedin: "LinkedIn",
    profilePic: Zeerak,
    linkedinURL: "https://www.linkedin.com/posts/zeerak-mehdi-ab6a9134_for-people-interested-in-sports-analytics-activity-6807209943029153792-5it6/",
    linkedinPic: LinkedinPicture,
  },
  {
    name: "Hari Prasad Devendran",
    title: "Teacher - KC High",
    feedback:
      "I had a very good learning experience in Sports Analytics offered by CoLLearn. I liked the way the course was structured with interesting exercises and assignments. I have gained a lot of insights about Sports Analytics and different avenues in the field and the state of the field in India. Gaurav Sundararaman made every session very interactive and lively.",
    linkedin: "LinkedIn",
    profilePic: HariPrasad,
    linkedinURL: "https://www.linkedin.com/posts/hari-prasad-devendran-ba5131112_i-had-a-very-good-learning-experience-in-activity-6758344850455846912-oX8m/",
    linkedinPic: LinkedinPicture,
  },
  {
    name: "Amey Kulkarni",
    title: "Golf Writer - Sportskeeda",
    feedback:
      "CoLLearn It was a great course about sports analytics learnt a lot of new things from Gaurav Sundararaman about sports data and how to use it effectively not only by just looking at it but also how to dig deep into it. It was also great to hear different experiences from him and how to deal with the problems and situations in the sports industry.",
    linkedin: "LinkedIn",
    profilePic: Amey,
    linkedinURL: "https://www.linkedin.com/posts/amey-kulkarni-786a5016b_collearn-it-was-a-great-course-about-sports-activity-6744285017045901312-iBx3/",
    linkedinPic: LinkedinPicture,
  },
  {
    name: "Nikhil Pendse",
    title: "Director - Elastik Team",
    feedback:
      "So glad that I went through this unique and enlightening Sports Analytics Course with the Best in Industry - Gaurav Sundararaman. The Perspective, Key Differentiators, Analysis Details and Actual Industry examples and case studies all well packaged in one course. Thanks CoLLearn and Gaurav Sundararaman!",
    linkedin: "LinkedIn",
    profilePic: Nikhil,
    linkedinURL: "https://www.linkedin.com/posts/nikhilpendse301_certificate-sports-analytics-with-gaurav-activity-6846313199529275392-GYDB/",
    linkedinPic: LinkedinPicture,
  },
  {
    name: "Ashish Sagar",
    title: "Senior Vice President - HDFC",
    feedback:
      "When Learning and Passion combine... Thanks Gaurav Sundararaman and CoLLearn for this amazing course ..",
    linkedin: "LinkedIn",
    profilePic: AshishSagar,
    linkedinURL: "https://www.linkedin.com/posts/ashishsagar_when-learning-and-passion-combine-thanks-activity-6807207733171908608-DDjO/",
    linkedinPic: LinkedinPicture,
  },
  {
    name: "Rohan Swarnkar",
    title: "Cricket Statistician",
    feedback:
      "Thanks Gaurav Sundararaman for this very insightful course and sharing your experience with us. For me, this course has been a great learning, expanding my understanding of sports and data associated with it. Special mention to CoLLearn for bringing out this amazing course.",
    linkedin: "LinkedIn",
    profilePic: Rohan,
    linkedinURL: "https://www.linkedin.com/posts/rohanswarnkar_sports-analytics-activity-6758069299975372800-n7VQ/",
    linkedinPic: LinkedinPicture,
  },
  {
    name: "Sudharshan Sridharan",
    title: "Sports Statistician - Sports Tiger",
    feedback:
      "Being very much passionate about cricket stats and numbers I decided to do this course to get to know more about the Sports Analytics and its wide range of application in Sports industry. This course gave a clarity of how Sports Industry works and how it is viewed in a different perspective from the point of an analyst and the media house. Real-time case studies and class assignments have been very integral in the learning process, Thanks to my team mate Sahil Mathur who helped our team in a tough situation to deal those case studies in an effective manner.",
    linkedin: "LinkedIn",
    profilePic: Sudharshan,
    linkedinURL: "https://www.linkedin.com/posts/sudharshan-sridharan-95b5a4156_sports-analytics-ugcPost-6807267970419703808-9W4O/",
    linkedinPic: LinkedinPicture,
  },
  {
    name: "Nakul Deshpande",
    title: "Delivery Leader - NuSummit",
    feedback:
      "Analytics and Sports both are of my interest and thus it was fun doing this course. Thanks Gaurav Sundararaman and CoLLearn for organising such a detailed course.",
    linkedin: "LinkedIn",
    profilePic: Nakul,
    linkedinURL: "https://www.linkedin.com/posts/nakul-deshpande-49018443_sports-analytics-with-gaurav-sundararaman-ugcPost-6787444650740391937-4eqA/",
    linkedinPic: LinkedinPicture,
  },
  {
    name: "Akshay",
    title: "Robotics Engineer - EarthSense, Inc",
    feedback:
      "I have always been an ardent sports fan be it Football, Cricket, Tennis, Formula1, etc. I have watched them with the same enthusiasm or have followed them over the years with different levels of commitment. After the last week that I spent listening to Gaurav Sundararaman and attending his course on Sports Analytics, I got a different perspective on how sports can be viewed as an analyst. How data analytics and data visualization can help sports franchises to achieve success, how it needs to be implemented in India",
    linkedin: "LinkedIn",
    profilePic: Akshay,
    linkedinURL: "https://www.linkedin.com/posts/akshay1212_sportsanalyticsakshay-ugcPost-6785952696009666560--t_T/",
    linkedinPic: LinkedinPicture,
  },
  {
    name: "Ankit ",
    title: "Senior Analytics Manager - II - Walmart Global Tech India",
    feedback:
      "Happy to have completed the course Sports Analytics with Gaurav Sundararaman. Thank you for your effort in providing invaluable insights into the world of Sports Analytics! Had a great time learning with a fun batch of collearners 🙂",
    linkedin: "LinkedIn",
    profilePic: Ankit,
    linkedinURL: "https://www.linkedin.com/posts/ankit-baheti-57310334_sports-analytics-certificate-ugcPost-6747767844156637184-ej68/",
    linkedinPic: LinkedinPicture,
  },



  // {
  //   name: "Aratrick Mondal",
  //   title: "Chief Content Producer, Sports - Hindustan Times",
  //   feedback:
  //     "Just finished a course on Sports Analytics with Gaurav Sundararaman by CoLLearn. It was truly a great experience. Learned a lot of things that I truly did not know about and some that I knew about but had considered insignificant until now. We were also given assignments during class hours and as homework. Sir was very patient with the doubt clearing part which makes it easier for students to interact and also shared his personal experiences from the field of work which gives us an insight into this new industry",
  //   linkedin: "LinkedIn",
  //   profilePic: Vinay,
  //   linkedinURL: "https://www.linkedin.com/posts/aratrick-mondal-592528138_work-activity-6744285481942466560-CSjd/",
  //   linkedinPic: LinkedinPicture,
  // },
  {
    name: "Lovekush Singhania",
    title: "Consultant - Trinity Life Sciences",
    feedback:
      "I signed up for a Sports Analytics programme and the thing that most impressed me is that I am now asking questions that I never knew were part of Data Analytics and Analysis. Looking forward to doing great work in this field. Credit to Gaurav Sundararaman and CoLLearn",
    linkedin: "LinkedIn",
    profilePic: Lovekush,
    linkedinURL: "https://www.linkedin.com/posts/lovekush-singhania-4281a116_i-signed-up-for-a-sports-analytics-programme-activity-6744284753547137024-1Gr6/",
    linkedinPic: LinkedinPicture,
  },
  {
    name: "Sahil Mathur",
    title: "Sub Editor/ Reporter - Sportstar",
    feedback:
      "I took up this sports analytics course because I wanted to learn more about the industry and know how to get going to start a career in it and I was not disappointed. With the help of this course, I got good insights into how things work and what to expect. I want to thank CoLLearn and Gaurav Sundararaman for providing this opportunity to help me take the first step towards my dream. While there’s still some time to go when I hopefully get to enter this industry, I now know exactly how to approach things that I was earlier clueless about.",
    linkedin: "LinkedIn",
    profilePic: SahilMathur,
    linkedinURL: "https://www.linkedin.com/posts/sahil-mathur-7aa731154_certificate-of-completion-ugcPost-6807268614572441600-v857/",
    linkedinPic: LinkedinPicture,
  },
  {
    name: "Apurv Ekansh",
    title: "Senior Assoicate - JPMorgan Chase & Co",
    feedback:
      "Mind processes visuals more efficiently and effectively than words. Have always been a fanatic whenever it comes to sports especially Cricket and Lawn Tennis. The desire to analyze sports data was something that was long pending on my bucket list. With the help of this course I got an opportunity to learn about Sports Analytics from Gaurav Sundararaman who's the best in business.",
    linkedin: "LinkedIn",
    profilePic: ApurvEkansh,
    linkedinURL: "https://www.linkedin.com/posts/apurv-ekansh_sports-analytics-with-gaurav-sundararaman-ugcPost-6807677097197264896-aC79/",
    linkedinPic: LinkedinPicture,
  },
  {
    name: "Srijay TR",
    title: "International Rifel Shooter - NRAI",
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
