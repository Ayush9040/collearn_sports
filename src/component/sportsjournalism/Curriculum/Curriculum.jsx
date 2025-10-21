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
                href="https://drive.google.com/drive/folders/1hJdfmR5Gov6YQ5oc_oBNLSkmfu_hriOR?usp=sharing"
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
        <div className={styles.session1}>
          <h3 className={styles.sessionTitle}>Module 1</h3>
          <ul className={styles.lists}>
            <li className={styles.list}>Overview of Sports Journalism</li>
            <li className={styles.list}>Why should one be a Sports Journalist</li>
            <li className={styles.list}>Examples of good Sports Journalists</li>
            {/* <li className={styles.list}>Data Visualization</li> */}
          </ul>
          <h3 className={styles.sessionTitle}>Module 2</h3>

          <ul className={`${styles.lists} ${styles.colrepo}`}>
            <li className={styles.list}>Basics of News Writing and Reporting</li>
          </ul>
          <ul className={styles.lists}>
            <li className={`${styles.list} ${styles.newcolrepo}`}>
            Sports Reporting styles: game coverage, feature stories, opinion pieces
            </li>

            <li className={styles.list}>
            Writing engaging headlines
            </li>
            <li className={styles.list}>How to include data, statistics in write-ups</li>
            <li className={styles.list}>Case study</li>
            <li className={styles.list}>Practical assignment in class</li>
          </ul>
          <h3 className={styles.sessionTitle}>Module 3</h3>
          <ul className={styles.lists}>
            <li className={styles.list}>
            Live tweeting from stadiums for teams
            </li>
            <li className={styles.list}>
            Application live tweeting
            </li>
            <li className={styles.list}>
            Live tweeting for blogs
            </li>
            <li className={styles.list}>
            In-class assignment
            </li>
          </ul>
        </div>

        <div className={styles.session4}>
          {" "}
          <h3 className={styles.sessionTitle}>Module 4</h3>
          <ul className={styles.lists}>
            <li className={styles.list}>Basics of Mobile Journalism</li>
            <li className={styles.list}>Sensationalism in Journalism</li>
            <li className={styles.list}>Vox Pop Fundamentals</li>
            <li className={styles.list}>Media Coverage of Sachin’s retirement</li>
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
