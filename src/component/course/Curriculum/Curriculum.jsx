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
          <h2 className={styles.title}>Comprehensive, Hands-on Learning </h2>
        </div>
        <div>
          <button className={styles.downloadbutton}>  <a
                href="https://drive.google.com/drive/folders/1hXYDte2PeWFuvtfhon0gdTOmeoGmD2SJ?usp=sharing"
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
            <li className={styles.list}>Introduction to Sports Analytics</li>
            <li className={styles.list}>Stats v Analytics</li>
            <li className={styles.list}>Data Collection through Videos</li>
            <li className={styles.list}>Data Visualization</li>
          </ul>
          </div>
          {/* Second Column */}
                 <div className={styles["session-column"]}>
                   <h3 className={styles.sessionTitle}>Module 2</h3>
          <ul className={styles.lists}>
            <li className={styles.list}>Team Reports</li>
            <li className={styles.list}>
              Data Analysis - assignments and projects
            </li>
            <li className={styles.list}>Final Report and Presentation</li>
          </ul>
          
          <h3 className={styles.sessionTitle}>Module 3</h3>
                    <ul className={styles.lists}>
            <li className={styles.list}>
              Career job opportunities (job roles and salaries etc); A day as an
              Analyst
            </li>
            <li className={styles.list}>
              HR information related to Sports Analytics Jobs
            </li>
          </ul>
        </div>

      {/* Third Column */}
              <div className={styles["session-column"]}>
                <h3 className={styles.sessionTitle}>Module 4</h3>
                <ul className={styles.lists}>
            <li className={styles.list}>Video Analytics on Ludimos</li>
            <li className={styles.list}>Tableau and Storytelling in Sports</li>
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
        



