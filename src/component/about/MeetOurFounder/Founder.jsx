import Founder1 from '../../../assets/Founder.png';
import styles from "./index.module.css";


const Founder = () => {
    return (
        <div className={styles.About_hero_Wrapper}>
            <div className={styles.AboutHero_content}>
                <p className={styles.meet_text}>Meet Our Founder</p>
                <h2 className={styles.AboutHero_heading}>Srishty Jain</h2>
                <p className={styles.AboutHero_desc}>Founder and CEO at CoLLearn | Google Accelerator 2022 | BW 40Under40 Education I Sonder Connect Fellow I IIMB NSRCEL Incubated I CIE IIIT Hyderabad | TIE | G20 DIA | Edupreneur | UCLA Anderson School of Management</p>
            </div>
            <div className={styles.img_wrapper}>
                <img src={Founder1} className={styles.img} alt="" />
            </div>
        </div>
    )
}

export default Founder;