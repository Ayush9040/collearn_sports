// import styles from "./index.module.css";
// import icons from "../../../icons/icons";
// import { useState } from "react";
// const Curriculum = () => {
//   const [showmore, setshowmore] = useState(false);
//   return (
//     <div className={styles.container1}>
//       <div className={styles.header_container}>
//         <div>
//           <h3 className={styles.subtitle}>Explore the Curriculum</h3>
//           <h2 className={styles.title}>Comprehensive, Hands-on Learning </h2>
//         </div>
//         <div>
//           <button className={styles.downloadbutton}>Download Brochure</button>
//         </div>
//       </div>
//       <div className={showmore ? styles.fullboxcontainer : styles.boxcontainer}>
//         <div className={styles.session1}>
//           <h3 className={styles.sessionTitle}>Session 1</h3>
//           <ul className={styles.lists}>
//             <li className={styles.list}>Overview of Sports Management and Career Opportunities </li>
//             <li className={styles.list}>Understanding the Sports Ecosystem</li>
//             <li className={styles.list}>Role of a Sports Manager and Key Responsibilities </li>
//             {/* <li className={styles.list}>Ethics and Governance in Sports Management </li> */}
//           </ul>
//           <h3 className={styles.sessionTitle}>Session 2</h3>

//           <ul className={`${styles.lists} ${styles.colrepo}`}>
//             <li className={styles.list}>Brand Building in Sports: Case Studies</li>
//           </ul>
//           <ul className={styles.lists}>
//             <li className={`${styles.list} ${styles.newcolrepo}`}>
//               Team Reports
//             </li>

//             <li className={styles.list}>
//             Sponsorship Acquisition 
//             </li>
//             <li className={styles.list}>Social Media and Digital Marketing</li>
//             <li className={styles.list}>Fan Engagement and Experience Management</li>
//           </ul>
//           <h3 className={styles.sessionTitle}>Session 3</h3>
//           <ul className={styles.lists}>
//             <li className={styles.list}>
//             Planning and Logistics of Sporting Events
//             </li>
//             <li className={styles.list}>
//             Venue and Facility Management
//             </li>
//             <li className={styles.list}>
//             Marketing and Promoting Sporting Events 
//             </li>
//             <li className={styles.list}>
//             Post-Event Evaluation and Reporting
//             </li>
//           </ul>
//         </div>

//         <div className={styles.session4}>
//           {" "}
//           <h3 className={styles.sessionTitle}>Session 4</h3>
//           <ul className={styles.lists}>
//             <li className={styles.list}>Financial Planning and Budgeting</li>
//             <li className={styles.list}>Economic Impact of Major Sports Events</li>
//             <li className={styles.list}>Understanding Player Contracts, Transfers</li>
//             <li className={styles.list}>Risk Management and Legal Considerations</li>
//           </ul>
//         </div>
//         {showmore ? (
//           <button
//             className={styles.readmore}
//             onClick={() => setshowmore(!showmore)}
//           >
//             Read Less <span>{icons.ArrowUpIcon}</span>
//           </button>
//         ) : (
//           <button
//             className={styles.readmore}
//             onClick={() => setshowmore(!showmore)}
//           >
//             Read More <span>{icons.ArrowDownIcon}</span>
//           </button>
//         )}
//       </div>
//     </div>
//   );
// };

// export default Curriculum;



import styles from "./index.module.css";
import icons from "../../../icons/icons";
import { useState } from "react";

