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
        title: "Industry Connections",
        description:
          "Gain access to a network of hiring partners in the sports and media industry.",
      },
      {
        icon: portfolio,
        title: "Exclusive Job Opportunities",
        description:
          "Benefit from placement opportunities tailored to your skillset and interests.",
      },
      {
        icon: analytics,
        title: "Ongoing Support",
        description:
          " Receive post-placement assistance to ensure a smooth transition into your role.",
      },
    ],
    learning: [
      {
        icon: live,
        title: "Expert-Led Classes",
        description:
          " Gain in-depth knowledge from industry experts specializing in sports social media management.",
      },
      {
        icon: resourse,
        title: "Learning Resources",
        description:
          " Access a comprehensive library of case studies, templates, and tools to support your learning journey.",
      },
      {
        icon: mentorship,
        title: "Assignments and Feedback",
        description:
          "Complete hands-on assignments and receive constructive feedback to enhance your skills.",
      },
    ],
    mentorship: [
      {
        icon: alignskill,
        title: "Career Roadmap",
        description:
          "Get tailored advice on building a successful career in sports social media management.",
      },
      {
        icon: handsonproject,
        title: "Problem-Solving",
        description:
          "Work closely with mentors to tackle challenges in your projects and campaigns.",
      },
      {
        icon: network ,
        title: "Networking Opportunities",
        description:
          " Leverage mentors' connections to expand your professional network.",
      },
    ],

     projects: [
          {
            icon: realworldapp,
            title: "Real-World Scenarios",
            description:
              "Work on live social media campaigns for sports organizations and brands.",
          },
          {
            icon: career,
            title: "Performance Analytics",
            description:
              " Learn to track and optimize campaign performance using advanced analytics tools.",
          },
          {
            icon: portfoliodevelopment,
            title: "Portfolio Building",
            description:
              " Showcase your work in a professional portfolio to attract future opportunities.",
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
                style={{ width: "100%", height: "100%" }}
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