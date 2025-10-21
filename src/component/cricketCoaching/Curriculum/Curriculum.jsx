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
          <button className={styles.downloadbutton}>
            <a
              href="https://drive.google.com/drive/folders/1hjx_CWG4KfwWuG8valudoWcPYh0T2gBw?usp=sharing"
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
        <div className={styles.session1}>
          <h3 className={styles.sessionTitle}>Module 1</h3>
          <ul className={styles.lists}>
            <li className={styles.list}>Batting & Bowling Basics</li>
            <li className={styles.list}>
              Master batting techniques like grip, stance, and shot selection.
            </li>
            <li className={styles.list}>
              Learn bowling skills: pace, spin, and accuracy drills.
            </li>
            {/* <li className={styles.list}>Data Visualization</li> */}
          </ul>
          <h3 className={styles.sessionTitle}>Module 2</h3>

          <ul className={`${styles.lists} ${styles.colrepo}`}>
            <li className={styles.list}>Fielding & Wicket-Keeping</li>
          </ul>
          <ul className={styles.lists}>
            <li className={`${styles.list} ${styles.newcolrepo}`}>
              Team Reports
            </li>

            <li className={styles.list}>
              Improve catching, throwing, and agility.
            </li>
            <li className={styles.list}>
              Develop reflexes and footwork for wicket-keeping.
            </li>
          </ul>
          <h3 className={styles.sessionTitle}>Module 3</h3>
          <ul className={styles.lists}>
            <li className={styles.list}>Team Building & Injury Safety</li>
            <li className={styles.list}>
              Plan effective team discussions and build strong dynamics.
            </li>
            <li className={styles.list}>
              Learn injury prevention and recovery strategies.
            </li>
          </ul>
        </div>

        <div className={styles.session4}>
          {" "}
          <h3 className={styles.sessionTitle}>Module 4</h3>
          <ul className={styles.lists}>
            <li className={styles.list}>Analytics & Career Prep</li>
            <li className={styles.list}>
              Use cricket analytics to monitor performance.
            </li>
            <li className={styles.list}>
              Build resumes, optimize LinkedIn, and prep for interviews.
            </li>
          </ul>
          <h3 className={styles.sessionTitle}>Module 5</h3>
          <ul className={styles.lists}>
            <li className={styles.list}>Assessment & Graduation</li>
            <li className={styles.list}>
              Kickstart mentorship with guidance from experts.
            </li>
            {/* <li className={styles.list}>Build resumes, optimize LinkedIn, and prep for interviews.</li> */}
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
