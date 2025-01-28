import ProgramSlider from '../programSlider/programSlider';
import {Anmol,Apurva_Popat,Datrim_Ray,Junaid_Ahmed,Namoo_Shah,Navateja_Reddy,Raghavendra,Sujay_Shetty,Tanvi_Takane,
    Instructorbackground,IIS,ESPN,Kadampa,Rajasthan,Kolhapur_tuskers,Santhose_trophy,INCR,KSCA,CDCA} from '../../../images/images';

import {  A11y } from 'swiper/modules';
import { Swiper, SwiperSlide } from 'swiper/react';

// Import Swiper styles
import 'swiper/css';
import 'swiper/css/navigation';
import 'swiper/css/pagination';
import 'swiper/css/scrollbar';
import style from './index.module.css';
import mentor_b_1 from '../../../assets/mentor_b_1.svg'
import mentor_b_2 from '../../../assets/mentor_b_2.svg'
import mentor_b_3 from '../../../assets/mentor_b_3.svg'
import mentor_b_4 from '../../../assets/mentor_b_4.svg'

// const InstructorSwiperContent=[{name:'Apurva Popat',img:Apurva_Popat,imgwidth:'425px',imgheight:'512px',role:'Sports Analytics Expert at:',position:'Sports Analytics',instituteimg:IIS, backgroundimg:Instructorbackground},
// {name:'Namoo Shah',img:Namoo_Shah,imgwidth:'323px',imgheight:'550px',role:'Editorial Analyst at:',position:'Sports Analytics',instituteimg:ESPN,backgroundimg:Instructorbackground,},
// {name:'Navateja Reddy', img:Navateja_Reddy,imgwidth:'428px',imgheight:'570px', role:'Sports Analyst at:', position:'Sports Analytics',instituteimg:Kadampa,backgroundimg:Instructorbackground,},
// {name:'Sujay Shetty',img:Sujay_Shetty,imgwidth:'537px',imgheight:'537px',role:'Sponsorship and Partnership Manager:',position:'Sports Analytics',instituteimg:Rajasthan,left:'24px',backgroundimg:Instructorbackground,},
// {name:'Tanvi Takane',img:Tanvi_Takane,imgwidth:'310px',imgheight:'520px',role:'Performance Analyst at:',position:'Sports Analytics',instituteimg:Kolhapur_tuskers,backgroundimg:Instructorbackground,},
// {name:'Junaid_Ahmed',img:Junaid_Ahmed,imgwidth:'355px',imgheight:'531px',role:'Sports Commentator at:',position:'Sports  Commentary',instituteimg:Santhose_trophy,backgroundimg:Instructorbackground,},
// {name:'Anmol',img:Anmol,imgwidth:'369px',imgheight:'531px',role:'Sports Commentator at:',position:'Sports  Commentary',instituteimg:INCR,backgroundimg:Instructorbackground,},
// {name:'Datrim Ray',img:Datrim_Ray,imgwidth:'300px',imgheight:'545px',role:'Cleared:',position:'Cricket Umpiring',instituteimg:KSCA,backgroundimg:Instructorbackground,},
// {name:'Raghavendra',img:Raghavendra,imgwidth:'389px',imgheight:'512px',role:'Cleared:',position:'Cricket Umpiring',instituteimg:CDCA,backgroundimg:Instructorbackground,},
// ]

const InstructorSwiperContent=[ {
  img: mentor_b_4
}, {
  img: mentor_b_1
}, , {
  img: mentor_b_3
}, {
  img: mentor_b_2
}]

const ProgramsOfExperts=()=>{
    return(
   <Swiper
      modules={[A11y]}
      loop={true}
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
       {InstructorSwiperContent.map((content, index) => ( 
        <SwiperSlide key={index}> 
            <ProgramSlider {...content} /> 
        </SwiperSlide>
     ))}
    </Swiper>       
    )
}

export default ProgramsOfExperts