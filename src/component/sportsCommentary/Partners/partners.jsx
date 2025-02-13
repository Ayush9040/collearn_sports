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
import star from "../../../assets/star.jpg";
import ETV from "../../../assets/ETV.png";
import cricbuzz from "../../../assets/cricbuzz.png";
import Crictracker from "../../../assets/Crictracker.jpg";
import Pro from "../../../assets/Pro.png";
import {
  CricanandhaShow,
  DreamSportsFoundation,
  ETVbharat,
  fmsci,
  FAOOdisha,
  GoaProLeague,
  HeroNationalFootballChampionship,
  ILeague3,
  IDCA,
  ILeague,
  ILeague3SVG,
  IndianWomensLeague,
  KKR,
  AsianSquashFederation,
  MMAFI,
  NationalFootballChampionship,
  NationalGames2025,
  Netball,
  NTPC,
  ProKabaddi,
  RugbyIndia,
  SanthoshTrophy,
  SikkimWPL,
  SportVot,
  StarSports,
  Super,
  TAL,
  AIFF,
  AIFFLogo,
  AsianNetball,
  BlacksheepSports,
  CalcuttaFootballLeague,
  DreamSportsFoundation1,
  GoaProLeague1,
  Image295,
  Image296,
  Image297,
} from "../../../images/CommentryBrandLogo";

const Partners = () => {
  const partners = [
    // { id: 1, name: 'Sports Tiger', logo: star },
    // { id: 2, name: 'Sportz Village', logo: ETV  },
    // { id: 3, name: 'Sportalytics', logo: cricbuzz },
    // { id: 4, name: 'Sports Lens', logo: Crictracker },
    // { id: 5, name: 'Telangana Today', logo: Pro },
    CricanandhaShow,
    DreamSportsFoundation,
    ETVbharat,
    fmsci,
    FAOOdisha,
    GoaProLeague,
    HeroNationalFootballChampionship,
    ILeague3,
    IDCA,
    ILeague,
    ILeague3SVG,
    IndianWomensLeague,
    KKR,
    AsianSquashFederation,
    MMAFI,
    NationalFootballChampionship,
    NationalGames2025,
    Netball,
    NTPC,
    ProKabaddi,
    RugbyIndia,
    SanthoshTrophy,
    SikkimWPL,
    SportVot,
    StarSports,
    Super,
    TAL,
    AIFF,
    AIFFLogo,
    AsianNetball,
    BlacksheepSports,
    CalcuttaFootballLeague,
    DreamSportsFoundation1,
    GoaProLeague1,
    Image295,
    Image296,
    Image297,
  ];

  const AlumniWorkAreasLogo = [
    FC_GOA,
    Rajasthan,
    I_League,
    Star_sports,
    Dream11,
    Deccan_herald,
  ];
  return (
    <>
      <div className={styles.Partners}>
        <h5>CoLLearn Placement Partners</h5>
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
