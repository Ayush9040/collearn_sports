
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




import styles from './index.module.css';
import spotstiger from '../../../assets/sportstiger.svg';
import sportsvillage from '../../../assets/sportsvillage.svg';
import sportalytics from '../../../assets/sportalytics.svg';
import sportslens from '../../../assets/sportslens.svg';
import telunganatoday from '../../../assets/TelanganaTodayNews.svg';
import { FC_GOA, Rajasthan, I_League, Star_sports, Dream11, Deccan_herald } from '../../../images/images';
import CL_1 from '../../../assets/CL_1.jpg';
import CL_2 from '../../../assets/CL_2.svg';
import CL_5 from '../../../assets/CL_5.png';
import CL_4 from '../../../assets/CL_4.png';
import CL_7 from '../../../assets/CL_7.png';
import CL_8 from '../../../assets/CL_8.png';
import CL_9 from '../../../assets/CL_9.png';
import CL_10 from '../../../assets/CL_10.png';
import CL_11 from '../../../assets/CL_11.png';
import CL_12 from '../../../assets/CL_12.jpeg';
import CL_13 from '../../../assets/CL_13.jpg';
import CL_14 from '../../../assets/CL_14.png';
import CL_15 from '../../../assets/CL_15.png';
import CL_16 from '../../../assets/CL_16.png';
import CL_17 from '../../../assets/CL_17.jpg';
import CL_18 from '../../../assets/CL_18.jpg';
import CL_19 from '../../../assets/CL_19.jpg';
import CL_20 from '../../../assets/CL_20.png';
import CL_22 from '../../../assets/CL_22.jpg';
import {
  daone,
  GMR_1,
  JSW_Sports_1,
  reliancefoundationlogo,
  image290,
  image65,
  SFA,
  RN_Sports_Marketing_1,
} from "../../../images/SportManagementBrandLogo";

// const Partners = () => {
//   const partners = [
//     { id: 1, name: 'Sports Tiger', logo: Rajasthan },
//     { id: 2, name: 'Sportz Village', logo: Star_sports },
//     { id: 3, name: 'Sportalytics', logo: Dream11 },
//     { id: 4, name: 'Sports Lens', logo: Deccan_herald },
//     { id: 5, name: 'Telangana Today', logo: CL_1 },
//     { id: 6, name: 'Telangana Today', logo: CL_2 },
//     { id: 7, name: 'Telangana Today', logo: CL_4 },
//     { id: 8, name: 'Telangana Today', logo: CL_7 },
//     { id: 9, name: 'Telangana Today', logo: CL_8 },
//     { id: 10, name: 'Telangana Today', logo: CL_9 },
//   ];

  // const AlumniWorkAreasLogo = [
  //   FC_GOA,
  //   Rajasthan,
  //   I_League,
  //   Star_sports,
  //   Dream11,
  //   Deccan_herald,
  //   CL_1,
  //   CL_2,
  //   CL_4,
  //   CL_7,
  //   CL_8,
  //   CL_9,
  //   CL_11,
  //   CL_12,
  //   CL_13,
  //   CL_14,
  //   CL_15,
  //   CL_16,
  //   CL_17,
  //   CL_18,
  //   CL_19,
  //   CL_20,
  //   CL_22,
  // ];


  const Partners = () => {
    const partners = [
      daone,
  GMR_1,
  JSW_Sports_1,
  reliancefoundationlogo,
  image290,
  image65,
  SFA,
  RN_Sports_Marketing_1,
    ];

  const AlumniWorkAreasLogo=[FC_GOA,Rajasthan,I_League,Star_sports,Dream11,Deccan_herald,]
  return (
    <>
    <div className={styles.Partners}>
         <h5>CoLearn &apos;s Placement Partners</h5>
         <div className={"scrollWrapper"}>
         <div className={`scrollingContent ${styles.scrollingContent}`}>
            {partners.map((partner,index)=>(  <img key={index} src={partner} alt={partner} className={"logo"} />))}
            </div>
         </div>
    </div>



    <div className={styles.AlumniWorkAreas}>
         <h5>CoLLearn Alumni Work with<br></br>
         the best in the Industry. </h5>
         <div className={"scrollWrapper"}>
         <div className={`scrollingContent ${styles.scrollingContent}`}>
            {partners.map((partner,index)=>(  <img key={index} src={partner} alt={partner} className={"logo"} />))}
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