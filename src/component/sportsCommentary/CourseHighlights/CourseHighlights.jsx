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
import Anmol_sc from "../../../assets/anmol.png"

const AchievementCard = () => {


  const [isExpanded, setIsExpanded] = useState(false);

  const accordionData = [
    "Hands-On Commentary Experience: Gain real-world experience by commentating live sports events, analyzing match strategies, and narrating impactful stories.",
    "Dynamic Learning Approach: Engage in scenario-based commentaries, mock sessions, and case studies for comprehensive skills development.",
    "Voice Modulation and Expression: Master techniques to keep audiences engaged with a clear, captivating, and professional commentary style.",
    "Match Analysis and Preparation: Learn to break down match scenarios, research team/player statistics, and create detailed commentary scripts.",
    "Networking and Career Support: Build connections with top commentators, mentors, and industry experts while enhancing your professional portfolio.",
    //  "Personal Branding & Data Journalism: Build your personal brand, leverage data in journalism, and tell impactful stories using data.",
    // "Live Quizzes & Assignments: Engage in group-based assignments and quizzes for hands-on learning.",
  ];

  
  const visibleItems = isExpanded ? accordionData : accordionData.slice(0, 4);

  return (
    <>
      
      <div className={styles.container}>
        <div className={styles.contentSection}>
          <h3 className={styles.subtitle}>Your Path to Success</h3>
          <h2 className={styles.title}>What You &apos;ll Achieve</h2>

          {/* <div className={styles.stats}>
            <div className={styles.statItem}>
              <span className={styles.rating}>4.9/5</span>
              <p>Course Rating</p>
            </div>
            <div className={styles.statItem}>
              <span className={styles.rating}>3+</span>
              <p>Industry Projects</p>
            </div>
            <div className={styles.statItem}>
              <span className={styles.rating}>24+</span>
              <p>Hours of Live Classes</p>
            </div>
            <div className={styles.statItem}>
              <span className={styles.rating}>50+</span>
              <p>Hiring Partners</p>
            </div> */}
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
                // Add a class for styling the icon
              />
            </div>
          </div>
          </div>

           <div className={styles.imageSection}>
            <img
              src={Anmol_sc}
              alt="Sujay Shetty"
              className={styles.image}
            />
          </div>
          
</div>
      
    </>
  );
};

export default AchievementCard;