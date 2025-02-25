import style from './index.module.css'
import {longArrow,Pranav_Khandale, Apurva_Position, Aakash, Ellipse, Krishna_Reddy, Deep_Gadhia, Shikar_Mehrotra,Nodwin_Games, Sportz, HCA,IIS, Stupa, RaiGad_Royal,} from '../../../images/images'
import {  A11y } from 'swiper/modules';
import { Swiper, SwiperSlide } from 'swiper/react';
import WTN_1 from '../../../assets/WTN_1.png'
import WTN_2 from '../../../assets/WTN_2.png'
import WTN_3 from '../../../assets/WTN_3.svg'
import WTN_4 from '../../../assets/WTN_4.png'
//import WTN_5 from '../../../assets/WTN_5.png'
import deepgadhialogo from '../../../assets/deepgadhialogo.png'
import WTN_6 from '../../../assets/WTN_6.png'
import 'swiper/css';
import 'swiper/css/navigation';
import 'swiper/css/pagination';
const WhatAreTheyNow=()=>{
    const WhatAreTheyNowConstant=[{name: "Pranav Khandale", role: "Sports Analytics",img: WTN_1},
        {name: "Apurva Popat", role: "Sports Analytics",img:WTN_2},
        {name: "Aakash D K", role: "Sports Analytics",img:WTN_3},
        {name: "Krishna Reddy", role: "Sports Analytics",img:WTN_4},
        {name: "Deep Gadhia", role: "Editorial Analyst",img:deepgadhialogo},
        {name: "Shikar Mehrotra", role: "Sports Analytics",img:WTN_6},
    ]
    return(
        <div className={style.WhatAreTheyNow}>
            <div className={style.WhatAreTheyNow_header}>
                <h6>CoLLearn Alumni</h6>
                <h4>Where are <span style={{color:'var( --Sapphire-Blue)'}}>they Now?</span></h4>
            </div>
            <div className={style.divStyle}></div>
            <Swiper
                modules={[A11y]}
                loop={true}
                spaceBetween={19}
                slidesPerView={1}
                speed={1000}
                navigation={{
                    nextEl: `.${style.swiperButtonNext}`, 
                    prevEl: `.${style.swiperButtonPrev}`
                }}
                pagination={{ 
                    clickable: true, 
                    el: `.${style.customPagination}`,
                    // bulletActiveClass: 'custom-bullet-active',
                    
                    // bulletClass: `swiper-pagination-bullet swiper-pagination-testClass`,
                    type: 'bullets' }}
                scrollbar={{ draggable: true }}
                style={{ '--swiper-scrollbar-size': '0px', display: 'none !important' }} 
            >
                {WhatAreTheyNowConstant.map((data, index) => ( 
                    <SwiperSlide className={style.WhatAreTheyNow_Cards} key={index}>
                        <h5 className={style.Name_card}>{data.name}</h5> 
                        <h6>{data.role}</h6>
                        {/* <div className={style.WhatAreTheyNow_Card}>
                           <img src={Ellipse} className={style.Ellipse} loading='lazy' alt='Ellipse'/>
                           <img src={data.img} 
                           className={`${style.AluminiImg} ${index === 2 ? style.alu2 :style.alindex}`}
                           loading='lazy' alt='Alumni'/>
                           <img src={longArrow} loading='lazy'alt='Arrow Pointer' className={style.arrow}/>
                           <div className={style.WhatAreTheyNow_Data_Card}>
                                <h5 className={style.data_header}>Now Placed At:</h5>
                                <img src={data.logo} loading='lazy'alt='logo'/>
                                <p>{data?.company}</p>
                                <h4>{data.position}</h4>
                           </div>
                        </div> */}
                        <div className={style.WTN_wrapper}>
                            <img className={style.WTN_img} src={data.img} alt="" />
                        </div>
                    </SwiperSlide>
                ))}
            </Swiper>
            <div className={`${style.buttonArrangment}`}> 
                <div className={`${style.buttonSwiper}`}> 
                    <div className={`swiper-button-prev ${style.swiperButtonPrev}`}></div> 
                    <div className={`swiper-button-next ${style.swiperButtonNext}`}></div> 
                </div>
            </div> 
            <div className={`swiper-pagination ${style.customPagination}`}></div>
        </div>
    )
}

export default WhatAreTheyNow
