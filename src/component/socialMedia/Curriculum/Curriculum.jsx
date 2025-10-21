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
//             <li className={styles.list}>Importance of social media for sports teams</li>
//             {/* <li className={styles.list}>Overview of social media trends in the sports industry</li> */}
//             <li className={styles.list}>Examples of successful sports teams on social media</li>
//             {/* <li className={styles.list}>Data Visualization</li> */}
//           </ul>
//           <h3 className={styles.sessionTitle}>Session 2</h3>

//           <ul className={`${styles.lists} ${styles.colrepo}`}>
//             <li className={styles.list}>Understanding your team's brand voice and tone</li>
//           </ul>
//           <ul className={styles.lists}>
//             <li className={`${styles.list} ${styles.newcolrepo}`}>
//             Setting goals and objectives for your social media presence
//             </li>

//             <li className={styles.list}>
//             Identifying your target audience and their interests
//             </li>
//             <li className={styles.list}>Developing a content strategy that aligns with your team's mission and values</li>
//             {/* <li className={styles.list}>Case study</li>
//             <li className={styles.list}>Practical assignment in class</li> */}
//           </ul>
//           <h3 className={styles.sessionTitle}>Session 3</h3>
//           <ul className={styles.lists}>
//             <li className={styles.list}>
//             Tools used in the sports industry to create and manage content calendar
//             </li>
//             <li className={styles.list}>
//             Case study of pre-season planning with an IPL team
//             </li>
//             {/* <li className={styles.list}>
//             Class assignment (pre-season planning and content strategy)
//             </li> */}
//             {/* <li className={styles.list}>
//             In-class assignment
//             </li> */}
//           </ul>
//         </div>

//         <div className={styles.session4}>
//           {" "}
//           <h3 className={styles.sessionTitle}>Session 4</h3>
//           <ul className={styles.lists}>
//             <li className={styles.list}>Identifying the most effective platforms for sports teams based on audience demographics and platform features</li>
//             <li className={styles.list}>Developing a multi-platform approach to social media marketing</li>
//             <li className={styles.list}>Understanding platform-specific content strategies and best practices</li>
//             <li className={styles.list}>Bonus: Introduction to Discord marketing and setting up a discord server.</li>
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

const Curriculum = () => {
  const [showmore, setshowmore] = useState(false);

  return (
    <div className={styles.container1}>
      <div className={styles.header_container}>
        <div>
          <h3 className={styles.subtitle}>Explore the Curriculum</h3>
          <h2 className={styles.title}>Comprehensive, Hands-on Learning </h2>
        </div>
        <div>
          <button className={styles.downloadbutton}>
            <a href="https://drive.google.com/drive/folders/15kneBwrClMtjrdKHfrw5AQsjIZjgwPTd" target="_blank" className={"downloadBrochure"} onClick={() => {
    window.dataLayer = window.dataLayer || [];
    window.dataLayer.push({
      event: "Download brochure",
      lead_source: "Jio star",
    });
  }}>Download Brochure</a></button>
        </div>
      </div>
      <div className={showmore ? styles.fullboxcontainer : styles.boxcontainer}>
        {/* First Column */}
        <div className={styles["session-column"]}>
          <h3 className={styles.sessionTitle}>Module 1</h3>
          <ul className={styles.lists}>
            <li className={styles.list}>Importance of social media for sports teams</li>
            <li className={styles.list}>Examples of successful sports teams on social media</li>
          </ul>
        </div>

        {/* Second Column */}
        <div className={styles["session-column"]}>
          <h3 className={styles.sessionTitle}>Module 2</h3>
          <ul className={styles.lists}>
            <li className={styles.list}>Understanding your team's brand voice and tone</li>
            <li className={styles.list}>Setting goals and objectives for your social media presence</li>
            <li className={styles.list}>Identifying your target audience and their interests</li>
            <li className={styles.list}>Developing a content strategy that aligns with your team's mission and values</li>
          </ul>
          
          <h3 className={styles.sessionTitle}>Module 3</h3>
          <ul className={styles.lists}>
            <li className={styles.list}>Tools used in the sports industry to create and manage content calendar</li>
            <li className={styles.list}>Case study of pre-season planning with an IPL team</li>
          </ul>
        </div>

        {/* Third Column */}
        <div className={styles["session-column"]}>
          <h3 className={styles.sessionTitle}>Module 4</h3>
          <ul className={styles.lists}>
            <li className={styles.list}>Identifying the most effective platforms for sports teams based on audience demographics and platform features</li>
            <li className={styles.list}>Developing a multi-platform approach to social media marketing</li>
            <li className={styles.list}>Understanding platform-specific content strategies and best practices</li>
            <li className={styles.list}>Bonus: Introduction to Discord marketing and setting up a discord server.</li>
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