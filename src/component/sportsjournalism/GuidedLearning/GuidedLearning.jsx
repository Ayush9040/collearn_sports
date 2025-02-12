// import { useState } from "react";
// import styles from "./index.module.css";
// import resume from "../../../assets/resume_icon.svg";
// import portfolio from "../../../assets/portfolio_icon.svg";
// import analytics from "../../../assets/analytics_icon.svg";
// import live from "../../../assets/live_icon.svg";
// import mentorship from "../../../assets/mentorship.svg";
// import resourse from "../../../assets/resourse_icon.svg";
// import alignskill from "../../../assets/alignskill_icon.svg";
// import handsonproject from "../../../assets/project_icon.svg";
// import network from "../../../assets/network_icon.svg";
// import realworldapp from '../../../assets/real_world_app_icon.svg'
// import portfoliodevelopment from '../../../assets/portfolio_development_icon.svg'
// import career from "../../../assets/advanced_career_icon.svg";

// const GuidedLearning = () => {
//   const [activeTab, setActiveTab] = useState("placement");

//   const content = {
//     placement: [
//       {
//         icon: resume,
//         title: "Build a Standout Resume",
//         description:
//           "Learn the art of creating a standout resume that effectively showcases your skills and experiences, applicable to various industries and roles.",
//       },
//       {
//         icon: portfolio,
//         title: "Create a Winning Portfolio",
//         description:
//           "Work on curated projects and assignments designed to simulate real-world challenges, helping you build a compelling portfolio that demonstrates your skills to potential employers.",
//       },
//       {
//         icon: analytics,
//         title: "Explore Career Paths in Sports Analytics",
//         description:
//           "Access exclusive job opportunities in sports analytics with personalized support through every interview step. From resume reviews to strategic advice, we help you prepare confidently for career success.",
//       },
//     ],
//     learning: [
//       {
//         icon: live,
//         title: "Interactive Live Sessions",
//         description:
//           "Regular expert-led classes and Q&A sessions enable students to clarify concepts and deepen understanding.",
//       },
//       {
//         icon: mentorship,
//         title: "Personal Mentorship",
//         description:
//           "One-on-one mentorship to guide students through advanced analytics tools and data interpretation.",
//       },
//       {
//         icon: resourse,
//         title: "Exclusive Resource Access",
//         description:
//           "Comprehensive datasets, case studies, and resources for hands-on learning.",
//       },
//     ],
//     mentorship: [
//       {
//         icon: alignskill,
//         title: "Align Skills with Industry Roles",
//         description:
//           "Gain clarity on various career trajectories in sports analytics, with personalized advice on how to align your skills and interests with in-demand roles in the industry.",
//       },
//       {
//         icon: handsonproject,
//         title: "Hands-on Project Guidance",
//         description:
//           "Collaborate with mentors on real-world sports analytics projects, getting helpful feedback on analyzing data, creating prediction models, and making data-driven decisions.",
//       },
//       {
//         icon: network ,
//         title: "Expand Your Network",
//         description:
//           "Access to Experts, Alumni, and Networking: Connect with sports analytics professionals and mentors through guest lectures and networking events, gaining valuable insights and industry contacts.",
//       },
//     ],

//      projects: [
//           {
//             icon: realworldapp,
//             title: "Real-World Applications",
//             description:
//               "Gain practical experience by working on live projects that simulate industry scenarios in collaboration with Kadamba and Ludimos Technologies.",
//           },
//           {
//             icon: career,
//             title: "Advance Your Career",
//             description:
//               "Upon successful completion of the project, candidates will gain access to future paid projects, pre-placement interviews, and potential job opportunities, enhancing their career prospects in the sports analytics field.",
//           },
//           {
//             icon: portfoliodevelopment,
//             title: "Portfolio Development",
//             description:
//               "Build a portfolio showcasing completed projects, which can aid in future job applications.",
//           },
//         ],
        
//   };

//   return (
  
//     <div className={styles.container}>
     
//       <h3 className={styles.subtitle}>Your Journey to a Winning Career </h3>
//       <h2 className={styles.title}> Guided Learning and Career Support</h2>
//       <div className={styles.buttonGroup}>
//         <button
//           className={`${styles.tabButton} ${
//             activeTab === "learning" ? styles.active : ""
//           }`}
//           onClick={() => setActiveTab("learning")}
//         >
//           Learning Support
//         </button>
//         <button
//           className={`${styles.tabButton} ${
//             activeTab === "mentorship" ? styles.active : ""
//           }`}
//           onClick={() => setActiveTab("mentorship")}
//         >
//           Mentorship
//         </button>
//         <button
//           className={`${styles.tabButton} ${
//             activeTab === "projects" ? styles.active : ""
//           }`}
//           onClick={() => setActiveTab("projects")}
//         >
//           Live Projects
//         </button>
//         <button
//           className={`${styles.tabButton} ${
//             activeTab === "placement" ? styles.active : ""
//           }`}
//           onClick={() => setActiveTab("placement")}
//         >
//           Placement Support
//         </button>
//       </div>

//       <div className={styles.content}>
//         {content[activeTab].map((item, index) => (
//           <div key={index} className={styles.card}>
//             {/* <div style={{ width: "40px", height: "40px" }}> */}
//             <div className={styles.cardicon}>
//               <img
//                 src={item.icon}
//                 alt="Icon"
//                 style={{ width: "100%", height: "100%" }}
//               />
//             </div>
//             <h3 className={styles.cardTitle}>{item.title}</h3>
//             <p className={styles.cardDescription}>{item.description}</p>
//           </div>
//         ))}
//       </div>
//       </div>

