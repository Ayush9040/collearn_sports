import style from './HeroSectionSwiper.module.css';
import { useState, useEffect } from 'react';
import {  A11y } from 'swiper/modules';
import { Swiper, SwiperSlide } from 'swiper/react';
import {Collearn_Short_Logo} from '../../../images/images';
import HB_1 from '../../../assets/HB_1.png'
import HB_2 from '../../../assets/HB_2.png'
import HB_3 from '../../../assets/HB_3.png'
import HB_4 from '../../../assets/HB_4.png'
import HB_5 from '../../../assets/HB_5.png'
import HB_6 from '../../../assets/HB_6.png'
import HB_7 from '../../../assets/HB_7.png'
import HB_8 from '../../../assets/HB_8.png'
import HB_9 from '../../../assets/HB_9.png'

// Import Swiper styles
import 'swiper/css';
import 'swiper/css/navigation';
import 'swiper/css/pagination';
import 'swiper/css/scrollbar';

import {Anmol,Apurva_Popat,Datrim_Ray,Junaid_Ahmed,Namoo_Shah,Navateja_Reddy,Raghavendra,Sujay_Shetty,Tanvi_Takane,
    Instructorbackground,IIS,ESPN,Kadampa,Rajasthan,Kolhapur_tuskers,Santhose_trophy,INCR,KSCA,CDCA} from '../../../images/images';

const InstructorSwiperContent=[{name:'Apurva Popat',img:Apurva_Popat,imgwidth:'425px',imgheight:'512px',role:'Sports Analytics Expert at:',position:'Sports Analytics',instituteimg:IIS, backgroundimg:Instructorbackground},
{name:'Namoo Shah',img:Namoo_Shah,imgwidth:'300px',imgheight:'550px',role:'Editorial Analyst at:',position:'Sports Analytics',instituteimg:ESPN,backgroundimg:Instructorbackground,},
{name:'Navateja Reddy', img:Navateja_Reddy,imgwidth:'428px',imgheight:'570px', role:'Sports Analyst at:', position:'Sports Analytics',instituteimg:Kadampa,backgroundimg:Instructorbackground,},
{name:'Sujay Shetty',img:Sujay_Shetty,imgwidth:'537px',imgheight:'537px',role:'Sponsorship and Partnership Manager:',position:'Sports Analytics',instituteimg:Rajasthan,left:'24px',backgroundimg:Instructorbackground,},
{name:'Tanvi Takane',img:Tanvi_Takane,imgwidth:'310px',imgheight:'520px',role:'Performance Analyst at:',position:'Sports Analytics',instituteimg:Kolhapur_tuskers,backgroundimg:Instructorbackground,},
{name:'Junaid Ahmed',img:Junaid_Ahmed,imgwidth:'355px',imgheight:'531px',role:'Sports Commentator at:',position:'Sports  Commentary',instituteimg:Santhose_trophy,backgroundimg:Instructorbackground,},
{name:'Anmol',img:Anmol,imgwidth:'369px',imgheight:'531px',role:'Sports Commentator at:',position:'Sports  Commentary',instituteimg:INCR,backgroundimg:Instructorbackground,},
{name:'Datrim Ray',img:Datrim_Ray,imgwidth:'300px',imgheight:'545px',role:'Cleared:',position:'Cricket Umpiring',instituteimg:KSCA,backgroundimg:Instructorbackground,},
{name:'Raghavendra',img:Raghavendra,imgwidth:'389px',imgheight:'512px',role:'Cleared:',position:'Cricket Umpiring',instituteimg:CDCA,backgroundimg:Instructorbackground,},
]

const InstructorSwiperContent2 = [
    {
        img: HB_1
    },
    {
        img: HB_2
    },
    {
        img: HB_3
    },
    {
        img: HB_4
    },
    {
        img: HB_5
    },
    {
        img: HB_6
    },
    {
        img: HB_7
    },
    {
        img: HB_8
    },
    {
        img: HB_9
    }
]

const HeroSectionSwiper = () => {

    const [screenSize, setScreenSize] = useState(window.innerWidth);
    
         useEffect(() => { 
            const handleResize = () => {
                setScreenSize(window.innerWidth);
           }
            window.addEventListener('resize', handleResize); 
        }, []);

    return (
        <div className={style.Hero_wrapper}>

            {/* Left side Static Code */}
            <div>
                <div className={style.ProgramSlider_programbrief}>
                                <h1>Transform Your <span className={style.ProgramSlider_passion}>Passion</span> for Sports into 
                                a <span className={style.ProgramSlider_win_career}>Winning Career</span></h1>
                
                                <p><span>Learn:</span> Courses led by experts with real-world sports experience.</p>
                                <p><span>Develop:</span> Acquire expertise in what you need for a sports career.</p>
                                <p><span>Succeed:</span> Secure your dream job in the Sports Industry. </p>
                                <div className={style.ProgramSlider_Button_container}>
                                <button className={style.explorebutton}>Explore Programs</button>
                                <button className={style.BookSeatButton}>Book Your Seat</button>
                                </div>
                        </div>
            </div>

            {/* Right Side Swiper */}
            <div className={style.swiper_container}>
            <Swiper
      modules={[A11y]}
      loop={true}
      autoplay={{
        delay: 1000,
        disableOnInteraction: false
    }}
      slidesPerView={1}
      navigation={{ nextEl: '.swiper-button-next', prevEl: '.swiper-button-prev', hideOnClick: true, }}
      scrollbar={{ draggable: true }}
      pagination={{ 
        clickable: false, 
        el: `.${style.customPagination}`,
        type: 'bullets' 
      }}
      onClick={(swiper) => swiper.slideNext()}
      style={{ '--swiper-scrollbar-size': '0px', display: 'none !important' }} 
      speed={1500}
      className={style.ProgramsOfExperts_Slider}
    >
       {InstructorSwiperContent2.map((props, index) => ( 
        <SwiperSlide key={index}> 
            <div className={style.ProgramSlider_instructor}>
                        {/* <div className={style.ProgramSlider_background}>
                        <img src={props.backgroundimg} loading='lazy' alt='backgroundimg' style={{width: '100%'}}  />
            
                        </div>
                            <img src={props.img}  loading='lazy' alt="pic" 
                            style={screenSize > 720 ? { width:props?.imgwidth || '100%', height: props?.imgheight || 'auto', left: props?.left } : { width:'70%',height: '317px', overflow: 'hidden' } }
                             className={style.ProgramSlider_imgOfInstructor} />
                            <div className={style.ProgramSlider_card}>
                                <h3>{props?.name}</h3>
                                <h5>{props?.role}</h5>
                                <img src={props?.instituteimg} loading='lazy' className={style.ProgramSliderCard_img} /> 
                                <p>{props.position}</p>
                            </div>
                            <div  className={style.cologo_in_card}>
                                <img src={Collearn_Short_Logo} loading='lazy' alt='logo'></img>
                                <p>CoLLearn Alumni</p>
                            </div> */}
                            <div className={style.img_hb_wrapper}>
                                <img className={style.img_hb} src={props.img} alt="" />
                            </div>
                    </div>
        </SwiperSlide>
     ))}
    </Swiper>  

            </div>

        </div>
    )
}

export default HeroSectionSwiper;