// import styles from './index.module.css';
// import spotstiger from '../../../assets/sportstiger.svg';
// import sportsvillage from '../../../assets/sportsvillage.svg';
// import sportalytics from '../../../assets/sportalytics.svg';
// import sportslens from '../../../assets/sportslens.svg';
// import telunganatoday from '../../../assets/TelanganaTodayNews.svg';

// const Partners = () => {
//   const partners = [
//     { id: 1, name: 'Sports Tiger', logo: spotstiger },
//     { id: 2, name: 'Sportz Village', logo: sportsvillage },
//     { id: 3, name: 'Sportalytics', logo: sportalytics },
//     { id: 4, name: 'Sports Lens', logo: sportslens },
//     { id: 5, name: 'Telangana Today', logo: telunganatoday },
//   ];

//   return (
//     <>
//     <div className={styles.Partners}>
//          <h5>CoLearn &apos;s Placement Partners</h5>
//          <div className={styles.PartnersLogo}>
//             {partners.map((partner,index)=>(  <img key={index} src={partner.logo} alt={partner.name} className={styles.logo} />))}
//          </div>
//     </div>

//     </>
//   );
// };

// export default Partners;

import styles from "./index.module.css";
import spotstiger from "../../../assets/sportstiger.svg";
import sportsvillage from "../../../assets/sportsvillage.svg";
import sportalytics from "../../../assets/sportalytics.svg";
import sportslens from "../../../assets/sportslens.svg";
import telunganatoday from "../../../assets/TelanganaTodayNews.svg";
import {
  FC_GOA,
  Rajasthan,
  I_League,
  Star_sports,
  Dream11,
  Deccan_herald,
} from "../../../images/images";
import {
  daone_logo,
  GMR_1,
  JSW_Sports_1,
  KIOC,
  reliance_foundation_logo_1,
  image_290,
} from "../../../images/CoachBrandLogo";

import Kadamba_tech from '../../../assets/Kadamba_tech.png';
import Star_sports_1 from '../../../assets/Star_sports.png';
import sportskeed from '../../../assets/sportskeed.png';
import CrickTrackerdadw from '../../../assets/CrickTrackerdadw.png'
import CLF from '../../../assets/CLF.png'
import sfa_again from '../../../assets/sfa_again.png'
import dream_11 from '../../../assets/dream_11.png'
import bharat_army from '../../../assets/bharat_army.png'
import cricbuzz_a from '../../../assets/cricbuzz_a.png'
import TGC from '../../../assets/TGC.png'
import Sportsinteractive from '../../../assets/Sportsinteractive.png'
import disney_star from '../../../assets/disney_star.png'
import Bangalore_Bashers from '../../../assets/Bangalore_Bashers.png'
import White_town from '../../../assets/White_town.png'
import Meraki_Sport from '../../../assets/Meraki_Sport.png'
import ting_logo from '../../../assets/ting_logo.png'
import Bharat_Army_again from '../../../assets/Bharat_Army_again.png'
import hotstar from '../../../assets/hotstar.png'
import Moto_Gp_logo from '../../../assets/Moto_Gp_logo.png'

const Partners = () => {
  const partners = [
    Kadamba_tech,
    Star_sports_1,
    sportskeed,
    CrickTrackerdadw,
    CLF,
    sfa_again,
    dream_11,
    bharat_army,
    cricbuzz_a,
    TGC,
    Sportsinteractive,
    disney_star,
    Bangalore_Bashers,
    White_town,
    Meraki_Sport,
    ting_logo,
    Bharat_Army_again,
    hotstar,
    Moto_Gp_logo
  ];

  const AlumniWorkAreasLogo = [
    Kadamba_tech,
    Star_sports_1,
    sportskeed,
    CrickTrackerdadw,
    CLF,
    sfa_again,
    dream_11,
    bharat_army,
    cricbuzz_a,
    TGC,
    Sportsinteractive,
    disney_star,
    Bangalore_Bashers,
    White_town,
    Meraki_Sport,
    ting_logo,
    Bharat_Army_again,
    hotstar,
    Moto_Gp_logo
  ];
  return (
    <>
      <div className={styles.Partners}>
        <h5>CoLLearn's Placement Partners</h5>
        <div className={"scrollWrapper"}>
          <div className={`scrollingContent ${styles.scrollingContent}`}>
            {partners.map((partner, index) => (
              <img key={index} src={partner} alt={partner} className={"logo"} />
            ))}
          </div>
        </div>
      </div>

      <div className={styles.AlumniWorkAreas}>
        <h5>
          CoLLearn Alumni Work with<br></br>
          the best in the Industry.{" "}
        </h5>
        <div className={"scrollWrapper"}>
        <div className={`scrollingContent ${styles.scrollingContent}`}>
            {partners.map((partner, index) => (
              <img key={index} src={partner} alt={partner} className={"logo"} />
            ))}
          </div>
        </div>
      </div>
    </>
  );
};

export default Partners;

// import style from './index.module.css';
// import {FC_GOA,Rajasthan,I_League,Star_sports,Dream11,Deccan_herald} from '../../../images/images';
// const AlumniWorkAreas=()=>{
//     const AlumniWorkAreasLogo=[FC_GOA,Rajasthan,I_League,Star_sports,Dream11,Deccan_herald,]
//     return(
//         <div className={style.AlumniWorkAreas}>
//          <h5>CoLLearn Alumni Work with<br></br>
//          the best in the Industry. </h5>
//          <div className={style.AlumniWorkAreas_logos}>
//          {AlumniWorkAreasLogo.map((data,index)=>(<img key={index} src={data} alt='logo' loading='lazy'/>))}
//          </div>
//         </div>
//     )
// }
// export default AlumniWorkAreas;