const Curriculum = () => {
  const [showmore, setshowmore] = useState(false);
  
  return (
    <div className={styles.container1}>
      <div className={styles.header_container}>
        <div>
          <h3 className={styles.subtitle}>Explore the Curriculum</h3>
          <h2 className={styles.title}>Comprehensive, Hands-on Learning</h2>
        </div>
        <div>
          <button className={styles.downloadbutton}>
            <a 
            href="https://drive.google.com/drive/folders/1qwwj0bGYad0_9LMsc1_TUTWQA_tkV02x?usp=sharing"
            target="_blank"
            className={"downloadBrochure"}
            onClick={() => {
    window.dataLayer = window.dataLayer || [];
    window.dataLayer.push({
      event: "Download brochure",
      lead_source: "Jio star",
    });
  }}
            >Download Brochure</a></button>
        </div>
      </div>
  
      <div className={showmore ? styles.fullboxcontainer : styles.boxcontainer}>
        {/* First Column */}
        <div className={styles["session-column"]}>
          <h3 className={styles.sessionTitle}>Module 1</h3>
          <ul className={styles.lists}>
            <li className={styles.list}>Evolution of Sports Management: Global and Indian Context</li>
            <li className={styles.list}>Structure of the Sports Ecosystem (Leagues, Federations, Clubs, Govt)</li>
            <li className={styles.list}>Key Stakeholders: Athletes, Brands, Fans, Media, IP Owners</li>
            <li className={styles.list}>Types of Careers in Sports Business</li>
            <li className={styles.list}>Soft Skills for the Industry: Communication, Leadership, Time Management</li>
            <li className={styles.list}>Case Studies: IPL, PKL, ISL, Olympics</li>
          </ul>
        </div>
  
        {/* Second Column */}
        <div className={styles["session-column"]}>
          <h3 className={styles.sessionTitle}>Module 2</h3>
          <ul className={styles.lists}>
            <li className={styles.list}>Introduction to Arena & Facility Management</li>
            <li className={styles.list}>Scheduling & Booking Systems</li>
            <li className={styles.list}>Safety, Compliance & Regulatory Norms</li>
            <li className={styles.list}>Vendor & Staff Coordination</li>
            <li className={styles.list}>Inventory & Equipment Handling</li>
             <li className={styles.list}>Match Day Operations & SOPs</li>
            <li className={styles.list}>Revenue Generation: Ticketing, Hospitality, F&B</li>
            <li className={styles.list}>Fieldwork Project: Simulated Arena Audit / Planning</li>
          </ul>

          <h3 className={styles.sessionTitle}>Module 4</h3>
          <ul className={styles.lists}>
            <li className={styles.list}>Basics of Sports Infra Planning: Turf, Lighting, Seating, Safety</li>
            <li className={styles.list}>Maintenance Scheduling and Contracts</li>
            <li className={styles.list}>Sustainability and Green Stadium Initiatives</li>
            <li className={styles.list}>Vendor and Contractor Management</li>
            <li className={styles.list}>Capex & Opex Planning in Sports Infra</li>
            <li className={styles.list}>Field Visit / Virtual Tour: Arena or Turf Facility Analysis</li>
          </ul>
  
          
        </div>
  
        {/* Third Column */}
        <div className={styles["session-column"]}>
          <h3 className={styles.sessionTitle}>Module 3</h3>
          <ul className={styles.lists}>
            <li className={styles.list}>Types of Sports Events (Mass, League, Invitational)</li>
            <li className={styles.list}>Planning & Budgeting Sports Events</li>
            <li className={styles.list}>Logistics, Accreditation, Volunteer Management</li>
            <li className={styles.list}>Technology in Sports Events (Event Tech, Live Streaming)</li>
             <li className={styles.list}>Fan Experience Design</li>
            <li className={styles.list}>Sponsorship Delivery & Rights Activation</li>
            <li className={styles.list}>Live Case Review: Organizing a Local/College Tournament</li>
          </ul>
        </div>
    
  
      <button className={styles.readmore} onClick={() => setshowmore(!showmore)}>
        {showmore ? (
          <>
            Read Less <span>{icons.ArrowUpIcon}</span>
          </>
        ) : (
          <>
            Read More <span>{icons.ArrowDownIcon}</span>
          </>
        )}
      </button>
    </div>
    </div>
  );
  
};

export default Curriculum;
        



