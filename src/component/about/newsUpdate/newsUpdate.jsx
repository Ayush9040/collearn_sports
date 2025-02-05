import style from './index.module.css';
import {Newsperson,News1,News2,News3,News4} from '../../../images/images';
import certificate1_about from "../../../assets/certificate1_about.png";
import certificate2_about from "../../../assets/certificate2_about.png";
import { useState } from 'react';
import about1 from "../../../assets/about1.svg";
import about2 from "../../../assets/about2.svg";
import about33 from "../../../assets/about33.svg"
import about34 from "../../../assets/about34.svg"
import about6 from "../../../assets/about6.png"
import about7 from "../../../assets/about7.png"
import about8 from '../../../assets/about8.png'
import about9 from '../../../assets/about9.svg'
import about10 from '../../../assets/about10.svg'
import about11 from '../../../assets/about11.png'
import about12 from '../../../assets/about12.svg'
import about13 from '../../../assets/about13.svg'
import about14 from '../../../assets/about14.svg'
import about15 from '../../../assets/about15.svg'
import about16 from '../../../assets/about16.png'
import about17 from '../../../assets/about17.png'
import about18 from '../../../assets/about18.png'
import about20 from '../../../assets/about20.jpg'

const NewsUpdate=()=>{
    const [openMore, setOpenMore] = useState(false);
    const NewsUpdateData={
        event:'News Update',
        header:'CoLLearn raises investments from big names in the Indian Cricket Team',
        topic:'Funds will be used for scaling the business and adding new courses',
        butonname:'Read Article',
        introimg:Newsperson,
    }
    const RecentNews=[
        {img:about1,news:'NSDC in collaboration with CoLLearn and Shikhar Dhawan\'s DA One Sport'},
        {img:News1,news:'Sports-ed platform CoLLearn bags top prize at Pitchbook Competition'},
        {img:about2,news:'We announce our collaboration with ‍IITM Pravartak Technologies Founda...'},
        {img:about33,news:'Infosys Springboard, in collaboration with CoLLearn, presents an exciting...'},
    ]
    const RecentNews2=[
        {img:about20,news:'Accelerating women-led startups in their growth journeys'},
        {img:News2,news:'Srishty Jain makes teaching and learning skills special, An unprecede... '},
        {img:about18,news:'Collearn Fosters A Partnership With Australias Officiating Collective'},
        {img:about17,news:'Google concludes first cohort of Indian women founder accelerator'},
        
       
    ]

    const RecentNews3=[
        {img:about11,news:'Google to nurture 20 startups by Indian women founders'},
        {img:about7,news:'Google to nurture 20 startups by Indian women founders'},
        {img:about16,news:'First cohort of Google for Startups Accelerator for Indian female found... '},
        {img:about10,news:'Google, Amazon ramp up start-up accelerator programmes for India’s...'},
        
    ]

    const RecentNews4=[
        {img:about9,news:'EGoogle India announces the first 20 women-led startups for its incubator '},
        {img:about13,news:'Google wraps up first batch of accelerator program for female entr...'},
        {img:about12,news:'Meet The 20 Indian Startups In Google’s Accelerator For Women-Le...'},
        {img:about14,news:'Ed-Tech Platform CoLLearn Joins Hand with Officiating Collective '},
    ]
    const RecentNews5=[
        {img:about15,news:'CoLLearn partners with Officiating Collective'},
    ]

    const handleOpenMore = () => {
        setOpenMore((prevState) => !prevState);
    };

    return(
        <div className={style.NewsUpdate}>
         <p className={style.NewsUpdate_para}>Certified Excellence and Industry Accolades</p>
         <h4 className={style.NewsUpdate_header}>Recognitions That Set Us Apart </h4>

         <p className={style.NewsUpdate_short_desc}>We are recognized by NSDC and DPIIT, Govt of India:</p>

         <div className={style.NewsUpdate_recent_Layout}>
            <div className={style.NewsUpdate_recent}>
                <div className={style.certificate_img_wrapper}>
                    <img className={style.certificate_img} src={certificate1_about} alt="" />
                </div>

                <div className={style.certificate_img_wrapper}>
                    <img className={style.certificate_img} src={certificate2_about} alt="" />
                </div>
            </div>
        </div>

        <div className={style.NewsUpdate_Cards_parent}>
            <div className={style.NewsUpdate_Cards}>
                {RecentNews.map((data, index) => ( 
                    <div className={style.NewsUpdate_Card} key={index}> 
                        <div className={style.NewsUpdate_Card_Pic}>
                            <img src={data.img} loading='lazy' alt='News_Image'/>
                        </div>
                        <div className={style.NewsUpdate_Card_News} >
                            <p>{data.news}</p>
                        </div>
                    </div>
                ))}
            </div>
        </div>

        <div className={style.NewsUpdate_Cards_parent}>
            <div className={style.NewsUpdate_Cards}>
                {RecentNews2.map((data, index) => ( 
                    <div className={style.NewsUpdate_Card} key={index}> 
                        <div className={style.NewsUpdate_Card_Pic}>
                            <img src={data.img} loading='lazy' alt='News_Image'/>
                        </div>
                        <div className={style.NewsUpdate_Card_News} >
                            <p>{data.news}</p>
                        </div>
                    </div>
                ))}
            </div>
        </div>

        {openMore && (
            <>
                <div className={style.NewsUpdate_Cards_parent}>
                    <div className={style.NewsUpdate_Cards}>
                        {RecentNews3.map((data, index) => ( 
                            <div className={style.NewsUpdate_Card} key={index}> 
                                <div className={style.NewsUpdate_Card_Pic}>
                                    <img src={data.img} loading='lazy' alt='News_Image'/>
                                </div>
                                <div className={style.NewsUpdate_Card_News} >
                                    <p>{data.news}</p>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>

                <div className={style.NewsUpdate_Cards_parent}>
                    <div className={style.NewsUpdate_Cards}>
                        {RecentNews4.map((data, index) => ( 
                            <div className={style.NewsUpdate_Card} key={index}> 
                                <div className={style.NewsUpdate_Card_Pic}>
                                    <img src={data.img} loading='lazy' alt='News_Image'/>
                                </div>
                                <div className={style.NewsUpdate_Card_News} >
                                    <p>{data.news}</p>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
        
                <div className={style.NewsUpdate_Cards_parent}>
                    <div className={style.NewsUpdate_Cards}>
                        {RecentNews5.map((data, index) => ( 
                            <div className={style.NewsUpdate_Card} key={index}> 
                                <div className={style.NewsUpdate_Card_Pic}>
                                    <img src={data.img} loading='lazy' alt='News_Image'/>
                                </div>
                                <div className={style.NewsUpdate_Card_News} >
                                    <p>{data.news}</p>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </>
        )}

        <div className={style.btn_wrapper}>
            <button className={style.SportsCareerStart_button2} onClick={handleOpenMore}>
                Read <span>{openMore ? "Less" : "More"}</span>
            </button>
        </div>
        </div>
    )
}

export default NewsUpdate