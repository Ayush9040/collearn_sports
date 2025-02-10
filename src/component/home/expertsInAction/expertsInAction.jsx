import style from "./index.module.css";
import {
  Gaurav_Sundararaman,
  Bharath,
  Sayanta,
  Sriharsha,
  smallEspn,
  sunfusers,
  redrunman,
  CSK,
  Kolkata_Knight_Riders_Logo,
  ministarsports,
  EBCkolkata,
  CriketFinLand,
  WPC,
} from "../../../images/images";

import { Link, useNavigate } from "react-router-dom";

const ExpertsInfo = [
  {
    name: "Gaurav Sundararaman",
    datacolor: "--color-silver-sand",
    imgcolor: "--color-light-steel-blue",
    role: "Performance Analyst, SRH, ex-ESPN Cricinfo",
    link: "/sportsanalytics",
    expertimg: Gaurav_Sundararaman,
    teams: [smallEspn, sunfusers, redrunman],
  },
  {
    name: "Bharath Ganesh",
    datacolor: "--color-cadet-blue",
    imgcolor: "--color-dark-cyan",
    role: "Head of Social Media - SRH, ex CSK, ex Sports Mechanics",
    link: "/socialMedia",
    expertimg: Bharath,
    teams: [sunfusers, CSK, redrunman],
  },
  {
    name: "Sayanta Sengupta",
    datacolor: "--color-gray-asparagus",
    imgcolor: "--color-shadow",
    role: "National Sports Presenter, worked with KKR, Sports For All",
    link: "/sportsjournalism",
    expertimg: Sayanta,
    teams: [Kolkata_Knight_Riders_Logo, ministarsports, EBCkolkata],
  },
  {
    name: "Sriharsha K",
    datacolor: "--color-silver-chalice",
    imgcolor: "--color-nickel",
    role: "T20 International Cricket Umpire",
    link: "/cricketumpiring",
    expertimg: Sriharsha,
    teams: [CriketFinLand, WPC],
  },
];

const ExpertsInAction = () => {
  const navigate = useNavigate();

  return (
    <div className={style.ExpertsInAction}>
      <div className="d-flex expertHeader">
        <div>
          <h6>Experts in Action</h6>
          <h3>
            Learn from the{" "}
            <span style={{ color: `var(--Sapphire-Blue)` }}>
              Best in the Industry
            </span>
          </h3>
          <div className={style.divStyle}></div>
        </div>
        <button
          className="unfilledBtn"
          onClick={() => {
            navigate("/mentor");
            window.scrollTo(0, 0);
          }}
        >
          View All
        </button>
      </div>

      <div className={style.ExpertsInAction_body}>
        <div className={style.ExpertsInAction_Card_Container}>
          {ExpertsInfo.map((data, index) => (
            // <Link to=''>

            <div className={style.ExpertsInAction_Cards} key={index}>
              <Link className={style.Nav_style} to={data.link}>
                <div
                  className={style.Experts_Pic}
                  style={{
                    backgroundColor: `var(${data.imgcolor})`,
                    borderRadius: "8px 8px 0px 0px",
                  }}
                >
                  <img
                    src={data.expertimg}
                    loading="lazy"
                    alt="personimg Lading.."
                  />
                </div>
                <div
                  className={style.ExpertsInAction_Info}
                  style={{
                    backgroundColor: `var(${data.datacolor})`,
                    borderRadius: "0px 0px 8px 8px",
                  }}
                >
                  <h5>{data.name}</h5>
                  <p>{data.role}</p>
                  <div className={style.ExpertsInAction_logos}>
                    {/* {data.teams.map((logo,index)=>(
                                                <img src={logo} key={index} loading='lazy' alt='personimg'/>
                                            ))} */}
                    <img
                      src={data?.teams[0]}
                      key={index}
                      loading="lazy"
                      alt="personimg"
                    />
                    <img
                      src={data?.teams[1]}
                      key={index}
                      loading="lazy"
                      alt="personimg"
                    />
                    {data.teams[2] == undefined || data.teams[2] == null ? (
                      ""
                    ) : (
                      <img
                        src={data?.teams[2]}
                        key={index}
                        loading="lazy"
                        alt="personimg"
                      />
                    )}
                  </div>
                </div>
              </Link>
            </div>

            // </Link>
          ))}
        </div>
      </div>
    </div>
  );
};

export default ExpertsInAction;
