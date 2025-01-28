

import styles from "./index.module.css";
import CollearnLogo from '../../../assets/CollearnLogo.png';
import bigcircle from '../../../assets/help_Ellipse_bigcircle.svg'
import smallcircle from '../../../assets/help_small_Ellipse.svg'
const NeedMoreHelp1 = () => {
  return (
    <div className={styles.fullcontainer}>
    <div className={styles.container}>
          <div className={styles.rectangularbox}>
     
        <h2 className={styles.title}>Need More Help?</h2>
        <p className={styles.description}>
          Dive deeper into our Sports Analytics course by downloading the brochure or
          talking to our counsellor.
        </p>

        <div className={styles.buttons}>
          <button className={styles.primaryButton}>Talk to a Counsellor</button>
          <button className={styles.secondaryButton}>Download Brochure</button>
        </div>

        <div className={styles.logo}>
        <img src={CollearnLogo} alt="COLLEARN Sports Logo" />
        

             </div>
             <img src={ bigcircle} className={styles.bigcircle} alt=" bigcircle" />
             <img src={ smallcircle} className={styles.smallcircle} alt=" smallcircle" />
       
      </div>

      
      </div>
    </div>
  );
};

export default NeedMoreHelp1;



