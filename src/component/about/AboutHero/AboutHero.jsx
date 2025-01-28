import Hero1 from '../../../assets/Hero1.png';
import styles from "./index.module.css";
import about_1_NEXT from '../../../assets/about_1_NEXT.png'


const AboutHero = () => {
    return (
        <div className={styles.About_hero_Wrapper}>
            <div className={styles.AboutHero_content}>
                <h2 className={styles.AboutHero_heading}>Transform Your Passion for Sports into a Winning Career</h2>
                <p className={styles.AboutHero_desc}>CoLLearn is a sports Ed-tech platform where we help people make a transition into a sports career. We offer live, interactive courses led by industry experts, emphasizing practical, application-based learning for better understanding and conceptual clarity. Our mission is to become the largest platform enabling learners to achieve their dreams in the sports industry.</p>
            </div>
            <div className={styles.img_wrapper}>
                <img src={about_1_NEXT} className={styles.img} alt="" />
            </div>
        </div>
    )
}

export default AboutHero;