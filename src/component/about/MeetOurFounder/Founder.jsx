import Founder1 from '../../../assets/Founder.svg';
import LinkedinPicture from '../../../assets/linkedin_logo.png';
import styles from "./index.module.css";

const Founder = () => {
    return (
        <div className={styles.About_hero_Wrapper}>
            <div className={styles.AboutHero_content}>
                <p className={styles.meet_text}>Meet Our Founder</p>
                <h2 className={styles.AboutHero_heading}>Srishty Jain</h2>
                <p className={styles.AboutHero_desc}>
                    Founder and CEO at CoLLearn | Google Accelerator 2022 | BW 40Under40 Education I 
                    Sonder Connect Fellow I IIMB NSRCEL Incubated I CIE IIIT Hyderabad | TIE | G20 DIA | 
                    Edupreneur | UCLA Anderson School of Management
                </p>
                <a 
                    href="https://www.linkedin.com/in/srishtyjain/" 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className={styles.linkedin_link}
                >
                    <img 
                        src={LinkedinPicture} 
                        alt="LinkedIn" 
                        className={styles.linkedin_logo}
                    />
                    <span className={styles.linkedin_text}>LinkedIn</span>
                </a>
            </div>
            <div className={styles.img_wrapper}>
                <img src={Founder1} className={styles.img} alt="Founder" />
            </div>
        </div>
    );
};

export default Founder;