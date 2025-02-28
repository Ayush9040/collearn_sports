// import style from './index.module.css';
// import {Newsperson,News1,News2,News3,News4} from '../../../images/images';
// import certificate1_about from "../../../assets/certificate1_about.png";
// import certificate2_about from "../../../assets/certificate2_about.png";
// import { useState } from 'react';
// import about1 from "../../../assets/about1.svg";
// import about2 from "../../../assets/about2.svg";
// import about33 from "../../../assets/about33.svg"
// import about34 from "../../../assets/about34.svg"
// import about6 from "../../../assets/about6.png"
// import about7 from "../../../assets/about7.png"
// import about8 from '../../../assets/about8.png'
// import about9 from '../../../assets/about9.svg'
// import about10 from '../../../assets/about10.svg'
// import about11 from '../../../assets/about11.png'
// import about12 from '../../../assets/about12.svg'
// import about13 from '../../../assets/about13.svg'
// import about14 from '../../../assets/about14.svg'
// import about15 from '../../../assets/about15.svg'
// import about16 from '../../../assets/about16.png'
// import about17 from '../../../assets/about17.png'
// import about18 from '../../../assets/about18.png'
// import about20 from '../../../assets/about20.jpg'

// const NewsUpdate=()=>{
//     const [openMore, setOpenMore] = useState(false);
//     const NewsUpdateData={
//         event:'News Update',
//         header:'CoLLearn raises investments from big names in the Indian Cricket Team',
//         topic:'Funds will be used for scaling the business and adding new courses',
//         butonname:'Read Article',
//         introimg:Newsperson,
//     }
//     const RecentNews=[
//         {img:about1,news:'NSDC Academy, in partnership with CoLLearn and Shikhar Dhawan`s Da One Sports, proudly launches the Cricket Coach Education Program!'},
//         {img:News1,news:'Sports-ed platform CoLLearn bags top prize at Pitchbook Competition'},
//         {img:about2,news:'We announce our collaboration with ‍IITM Pravartak Technologies Founda...'},
//         {img:about33,news:'Infosys Springboard, in collaboration with CoLLearn, presents an exciting...'},
//     ]
//     const RecentNews2=[
//         {img:about20,news:'Accelerating women-led startups in their growth journeys'},
//         {img:News2,news:'Srishty Jain makes teaching and learning skills special, An unprecede... '},
//         {img:about18,news:'Collearn Fosters A Partnership With Australias Officiating Collective'},
//         {img:about17,news:'Google concludes first cohort of Indian women founder accelerator'},
        
       
//     ]

//     const RecentNews3=[
//         {img:about11,news:'Google to nurture 20 startups by Indian women founders'},
//         {img:about7,news:'Google to nurture 20 startups by Indian women founders'},
//         {img:about16,news:'First cohort of Google for Startups Accelerator for Indian female found... '},
//         {img:about10,news:'Google, Amazon ramp up start-up accelerator programmes for India’s...'},
        
//     ]

//     const RecentNews4=[
//         {img:about9,news:'EGoogle India announces the first 20 women-led startups for its incubator '},
//         {img:about13,news:'Google wraps up first batch of accelerator program for female entr...'},
//         {img:about12,news:'Meet The 20 Indian Startups In Google’s Accelerator For Women-Le...'},
//         {img:about14,news:'Ed-Tech Platform CoLLearn Joins Hand with Officiating Collective '},
//     ]
//     const RecentNews5=[
//         {img:about15,news:'CoLLearn partners with Officiating Collective'},
//     ]

//     const handleOpenMore = () => {
//         setOpenMore((prevState) => !prevState);
//     };

//     return(
//         <div className={style.NewsUpdate}>
//          <p className={style.NewsUpdate_para}>Certified Excellence and Industry Accolades</p>
//          <h4 className={style.NewsUpdate_header}>Recognitions That Set Us Apart </h4>

//          <p className={style.NewsUpdate_short_desc}>We are recognized by NSDC and DPIIT, Govt of India:</p>

//          <div className={style.NewsUpdate_recent_Layout}>
//             <div className={style.NewsUpdate_recent}>
//                 <div className={style.certificate_img_wrapper}>
//                     <img className={style.certificate_img} src={certificate1_about} alt="" />
//                 </div>

//                 <div className={style.certificate_img_wrapper}>
//                     <img className={style.certificate_img} src={certificate2_about} alt="" />
//                 </div>
//             </div>
//         </div>

//         <div className={style.NewsUpdate_Cards_parent}>
//             <div className={style.NewsUpdate_Cards}>
//                 {RecentNews.map((data, index) => ( 
//                     <div className={style.NewsUpdate_Card} key={index}> 
//                         <div className={style.NewsUpdate_Card_Pic}>
//                             <img src={data.img} loading='lazy' alt='News_Image'/>
//                         </div>
//                         <div className={style.NewsUpdate_Card_News} >
//                             <p>{data.news}</p>
//                         </div>
//                     </div>
//                 ))}
//             </div>
//         </div>

