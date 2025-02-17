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

import {
  FC_GOA,
  Rajasthan,
  I_League,
  Star_sports,
  Dream11,
  Deccan_herald,
} from "../../../images/images";
import stupa_1 from "../../../assets/stupa_1.png";
import ELEVEN_SPORTS from "../../../assets/ELEVEN_SPORTS.png";
import sports_paddock_logo from "../../../assets/sports_paddock_logo.jpg";
import Sports_all from "../../../assets/Sports_all.png";
import logo_5 from "../../../assets/logo_5.png";
import {
  sportsvillage,
  sportsinteractive,
  gmr_1,
  rn_sports_marketing_1,
  jsw_sports_1,
  ios_sport,
  itw,
  pmg_logo_color_1,
  procam_logo_off,
  sporty_soln_1,
  baselineventure_1,
  cornerstonesport_1,
  dna_entertainment_networks_pvt_ltd_1,
  image_299,
  image_301,
} from "../../../images/SportsEventManagement";

const Partners = () => {
  const partners = [
    { id: 1, name: "Stupa Sports Analytics", logo: stupa_1 },
    { id: 2, name: "ELEVEN SPORTS", logo: ELEVEN_SPORTS },
    { id: 3, name: "sports  paddock", logo: sports_paddock_logo },
    { id: 4, name: "Sports all", logo: Sports_all },
    { id: 5, name: "Telangana Today", logo: logo_5 },
  ];

  const AlumniWorkAreasLogo = [
    sportsvillage,
    sportsinteractive,
    gmr_1,
    rn_sports_marketing_1,
    jsw_sports_1,
    ios_sport,
    itw,
    pmg_logo_color_1,
    procam_logo_off,
    sporty_soln_1,
    baselineventure_1,
    cornerstonesport_1,
    dna_entertainment_networks_pvt_ltd_1,
    image_299,
    image_301,
  ];
  return (
    <>
      <div className={styles.Partners}>
        <h5>CoLLearn's alumni work at</h5>
        <div className={"scrollWrapper"}>
          <div className={`scrollingContent ${styles.scrollingContent}`}>
            {AlumniWorkAreasLogo.map((partner, index) => (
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
            {AlumniWorkAreasLogo.map((partner, index) => (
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
