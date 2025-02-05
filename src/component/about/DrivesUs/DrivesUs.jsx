import styles from "./index.module.css";
// import NeedMoreHelp1 from "../Help/NeedMoreHelp";


const DrivesUs = () => {
    return (
        <div className={styles.Drive_wrapper}>
            <div className={styles.Drive_wrapper_title}>
                            <p className={styles.Drive_wrapper_title_short}>The Values We Uphold</p>
                            <h2 className={styles.Drive_wrapper_title_main}>What Drives Us?</h2>
            </div>

            <div className={styles.Drive_wrapper_Top}>
                <div className={styles.mission}>
                    <h4 className={styles.mission_head}>Our Mission</h4>
                    <p className={styles.mission_desc}>To provide outcome-based end-to-end  learning in sports with the  help of hybrid  tech enabled  courses, world-class  faculties, curated curriculum, internships  and placement support.</p>
                </div>

                <div className={styles.vision}>
                    <h4 className={styles.vision_head}>Our Vision</h4>
                    <p className={styles.vision_desc}>To become the largest platform that enables the learner to pursue offbeat career dreams as a full-time profession.</p>
                </div>

                <div className={styles.core_vision}>
                    <h4 className={styles.core_vision_head}>Our Core Values</h4>
                    <p className={styles.core_vision_desc}>We are driven by excellence, innovation, inclusivity, and empowerment to deliver transformative, lifelong learning experiences.</p>
                </div>
            </div>

            {/* <div className={styles.Drive_wrapper_bottom_sec}>
                <NeedMoreHelp1 />
            </div> */}

        </div>
    )
}

export default DrivesUs