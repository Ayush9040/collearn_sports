import style from './index.module.css';
import {Newsperson,News1,News2,News3,News4} from '../../../images/images';
import certificate1_about from "../../../assets/certificate1_about.png";
import certificate2_about from "../../../assets/certificate2_about.png";
import { useState } from 'react';
import about2 from "../../../assets/about2.png";
import about33 from "../../../assets/about33.png"
import about6 from "../../../assets/about6.png"
import about7 from "../../../assets/about7.png"
import about8 from '../../../assets/about8.png'
import about9 from '../../../assets/about9.png'
import about10 from '../../../assets/about10.png'
import about11 from '../../../assets/about11.png'
import about12 from '../../../assets/about12.png'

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
        {img:News1,news:'Sports-ed platform CoLLearn bags top prize at Pitchbook Competition'},
        {img:about2,news:'Meet The 20 Indian Startups In Google’s Accelerator For Women-Le...'},
        {img:about33,news:'Accelerating women-led startups in their growth journeys'},
        {img:News4,news:'Google concludes first cohort of Indian women founder accelerator'},
        
    ]
    const RecentNews2=[
        {img:News2,news:'Shrishti Jain makes teaching and learning skills special, An unprecede... '},
        {img:about6,news:'CoLLearn partners with Officiating Collective'},
        {img:about7,news:'Google to nurture 20 startups by Indian women founders'},
        {img:about8,news:'Collearn Fosters A Partnership With Australias Officiating Collective'},
        
    ]

    const RecentNews3=[
        {img:about9,news:'Google India announces the first 20 women-led startups for its incubator '},
        {img:about10,news:'Google wraps up first batch of accelerator program for female entr...'},
        {img:about11,news:'Google to nurture 20 startups by Indian women founders'},
        {img:about12,news:'Ed-Tech Platform CoLLearn Joins Hand with Officiating Collective '},
        
    ]

    const handleOpenMore = () => {
        setOpenMore((prevState) => !prevState);
     };

    return(
        <div className={style.NewsUpdate}>
         <p className={style.NewsUpdate_para}>Certified Excellence and Industry Accolades</p>
         <h4 className={style.NewsUpdate_header}>Recognitions That Set Us Apart </h4>
         {/* <div className={style.divStyle}></div> */}

         <p className={style.NewsUpdate_short_desc}>We are recognized by DPIIT, Govt of India and by the NSDC:</p>

         <div className={style.NewsUpdate_recent_Layout}>
            <div className={style.NewsUpdate_recent}>

                <div className={style.certificate_img_wrapper}>
                    <img className={style.certificate_img} src={certificate1_about} alt="" />
                </div>

                <div className={style.certificate_img_wrapper}>
                    <img className={style.certificate_img} src={certificate2_about} alt="" />
                </div>

                {/* <div className={style.NewsUpdate_recent_body}>
                    <p className={style.NewsUpdate_recent_live}><span></span>{NewsUpdateData.event}</p>
                    <h4>{NewsUpdateData.header}</h4>
                    <p className={style.NewsUpdate_recent_topic}>{NewsUpdateData.topic}</p>
                    <button className={style.ReadArticle_btn}>{NewsUpdateData.butonname}</button>
                </div>
                
                <div className={style.NewsUpdate_recent_image}>
                    <img src={NewsUpdateData.introimg} alt='Harsha_bhogle' loading='lazy'/>
                </div> */}
            </div>
        </div>

        <div className={style.NewsUpdate_Cards_parent}>
        <div className={style.NewsUpdate_Cards}>

{RecentNews.map((data, index) => ( 
    <div className={style.NewsUpdate_Card} key={index}> 

        <div className={style.NewsUpdate_Card_Pic}>
            <img src={data.img} loading='lazy' alt='Gaurav_Sundararaman'/>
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
            <img src={data.img} loading='lazy' alt='Gaurav_Sundararaman'/>
        </div>
        <div className={style.NewsUpdate_Card_News} >
            <p>{data.news}</p>
        </div>
    </div>
))}
</div>
        </div>

        {
            openMore && (
                                <div className={style.NewsUpdate_Cards_parent}>
                        <div className={style.NewsUpdate_Cards}>

                {RecentNews3.map((data, index) => ( 
                    <div className={style.NewsUpdate_Card} key={index}> 

                        <div className={style.NewsUpdate_Card_Pic}>
                            <img src={data.img} loading='lazy' alt='Gaurav_Sundararaman'/>
                        </div>
                        <div className={style.NewsUpdate_Card_News} >
                            <p>{data.news}</p>
                        </div>
                    </div>
                ))}
                </div>
                        </div>
            )
        }

        <div className={style.btn_wrapper}>
        <button  className={style.SportsCareerStart_button2} onClick={handleOpenMore}>Read <span>{openMore ? "Less" : "More"}</span></button>
        </div>


        </div>
    )

   
}
export default NewsUpdate