//         <div className={style.NewsUpdate_Cards_parent}>
//             <div className={style.NewsUpdate_Cards}>
//                 {RecentNews2.map((data, index) => ( 
//                     <div className={style.NewsUpdate_Card} key={index}> 
//                         <div className={style.NewsUpdate_Card_Pic}>
//                             <img src={data.img} loading='lazy' alt='News_Image'/>
//                         </div>
//                         <div className={style.NewsUpdate_Card_News} >
//                             <p>{data.news}</p>
//                         </div>
//                     </div>
//                 ))}
//             </div>
//         </div>

//         {openMore && (
//             <>
//                 <div className={style.NewsUpdate_Cards_parent}>
//                     <div className={style.NewsUpdate_Cards}>
//                         {RecentNews3.map((data, index) => ( 
//                             <div className={style.NewsUpdate_Card} key={index}> 
//                                 <div className={style.NewsUpdate_Card_Pic}>
//                                     <img src={data.img} loading='lazy' alt='News_Image'/>
//                                 </div>
//                                 <div className={style.NewsUpdate_Card_News} >
//                                     <p>{data.news}</p>
//                                 </div>
//                             </div>
//                         ))}
//                     </div>
//                 </div>

//                 <div className={style.NewsUpdate_Cards_parent}>
//                     <div className={style.NewsUpdate_Cards}>
//                         {RecentNews4.map((data, index) => ( 
//                             <div className={style.NewsUpdate_Card} key={index}> 
//                                 <div className={style.NewsUpdate_Card_Pic}>
//                                     <img src={data.img} loading='lazy' alt='News_Image'/>
//                                 </div>
//                                 <div className={style.NewsUpdate_Card_News} >
//                                     <p>{data.news}</p>
//                                 </div>
//                             </div>
//                         ))}
//                     </div>
//                 </div>
        
//                 <div className={style.NewsUpdate_Cards_parent}>
//                     <div className={style.NewsUpdate_Cards}>
//                         {RecentNews5.map((data, index) => ( 
//                             <div className={style.NewsUpdate_Card} key={index}> 
//                                 <div className={style.NewsUpdate_Card_Pic}>
//                                     <img src={data.img} loading='lazy' alt='News_Image'/>
//                                 </div>
//                                 <div className={style.NewsUpdate_Card_News} >
//                                     <p>{data.news}</p>
//                                 </div>
//                             </div>
//                         ))}
//                     </div>
//                 </div>
//             </>
//         )}

//         <div className={style.btn_wrapper}>
//             <button className={style.SportsCareerStart_button2} onClick={handleOpenMore}>
//                 Read <span>{openMore ? "Less" : "More"}</span>
//             </button>
//         </div>
//         </div>
//     )
// }

// export default NewsUpdate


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
import about11 from "../../../assets/about11.png"
import about12 from '../../../assets/about12.svg'
import about13 from '../../../assets/about13.svg'
import about14 from '../../../assets/about14.svg'
import about15 from '../../../assets/about15.svg'
import about16 from '../../../assets/about16.png'
import about171 from '../../../assets/about171.png'
import about18 from '../../../assets/about18.png'
import about20 from '../../../assets/about20.jpg'
import DIPP_certificate from '../../../assets/DIPP_certificate.png'

