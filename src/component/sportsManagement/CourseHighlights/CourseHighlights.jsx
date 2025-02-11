// import { useState } from "react";
// import styles from "./index.module.css"; // Import the CSS module
// import SujayShetty from "../../../assets/SujayShetty.png";
// import upponarrow from "../../../assets/uppon_arrow.svg";
// import downarrow from "../../../assets/down_arrow.svg";

// const AchievementCard = () => {


//   const [isExpanded, setIsExpanded] = useState(false);

//   const accordionData = [
//     "Interactive Learning: Hands-on projects and assignments with Kadamba Technologies and Ludimos B.V.",
//     "Data Management: Master data lifecycle, collection, and management in sports.",
//     "Performance Analytics: Analyze performance across cricket, tennis, and football using key performance indicators (KPIs).",
//     "Data Insights & Visualization: Learn to interpret data, generate insights, and present them to sports stakeholders.",
//     "Real-World Case Study: Work on a detailed case study led by Madan Raj, CEO of Ludimos, analyzing match footage and generating reports.",
//     "Career Opportunities: Explore job roles, global opportunities, and insights into the Indian sports analytics market.",
//      "Personal Branding & Data Journalism: Build your personal brand, leverage data in journalism, and tell impactful stories using data.",
//     "Live Quizzes & Assignments: Engage in group-based assignments and quizzes for hands-on learning.",
//   ];

  
//   const visibleItems = isExpanded ? accordionData : accordionData.slice(0, 4);

//   return (
//     <>
      
//       <div className={styles.container}>
//         <div className={styles.contentSection}>
//           <h3 className={styles.subtitle}>Your Path to Success</h3>
//           <h2 className={styles.title}>What You &apos;ll Achieve</h2>

//           <div className={styles.stats}>
//             <div className={styles.statItem}>
//               <span className={styles.rating}>4.9 ★</span>
//               <p>Program Rating</p>
//             </div>
//             <div className={styles.statItem}>
//               <span className={styles.rating}>10+</span>
//               <p>Industry Projects</p>
//             </div>
//             <div className={styles.statItem}>
//               <span className={styles.rating}>40+</span>
//               <p>Hours of Live Classes</p>
//             </div>
//             <div className={styles.statItem}>
//               <span className={styles.rating}>250+</span>
//               <p>Hiring Partners</p>
//             </div>
//             <div className={styles.statItem}>
//               <span className={styles.rating}>79%</span>
//               <p>Students Placed</p>
//             </div>
//           </div>

//           <div className={styles.accordionContainer}>
//             {visibleItems.map((item, index) => (
//               <div className={styles.accordionItem} key={index}>
//                 <ul>
//                   <li>{item}</li>
//                 </ul>
//               </div>
//             ))}

//             <div
//               className={styles.showMoreButton}
//               onClick={() => setIsExpanded(!isExpanded)}
//             >
//               <span className={styles.showMoreLess}>
//                 {isExpanded ? "Show Less" : "Show More"}
//               </span>
//               <img
//                 src={isExpanded ? upponarrow : downarrow}
//                 alt={isExpanded ? "Collapse" : "Expand"}
//                 className={styles.icon} // Add a class for styling the icon
//               />
//             </div>
//           </div>
//           </div>

//            <div className={styles.imageSection}>
//             <img
//               src={SujayShetty}
//               alt="Sujay Shetty"
//               className={styles.image}
//             />
//           </div>
          
        


//       </div>
      
//     </>
//   );
// };

// export default AchievementCard;

import { useState } from "react";
import styles from "./index.module.css"; // Import the CSS module
import SujayShetty from "../../../assets/SujayShetty.png";
import upponarrow from "../../../assets/uppon_arrow.svg";
import downarrow from "../../../assets/down_arrow.svg";
import student_name_sec_2 from "../../../assets/student_name_sec_2.jpg"
import Erfanulla_Sayed_4 from "../../../assets/Erfanulla_Sayed_4.jpeg"
import Deep_1 from '../../../assets/Deep_1.png'

const AchievementCard = () => {


  const [isExpanded, setIsExpanded] = useState(false);

  const accordionData = [
    "Hands-On Management Experience: Gain practical exposure by managing real-life sports events and working on live case studies.",
    "Dynamic Learning Approach: Engage in interactive modules and assignments designed to simulate real-world sports management scenarios. ",
    "Marketing and Sponsorship Expertise: Master strategies for sports marketing and sponsorship acquisition to build and promote brands effectively. ",
    "Event Planning and Execution: Learn to plan and execute sports events, focusing on logistics, budgeting, and post-event analysis.",
    "Finance and Legal Proficiency: Understand revenue streams, player contracts, and governance to navigate sports finance and legal frameworks.",
     "Athlete and Team Management: Develop skills in athlete representation, performance enhancement, and career progression management.",
    "Analytics and Technological Insights: Leverage data and modern technology to optimize decision-making and achieve sports management success.",
    "Career Development and Networking: Build a professional portfolio and gain mentorship to launch a successful career in sports management."
  ];

  
  const visibleItems = isExpanded ? accordionData : accordionData.slice(0, 4);

  return (
    <>
      
      <div className={styles.container}>
        <div className={styles.contentSection}>
          <h3 className={styles.subtitle}>Your Path to Success</h3>
          <h2 className={styles.title}>What You will Achieve</h2>
{/* 
          <div className={styles.stats}>
            <div className={styles.statItem}>
              <span className={styles.rating}>4.9/5</span>
              <p>Company Rating</p>
            </div>
            <div className={styles.statItem}>
              <span className={styles.rating}>6+</span>
              <p>Industry Projects</p>
            </div>
            <div className={styles.statItem}>
              <span className={styles.rating}>80+</span>
              <p>Hours of Live Classes</p>
            </div>
            <div className={styles.statItem}>
              <span className={styles.rating}>3</span>
              <p>Days of Immersion Program</p>
            </div>
            {/* <div className={styles.statItem}>
              <span className={styles.rating}>79%</span>
              <p>Students Placed</p>
            </div> */}
          {/* </div> */} 

          <div className={styles.accordionContainer}>
            {visibleItems.map((item, index) => (
              <div className={styles.accordionItem} key={index}>
                <ul>
                  <li>{item}</li>
                </ul>
              </div>
            ))}

            <div
              className={styles.showMoreButton}
              onClick={() => setIsExpanded(!isExpanded)}
            >
              <span className={styles.showMoreLess}>
                {isExpanded ? "Show Less" : "Show More"}
              </span>
              <img
                src={isExpanded ? upponarrow : downarrow}
                alt={isExpanded ? "Collapse" : "Expand"}
                className={styles.icon} 
                
              />
            </div>
          </div>
          </div>

        <div className={styles.imageSection}>
            <img
              src={Deep_1}
              alt="Sujay Shetty"
              className={styles.image} 
            />
          </div>
          
</div>
      
    </>
  );
};

export default AchievementCard;