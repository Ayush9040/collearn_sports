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
  sporskpi,
  sportsauthorityofgujrat,
  starSports,
  cricTracker,
  sportskeeda,
  espn,
  rrLogo,
  spolto,
  kadambaTech,
  disneyStar,
  dream11,
  sportsLens,
  merakiSport,
  cricketIreland,
  image234,
  image236,
  relianceFoundation,
  image290,
  sportsInteractive,
  sportsStar,
  sportsVillage,
  femaleCricketLogo,
  bangladeshCricketBoard,
  iis,
  cricViz,
  groupM,
  homeGround,
  intelliDetect,
  kohlapurTuskers,
  ludimos,
  motoGp,
  nigeriaCricketAssociation,
  cricketUmpire,
  sportsTiger,
  sportsalytics,
  image291,
  image292,
  image293,
  image294,
} from "../../../images/AnalyticsBrandLogoImage";
const Partners = () => {
  const partners = [
    { id: 1, name: "Sports Tiger", logo: sporskpi },
    { id: 2, name: "Sportz Village", logo: sportsauthorityofgujrat },
    { id: 3, name: "Sportalytics", logo: starSports },
    { id: 4, name: "Sports Lens", logo:     cricTracker },
    { id: 5, name: "Telangana Today", logo: sportskeeda },
    { id: 2, name: "Sportz Village", logo: espn },
    { id: 2, name: "Sportz Village", logo: rrLogo },
    { id: 2, name: "Sportz Village", logo: spolto },
    { id: 2, name: "Sportz Village", logo: kadambaTech },
    { id: 2, name: "Sportz Village", logo: disneyStar },
    { id: 2, name: "Sportz Village", logo: dream11 },
    { id: 2, name: "Sportz Village", logo: sportsLens },
    { id: 2, name: "Sportz Village", logo: merakiSport },
    { id: 2, name: "Sportz Village", logo: cricketIreland },
    {logo:image234},
    {logo:image236},
    {logo:relianceFoundation},
    {logo:image290},
    {logo:sportsInteractive},
    {logo:sportsStar},
    {logo:sportsVillage},
    {logo:femaleCricketLogo},
    {logo:bangladeshCricketBoard},
   {logo: iis},
    {logo:cricViz},
   {logo: groupM},
    {logo:homeGround},
    {logo:intelliDetect},
    {logo:kohlapurTuskers},
    {logo:ludimos},
    {logo:motoGp},
    {logo:nigeriaCricketAssociation},
    {logo:cricketUmpire},
    {logo:sportsTiger},
    {logo:sportsalytics},
    {logo:image291},
    {logo:image292},
    {logo:image293},
    {logo:image294},
  ];

  const AlumniWorkAreasLogo = [
    sporskpi,
    sportsauthorityofgujrat,
    starSports,
    cricTracker,
    sportskeeda,
    espn,
    rrLogo,
    spolto,
    kadambaTech,
    disneyStar,
    dream11,
    sportsLens,
    merakiSport,
    cricketIreland,
    image234,
    image236,
    relianceFoundation,
    image290,
    sportsInteractive,
    sportsStar,
    sportsVillage,
    femaleCricketLogo,
    bangladeshCricketBoard,
    iis,
    cricViz,
    groupM,
    homeGround,
    intelliDetect,
    kohlapurTuskers,
    ludimos,
    motoGp,
    nigeriaCricketAssociation,
    cricketUmpire,
    sportsTiger,
    sportsalytics,
    image291,
    image292,
    image293,
    image294,
  ];
  return (
    <>
      <div className={styles.Partners}>
        <h5>CoLLearn&apos;s Alumni Work At</h5>
        <div className={'scrollWrapper'}>
          <div className={"scrollingContent"}>
            {AlumniWorkAreasLogo.map((data, index) => (
              <img
                key={index}
                src={data}
                alt={data}
                className={'logo'}
              />
            ))}
          </div>
        </div>
      </div>

      <div className={styles.AlumniWorkAreas}>
        <h5>
          CoLLearn Alumni Work with<br></br>
          the best in the Industry.{" "}
        </h5>
        {/* <div className={styles.AlumniWorkAreas_logos}>
         {partners.map((partner,index)=>(<img key={index} src={partner.logo} alt='logo' loading='lazy'/>))}
         </div> */}
        <div className={styles.scrollWrapper}>
          <div className={styles.scrollingContent}>
            {partners.map((partner, index) => (
              <img
                key={index}
                src={partner.logo}
                alt={partner.name}
                className={styles.logo}
              />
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