const NewsUpdate=()=>{
    const [openMore, setOpenMore] = useState(false);
    const NewsUpdateData={
        event:'News Update',
        header:'CoLLearn raises investments from big names in the Indian Cricket Team',
        topic:'Funds will be used for scaling the business and adding new courses',
        butonname:'Read Article',
        introimg:Newsperson,
    }
    
    // Custom styles for the links and text truncation
    const linkStyle = {
        textDecoration: 'none',
        color: 'inherit'
    };
    
    // Style for limiting text to 2 lines with ellipsis
    // const twoLineTextStyle = {
    //     display: '-webkit-box',
    //     WebkitLineClamp: 2,
    //     WebkitBoxOrient: 'vertical',
    //     overflow: 'hidden',
    //     textOverflow: 'ellipsis',
    //     margin: 0
    // };
    
    // Reordered news data with links
    const RecentNews=[
        {
            img: about1,
            news: 'NSDC Academy, in partnership with CoLLearn and Shikhar Dhawan`s Da One Sports, proudly launches the Cricket Coach Education Program!',
            link: 'https://www.linkedin.com/posts/nsdc-academy_launch-of-cricket-coach-education-program-activity-7275030171823300609-Lkj4?utm_source=share&utm_medium=member_desktop'
        },
        {
            img: News1,
            news: 'Sports-ed platform CoLLearn bags top prize at Pitchbook Competition',
            link: 'https://thebridge.in/sports-market/gujarat-sports-startup-conclave-sports-ed-platform-collearn-10-lacs-pitchbook-competition-45163'
        },
        {
            img: about2,
            news: 'We announce our collaboration with ‍IITM Pravartak Technologies Foundation',
            link: 'https://www.linkedin.com/posts/%E2%80%8Diitm-pravartak-technologies-foundation-org_iitmpravartak-collearn-sportsmanagement-activity-7280901724381356032-XHBb?utm_source=share&utm_medium=member_desktop'
        },
        {
            img: about33,
            news: 'Infosys Springboard, in collaboration with CoLLearn, presents an exciting Internship in the Sports Domain!',
            link: 'https://www.linkedin.com/posts/infosys-springboard_sportsinternship-sportstech-infosysspringboard-activity-7282370518643589120-caiu?utm_source=share&utm_medium=member_desktop'
        },
    ]
    
    const RecentNews2=[
        {
            img: about20,
            news: 'Accelerating women-led startups in their growth journeys',
            link: 'https://blog.google/intl/en-in/accelerating-women-led-startups-in-their-growth-journeys/'
        },
        {
            img: News2,
            news: 'Srishty Jain makes teaching and learning skills special',
            link: 'https://www.herzindagi.com/hindi/inspiration/herzindagi-womenpreneur-awards-2023-srishty-jain-founder-of-collearn-education-article-223774'
        },
        {
            img: about18,
            news: 'Collearn Fosters A Partnership With Australias Officiating Collective',
            link: 'https://cricketgraph.com/collearn-fosters-a-partnership-with-australias-officiating-collective/'
        },
        {
            img: about171,
            news: 'Google concludes first cohort of Indian women founder accelerator',
            link: 'https://yourstory.com/2023/03/google-announces-first-cohort-women-founders-india'
        },
    ]

    const RecentNews3=[
        {
            img: about11,
            news: 'Google to nurture 20 startups by Indian women founders',
            link: 'https://www.zeebiz.com/small-business/news-google-to-nurture-20-startups-by-indian-women-founders-201608'
        },
        {
            img: about7,
            news: 'Google To Empower 20 Women-Founded Startups',
            link: 'https://www.entrepreneur.com/en-in/news-and-trends/google-to-empower-20-women-founded-startups/436535'
        },
        {
            // img: about16,
            img: about12,
            news: 'First cohort of Google for Startups Accelerator for Indian female founders concludes',
            link: 'https://economictimes.indiatimes.com/tech/startups/first-cohort-of-google-for-startups-accelerator-for-indian-women-founders-concludes/articleshow/98482691.cms?from=mdr'
        },
        {
            img: about10,
            news: 'Google, Amazon ramp up start-up accelerator programmes for India\'s women founders',
            link: 'https://www.businesstoday.in/latest/corporate/story/google-amazon-ramp-up-start-up-accelerator-programmes-for-indias-women-founders-372618-2023-03-08'
        },
    ]

    // const RecentNews4=[
    //     {
    //         img: about9,
    //         news: 'Google India announces the first 20 women-led startups for its incubator',
    //         // link: '#'
    //     },
    //     {
    //         img: about13,
    //         news: 'Google wraps up first batch of accelerator program for female entrepreneurs',
    //         // link: '#'
    //     },
    //     {
    //         img: about12,
    //         news: 'Meet The 20 Indian Startups In Google\'s Accelerator For Women-Led Startups',
    //         // link: '#'
    //     },
    //     {
    //         img: about14,
    //         news: 'Ed-Tech Platform CoLLearn Joins Hand with Officiating Collective',
    //         // link: '#'
    //     },
    // ]
    
    // const RecentNews5=[
    //     {
    //         img: about15,
    //         news: 'CoLLearn partners with Officiating Collective',
    //         // link: '#'
    //     },
    // ]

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
                    <img className={style.certificate_img} src={DIPP_certificate} alt="" />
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
                            <a href={data.link} target="_blank" rel="noopener noreferrer" style={linkStyle}>
                                <p >{data.news}</p>
                            </a>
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
                            <a href={data.link} target="_blank" rel="noopener noreferrer" style={linkStyle}>
                                <p >{data.news}</p>
                            </a>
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
                                    <a href={data.link} target="_blank" rel="noopener noreferrer" style={linkStyle}>
                                        <p >{data.news}</p>
                                    </a>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>

                {/* <div className={style.NewsUpdate_Cards_parent}>
                    <div className={style.NewsUpdate_Cards}>
                        {RecentNews4.map((data, index) => ( 
                            <div className={style.NewsUpdate_Card} key={index}> 
                                <div className={style.NewsUpdate_Card_Pic}>
                                    <img src={data.img} loading='lazy' alt='News_Image'/>
                                </div>
                                <div className={style.NewsUpdate_Card_News} >
                                    <a href={data.link} target="_blank" rel="noopener noreferrer" style={linkStyle}>
                                        <p >{data.news}</p>
                                    </a>
                                </div>
                            </div>
                        ))}
                    </div>
                </div> */}
        
                {/* <div className={style.NewsUpdate_Cards_parent}>
                    <div className={style.NewsUpdate_Cards}>
                        {RecentNews5.map((data, index) => ( 
                            <div className={style.NewsUpdate_Card} key={index}> 
                                <div className={style.NewsUpdate_Card_Pic}>
                                    <img src={data.img} loading='lazy' alt='News_Image'/>
                                </div>
                                <div className={style.NewsUpdate_Card_News} >
                                    <a href={data.link} target="_blank" rel="noopener noreferrer" style={linkStyle}>
                                        <p >{data.news}</p>
                                    </a>
                                </div>
                            </div>
                        ))}
                    </div>
                </div> */}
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