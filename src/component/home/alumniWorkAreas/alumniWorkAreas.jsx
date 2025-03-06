import style from "./index.module.css";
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
  sportsAuthorityOfGujarat,
  sportsInteractive,
  starSports,
  tv9,
  tv42Logo,
  cricketGyanLogo,
  crickTracker,
  cricViz,
  sportsKeeda,
  sportsYatri,
  eastBengalFC,
  espn,
  hindustanTimes,
  hockeyIndia,
  mpl,
  pixelCutExport,
  pravartakLogo,
  rrLogo,
  spolto,
  indianExpress,
  infosysSpringboard,
  kadambaTech,
  kkrLogo,
  deccanHerald,
  disneyStar,
  dream11,
  sportsLens,
  merakiSport,
  sportVot,
  viacom18Sports,
  cricketIrelandLogo,
  image81,
  image234,
  image235,
  image236,
} from "../../../images/HomePartnerBrandImage";
import CL_1 from "../../../assets/CL_1.jpg";
import CL_2 from "../../../assets/CL_2.svg";
import CL_5 from "../../../assets/CL_5.png";
import CL_4 from "../../../assets/CL_4.png";
import CL_7 from "../../../assets/CL_7.png";
import CL_8 from "../../../assets/CL_8.png";
import CL_9 from "../../../assets/CL_9.png";
import CL_10 from "../../../assets/CL_10.png";
import CL_11 from "../../../assets/CL_11.png";
import CL_12 from "../../../assets/CL_12.jpeg";
import CL_13 from "../../../assets/CL_13.jpg";
import CL_14 from "../../../assets/CL_14.png";
import CL_15 from "../../../assets/CL_15.png";
import CL_16 from "../../../assets/CL_16.png";
import CL_17 from "../../../assets/CL_17.jpg";
import CL_18 from "../../../assets/CL_18.jpg";
import CL_19 from "../../../assets/CL_19.jpg";
import CL_20 from "../../../assets/CL_20.png";
import CL_22 from "../../../assets/CL_22.jpg";

const AlumniWorkAreas = () => {
  const AlumniWorkAreasLogo = [
    sporskpi,
    sportsAuthorityOfGujarat,
    sportsInteractive,
    starSports,
    tv9,
    tv42Logo,
    cricketGyanLogo,
    crickTracker,
    cricViz,
    sportsKeeda,
    sportsYatri,
    eastBengalFC,
    espn,
    hindustanTimes,
    hockeyIndia,
    mpl,
    pixelCutExport,
    // pravartakLogo,
    rrLogo,
    spolto,
    indianExpress,
    infosysSpringboard,
    kadambaTech,
    kkrLogo,
    deccanHerald,
    disneyStar,
    dream11,
    sportsLens,
    merakiSport,
    sportVot,
    viacom18Sports,
    cricketIrelandLogo,
    image81,
    image234,
    image235,
    image236
    // FC_GOA,
    // Rajasthan,
    // I_League,
    // Star_sports,
    // Dream11,
    // Deccan_herald,
    // CL_1,
    // CL_2,
    // CL_4,
    // CL_7,
    // CL_8,
    // CL_9,
    // CL_11,
    // CL_12,
    // CL_13,
    // CL_14,
    // CL_15,
    // CL_16,
    // CL_17,
    // CL_18,
    // CL_19,
    // CL_20,
    // CL_22,
  ];

  return (
    <div className={style.AlumniWorkAreas}>
      <h5>
        CoLLearn Alumni Work with
        <br /> the best in the Industry
      </h5>
      <div className={'scrollWrapper'}>
        <div className={"scrollingContent"}>
          {AlumniWorkAreasLogo.map((data, index) => (
            <img key={index} src={data} alt="logo" loading="lazy"  className={'logo'} />
          ))}
         
        </div>
      </div>
    </div>
  );
};

export default AlumniWorkAreas;
