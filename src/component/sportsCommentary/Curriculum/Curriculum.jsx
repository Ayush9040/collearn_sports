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
                href="https://drive.google.com/drive/folders/1f1b8ubPKIbB1efxU1UvtaAYzs8bM-Llt?usp=sharing"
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
            <li className={styles.list}>Introduction to LIVE Sports Commentary and Presenting</li>
            <li className={styles.list}>Identifying and developing the skillsets for a successful Sports Broadcaster</li>
            {/* <li className={styles.list}>Examples of good Sports Journalists</li> */}
            {/* <li className={styles.list}>Data Visualization</li> */}
          </ul>
          <h3 className={styles.sessionTitle}>Module 2</h3>

          <ul className={`${styles.lists} ${styles.colrepo}`}>
            <li className={styles.list}>Unraveling the secrets of LIVE 'Play-by-Play Commentary'</li>
          </ul>
          <ul className={styles.lists}>
            <li className={`${styles.list} ${styles.newcolrepo}`}>
            Sports Reporting styles: game coverage, feature stories, opinion pieces
            </li>

            <li className={styles.list}>
            Developing 'Your Unique Style' and 'The Personality in You' for being a successful Sports Commentator | Anchor | Presenter
            </li>
            {/* <li className={styles.list}>How to include data, statistics in write-ups</li>
            <li className={styles.list}>Case study</li>
            <li className={styles.list}>Practical assignment in class</li> */}
          </ul>
          <h3 className={styles.sessionTitle}>Module 3</h3>
          <ul className={styles.lists}>
            <li className={styles.list}>
            Identifying the game situations for Voice Modulation
            </li>
            <li className={styles.list}>
            High and Low Point Voice Modulation
            </li>
            <li className={styles.list}>
            Practice for successful Voice Modulation
            </li>
            {/* <li className={styles.list}>
            In-class assignment
            </li> */}
          </ul>
        </div>

        <div className={styles.session4}>
          {" "}
          <h3 className={styles.sessionTitle}>Module 4</h3>
          <ul className={styles.lists}>
            <li className={styles.list}>Understanding the Sport - Commentator's Perspective</li>
            <li className={styles.list}>Inside Tricks and Rules to be a successful Sports Commentator | Presenter | Anchor</li>
            {/* <li className={styles.list}>Benefits of Mobile Journalism</li>
            <li className={styles.list}>Case study</li> */}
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
