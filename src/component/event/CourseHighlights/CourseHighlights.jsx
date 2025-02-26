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
import Manonmayee2 from "../../../assets/Manonmayee2.png"

const AchievementCard = () => {


  const [isExpanded, setIsExpanded] = useState(false);

  const accordionData = [
    "Practical Experience with Real-Life Projects: Engage in hands-on projects that simulate actual sports event management scenarios, giving students direct insight into industry practices.",
    "Interactive Learning and Scenario-Based Assignments: Participate in dynamic classes featuring real-world case studies, scenario-based questions, and interactive assignments that prepare students for quick problem-solving on the job.",
    "Understanding of Event Planning and Operations: Learn the end-to-end process of planning, organizing, and executing sports events of varying scales, from local tournaments to large-scale competitions.",
    "Budgeting and Financial Management: Develop essential skills in budgeting, financial planning, and resource allocation specific to sports events.",
    "Marketing and Sponsorship Skills: Acquire strategies for marketing sports events and attracting sponsors, understanding the role of media, promotions, and branding in the sports industry.",
    "Legal and Compliance Knowledge: Gain insights into legal, regulatory, and compliance aspects of sports event management, ensuring the ethical and lawful operation of events.",
    "Crisis and Risk Management: Learn to identify potential risks, prepare for crisis situations, and handle unexpected challenges effectively during events.",
    "Team Leadership and Communication: Develop skills to lead teams, coordinate with multiple stakeholders, and communicate effectively across different roles in event management.",
    "Career Development and Job-Readiness: Receive guidance on building a career in sports event management, including resume-building, interview preparation, and personal branding in the industry.",
    //  "Personal Branding & Data Journalism: Build your personal brand, leverage data in journalism, and tell impactful stories using data.",
    // "Live Quizzes & Assignments: Engage in group-based assignments and quizzes for hands-on learning.",
  ];

  
  const visibleItems = isExpanded ? accordionData : accordionData.slice(0, 4);

  return (
    <>
      
      <div className={styles.container}>
        <div className={styles.contentSection}>
          <h3 className={styles.subtitle}>Your Path to Success</h3>
          <h2 className={styles.title}>What You will Achieve</h2>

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
              <span className={styles.rating}>32+</span>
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
              src={Manonmayee2}
              alt="Sujay Shetty"
              className={styles.image}
            />
          </div>
          
</div>
      
    </>
  );
};

export default AchievementCard;