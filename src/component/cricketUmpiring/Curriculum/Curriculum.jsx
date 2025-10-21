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
          <button className={styles.downloadbutton}> <a
                href="https://drive.google.com/drive/folders/1C5c1v0To8Z2J2RbmJKLHyB43ElqwC-LV?usp=sharing"
                target="_blank"
                className={'downloadBrochure'}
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
        <div className={styles.session1}>
          <h3 className={styles.sessionTitle}>Module 1</h3>
          <ul className={styles.lists}>
            <li className={styles.list}>Laws regarding: Bat and Ball</li>
            <li className={styles.list}>Pitch and Stumps</li>
            <li className={styles.list}>Maintenance of playing area</li>
            {/* <li className={styles.list}>Data Visualization</li> */}
          </ul>
          <h3 className={styles.sessionTitle}>Module 2</h3>

          <ul className={`${styles.lists} ${styles.colrepo}`}>
            <li className={styles.list}>Extra deliveries: Wide-ball</li>
          </ul>
          <ul className={styles.lists}>
            <li className={`${styles.list} ${styles.newcolrepo}`}>
              Team Reports
            </li>

            <li className={styles.list}>No-ball</li>
            <li className={styles.list}>Byes</li>
            <li className={styles.list}>Leg Byes</li>
          </ul>
          <h3 className={styles.sessionTitle}>Module 3</h3>
          <ul className={styles.lists}>
            <li className={styles.list}>Appeals and Dismissals: Bowled</li>
            <li className={styles.list}>Caught</li>
            <li className={styles.list}>Hit Wicket</li>
            <li className={styles.list}>Hit the ball twice</li>
          </ul>
        </div>

        <div className={styles.session4}>
          {" "}
          <h3 className={styles.sessionTitle}>Module 4</h3>
          <ul className={styles.lists}>
            <li className={styles.list}>Appeals and Dismissals: LBW</li>
            <li className={styles.list}>Run Out</li>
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
