import style from './index.module.css';
import {Newsperson,News1,News2,News3,News4} from '../../../images/images';
import { Link } from 'react-router-dom';
import CL_1 from '../../../assets/CL_1.png'
import SJ_1 from '../../../assets/SJ_1.jpg'

const NewsUpdate=()=>{
    const NewsUpdateData={
        event:'News Update',
        header:'CoLLearn raises investments from big names in the Indian Cricket Team',
        topic:'Funds will be used for scaling the business and adding new courses',
        butonname:'Read Article',
        introimg:Newsperson,
    }
    const RecentNews=[
        {link: 'https://thebridge.in/sports-market/gujarat-sports-startup-conclave-sports-ed-platform-collearn-10-lacs-pitchbook-competition-45163',img:News1,news:'Sports-ed platform CoLLearn bags top prize at Pitchbook Competition'},
        {link: 'https://www.herzindagi.com/hindi/inspiration/herzindagi-womenpreneur-awards-2023-srishty-jain-founder-of-collearn-education-article-223774', img:News2,news:'Shrishti Jain makes teaching and learning skills special, An unprecede... '},
        { link: 'https://economictimes.indiatimes.com/tech/startups/first-cohort-of-google-for-startups-accelerator-for-indian-women-founders-concludes/articleshow/98482691.cms', img:CL_1,news:'First cohort of Google for Startups Accelerator for Indian female founde...'},
        { link: 'https://yourstory.com/2023/03/google-announces-first-cohort-women-founders-india', img:SJ_1,news:'Google concludes first cohort of Indian women founder accelerator'},
    ]
    return(
        <div className={style.NewsUpdate}>
         <p className={style.NewsUpdate_para}>In the News</p>
         <h4 className={style.NewsUpdate_header}>Hot Off <span className={style.color_unique}>The Press</span> </h4>
         <div className={style.divStyle}></div>

         <div className={style.NewsUpdate_recent_Layout}>
            <div className={style.NewsUpdate_recent}>

                <div className={style.NewsUpdate_recent_body}>
                    <p className={style.NewsUpdate_recent_live}><span></span>{NewsUpdateData.event}</p>
                    <h4>{NewsUpdateData.header}</h4>
                    <p className={style.NewsUpdate_recent_topic}>{NewsUpdateData.topic}</p>
                    <button className={style.ReadArticle_btn}>{NewsUpdateData.butonname}</button>
                </div>
                
                <div className={style.NewsUpdate_recent_image}>
                <button className={style.ReadArticle_btn_2}>{NewsUpdateData.butonname}</button>
                    <img src={NewsUpdateData.introimg} alt='Harsha_bhogle' loading='lazy'/>
                </div>
            </div>
        </div>

        <div className={style.NewsUpdate_Cards_parent}>
        <div className={style.NewsUpdate_Cards}>

{RecentNews.map((data, index) => ( 
    <Link to={data.link} style={{ textDecoration: 'none', color: '#000'}}>
        <div className={style.NewsUpdate_Card} key={index}> 

            <div className={style.NewsUpdate_Card_Pic}>
                <img src={data.img} loading='lazy' alt='Gaurav_Sundararaman'/>
            </div>
            <div className={style.NewsUpdate_Card_News} >
                <p>{data.news}</p>
            </div>
        </div>
    </Link>
))}
</div>
        </div>
        </div>
    )
}
export default NewsUpdate