//   );
// };

// export default GuidedLearning;


import { useState } from "react";
import styles from "./index.module.css";
import resume from "../../../assets/resume_icon.svg";
import portfolio from "../../../assets/portfolio_icon.svg";
import analytics from "../../../assets/analytics_icon.svg";
import live from "../../../assets/live_icon.svg";
import mentorship from "../../../assets/mentorship.svg";
import resourse from "../../../assets/resourse_icon.svg";
import alignskill from "../../../assets/alignskill_icon.svg";
import handsonproject from "../../../assets/project_icon.svg";
import network from "../../../assets/network_icon.svg";
import realworldapp from '../../../assets/real_world_app_icon.svg'
import portfoliodevelopment from '../../../assets/portfolio_development_icon.svg'
import career from "../../../assets/advanced_career_icon.svg";

const GuidedLearning = () => {
  const [activeTab, setActiveTab] = useState("placement");

  const content = {
    placement: [
      {
        icon: resume,
        title: "Build a Standout Resume",
        description:
          "Access exclusive job opportunities in the sports media industry, including roles in reporting, content creation, and broadcasting.",
      },
      {
        icon: portfolio,
        title: "Create a Winning Portfolio",
        description:
          "Receive personalized support for interviews, including resume reviews, mock interviews, and strategic advice to ensure confidence and readiness for success.",
      },
      {
        icon: analytics,
        title: "Explore Career Paths in Sports journalism",
        description:
          "Continue to receive support even after course completion with networking opportunities, career counseling, and updates on emerging roles in sports journalism.",
      },
    ],
    learning: [
      {
        icon: live,
        title: "Interactive Live Sessions",
        description:
          "Attend regular expert-led classes and Q&A sessions to clarify concepts and gain deeper insights into sports journalism.",
      },
      {
        icon: mentorship,
        title: "Personal Mentorship",
        description:
          "Benefit from one-on-one mentorship to enhance storytelling, reporting techniques, and industry knowledge.",
      },
      {
        icon: resourse,
        title: "Exclusive Resource Access",
        description:
          "Access a wealth of case studies, reporting templates, and other resources for practical, hands-on learning.",
      },
    ],
    mentorship: [
      {
        icon: alignskill,
        title: "Explore Career Pathways",
        description:
          "Gain clarity on various career trajectories in sports journalism, with personalized advice to align your skills and interests with industry needs.",
      },
      {
        icon: handsonproject,
        title: "Hands-on Guidance",
        description:
          "Collaborate with mentors to refine writing, reporting, and storytelling skills while receiving constructive feedback.",
      },
      {
        icon: network ,
        title: "Networking Opportunities",
        description:
          "Connect with journalists, alumni, and industry experts through guest lectures and events to expand your professional network.",
      },
    ],

     projects: [
          {
            icon: realworldapp,
            title: "Real-World Applications",
            description:
              "Work on live journalism projects, including sports features, interviews, and match reports, in collaboration with Fistosports.",
          },
          {
            icon: career,
            title: "Advance Your Career",
            description:
              "Successfully completing the projects can lead to future paid assignments, pre-placement interviews, and career opportunities in sports journalism.",
          },
          {
            icon: portfoliodevelopment,
            title: "Portfolio Development",
            description:
              "Build a professional portfolio with completed articles, interviews, and reports to strengthen job applications.",
          },
        ],
        
  };

  return (
  
    <div className={styles.container}>
     
      <h3 className={styles.subtitle}>Your Journey to a Winning Career </h3>
      <h2 className={styles.title}> Guided Learning and Career Support</h2>
      <div className={styles.buttonContainer}>
        <div className={styles.buttonGroup}>
          <button
            className={`${styles.tabButton} ${
              activeTab === "learning" ? styles.active : ""
            }`}
            onClick={() => setActiveTab("learning")}
          >
            Learning Support
          </button>
          <button
            className={`${styles.tabButton} ${
              activeTab === "mentorship" ? styles.active : ""
            }`}
            onClick={() => setActiveTab("mentorship")}
          >
            Mentorship
          </button>
          <button
            className={`${styles.tabButton} ${
              activeTab === "projects" ? styles.active : ""
            }`}
            onClick={() => setActiveTab("projects")}
          >
            Live Projects
          </button>
          <button
            className={`${styles.tabButton} ${
              activeTab === "placement" ? styles.active : ""
            }`}
            onClick={() => setActiveTab("placement")}
          >
            Placement Support
          </button>
        </div>
      </div>

      <div className={styles.content}>
        {content[activeTab].map((item, index) => (
          <div key={index} className={styles.card}>
            {/* {/ <div style={{ width: "40px", height: "40px" }}> /} */}
            <div className={styles.cardicon}>
              <img
                src={item.icon}
                alt="Icon"
                style={{ width: "100%", height: "100%", }}
                className="iconColor"
              />
            </div>
            <h3 className={styles.cardTitle}>{item.title}</h3>
            <p className={styles.cardDescription}>{item.description}</p>
          </div>
        ))}
      </div>
      </div>

  );
};

export default GuidedLearning;