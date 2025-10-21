import styles from "./index.module.css";
import icons from "../../../icons/icons";
import { useState } from "react";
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
//             <li className={styles.list}>Scale of Sport Event Industry</li>
//             <li className={styles.list}>Organising Sporting Event</li>
//             <li className={styles.list}>Go-To-Market Framework</li>
//             <li className={styles.list}>Project Charter & Project Triple Constraint</li>
//           </ul>
//           <h3 className={styles.sessionTitle}>Session 2</h3>

//           <ul className={`${styles.lists} ${styles.colrepo}`}>
//             <li className={styles.list}>Administration</li>
//           </ul>
//           <ul className={styles.lists}>
//             <li className={`${styles.list} ${styles.newcolrepo}`}>
//             Sports Reporting styles: game coverage, feature stories, opinion pieces
//             </li>

//             <li className={styles.list}>
//             Design
//             </li>
//             <li className={styles.list}>Marketing</li>
//             <li className={styles.list}>Operations</li>
//             <li className={styles.list}>Sponsorship</li>
//           </ul>
//           <h3 className={styles.sessionTitle}>Session 3</h3>
//           <ul className={styles.lists}>
//             <li className={styles.list}>
//             Understanding the process
//             </li>
//             <li className={styles.list}>
//             Systematic Approach
//             </li>
//             <li className={styles.list}>
//             Outlining Steps & SWOT Analysis
//             </li>
//             <li className={styles.list}>
//             Developing the Plan
//             </li>
//           </ul>
//         </div>

//         <div className={styles.session4}>
//           {" "}
//           <h3 className={styles.sessionTitle}>Session 4</h3>
//           <ul className={styles.lists}>
//             <li className={styles.list}>EMBOK Model for Event Management</li>
//             <li className={styles.list}>Initiation Phase</li>
//             <li className={styles.list}>Planning Phase</li>
//             <li className={styles.list}>Implementation Phase</li>
//             <li className={styles.list}>The Closure</li>
//           </ul>
//         </div>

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
            {" "}
            <a
              href="https://drive.google.com/drive/folders/1C99GqcCCd_B1eY5FrZsGNqMvfw1vepSD?usp=sharing"
              target="_blank"
              className={"downloadBrochure"}
              onClick={() => {
    window.dataLayer = window.dataLayer || [];
    window.dataLayer.push({
      event: "Download brochure",
      lead_source: "Jio star",
    });
  }}
            >
              Download Brochure
            </a>
          </button>
        </div>
      </div>
      <div className={showmore ? styles.fullboxcontainer : styles.boxcontainer}>
        {/* First Column */}
        <div className={styles["session-column"]}>
          <h3 className={styles.sessionTitle}>Session 1</h3>
          <ul className={styles.lists}>
            <li className={styles.list}>Scale of Sport Event Industry</li>
            <li className={styles.list}>Organising Sporting Event</li>
            <li className={styles.list}>Go-To-Market Framework</li>
            <li className={styles.list}>
              Project Charter & Project Triple Constraint
            </li>
          </ul>
        </div>

        {/* Second Column */}
        <div className={styles["session-column"]}>
          <h3 className={styles.sessionTitle}>Session 2</h3>
          <ul className={styles.lists}>
            <li className={styles.list}>Administration</li>
            <li className={styles.list}>Design</li>
            <li className={styles.list}>Marketing</li>
            <li className={styles.list}>Operations</li>
            <li className={styles.list}>Sponsorship</li>
          </ul>

          <h3 className={styles.sessionTitle}>Session 3</h3>
          <ul className={styles.lists}>
            <li className={styles.list}>Understanding the process</li>
            <li className={styles.list}>Systematic Approach</li>
            <li className={styles.list}>Outlining Steps & SWOT Analysis</li>
            <li className={styles.list}>Developing the Plan</li>
          </ul>
        </div>

        {/* Third Column */}
        <div className={styles["session-column"]}>
          <h3 className={styles.sessionTitle}>Session 4</h3>
          <ul className={styles.lists}>
            <li className={styles.list}>EMBOK Model for Event Management</li>
            <li className={styles.list}>Initiation Phase</li>
            <li className={styles.list}>Planning Phase</li>
            <li className={styles.list}>Implementation Phase</li>
            <li className={styles.list}>The Closure</li>
          </ul>
        </div>
        {showmore ? (
          <button
            className={styles.readmore}
            onClick={() => setshowmore(!showmore)}
          >
            Read Less <span>{icons.ArrowUpIcon}</span>
          </button>
        ) : (
          <button
            className={styles.readmore}
            onClick={() => setshowmore(!showmore)}
          >
            Read More <span>{icons.ArrowDownIcon}</span>
          </button>
        )}
      </div>
    </div>
  );
};

export default Curriculum;
