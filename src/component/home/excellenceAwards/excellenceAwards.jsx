import style from './index.module.css';
import {
  Entrepreneur,
  GoogleBlog,
  BWEducation,
  EconamicTimes,
  Inc42,
  HerZinDagi,
  BusinessToday,
  CriketGraph,
  googleSTR,
  NSRCL,
  GSSCV,
  infosysSpringboard,
  NSDC,
  pravartak
} from '../../../images/images';

const ExcellenceAwards = () => {
  const topRowCards = [
    {
      img: googleSTR,
      detail: 'Selected by Google for Startups as one of the top 20 female founders.'
    },
    {
      img: NSRCL,
      detail: 'Top Performer of NSRCEL Women Startup Program 2024'
    },
    {
      img: GSSCV,
      detail: 'Gujarat Sports Startup Conclave Winner'
    }
  ];

  const bottomRowCards = [
    {
      img: infosysSpringboard,
      detail: 'Partnered with Infosys Springboard for launching Sports Internship Program'
    },
    {
      img: NSDC,
      detail: 'Accredited by NSDC Ministry of Skill Development and Entrepreneurship of the Government of India'
    },
    {
      img: pravartak,
      detail: 'CoLLearn and IITM Pravartak joined forces to launch a Sports Management Program'
    }
  ];

  const AwardProviderLogo = [
    Entrepreneur,
    GoogleBlog,
    BWEducation,
    EconamicTimes,
    Inc42,
    HerZinDagi,
    BusinessToday,
    CriketGraph
  ];

  return (
    <div className={style.ExcellenceAwards}>
      <h5>Awarded for Innovation and Impact</h5>
      <h4>
        Recognized <span className={style.color_unique}>Excellence</span>
      </h4>
      <div className={style.divStyle}></div>
      
      <div className={style.ExcellenceAwards_container}>
        <div className={style.ExcellenceAwards_row}>
          {topRowCards.map((data, index) => (
            <div className={style.ExcellenceAwards_card} key={index}>
              <img 
                src={data.img} 
                loading='lazy' 
                alt='CompanyLogo'
              />
              <p className='line-clamp-2'>{data.detail}</p>
            </div>
          ))}
        </div>
        
        <div className={style.ExcellenceAwards_row}>
          {bottomRowCards.map((data, index) => (
            <div className={style.ExcellenceAwards_card} key={index}>
              <img 
                src={data.img} 
                loading='lazy' 
                alt='CompanyLogo'
              />
              <p className='line-clamp-2'>{data.detail}</p>
            </div>
          ))}
        </div>
      </div>
      
      <div className={style.AwardProviderLogo}>
        {AwardProviderLogo.map((logo, index) => (
          <img 
            src={logo} 
            alt='loading' 
            loading='lazy' 
            key={index} 
            className={style[`col${index + 1}`]}
          />
        ))}
      </div>
    </div>
  );
};

export default ExcellenceAwards;