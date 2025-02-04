import style from './index.module.css';
import { Swiper, SwiperSlide } from 'swiper/react';
import { A11y } from 'swiper/modules';
import 'swiper/css';
import 'swiper/css/navigation';
import 'swiper/css/pagination';
import icons from '../../../icons/icons';
import {
    Paresh_Mahapatra, Gautham, Krupa_Choksi, Kalyaniblankimg, Aniket_Shinde, Sudharshan_Sridharan, Yashraj_Kulkarni, Nitin_Murage, Arvindh_Sukumar,
    Aaniqa_Hemnani, CA_Aneesh_Chitale, Vivek_Tyagi, Sayanta_Sengupta, Anusha_Ramachandran, Kshiteej_Kulkarni, Sayem_Hosen, Bi_quote
} from '../../../images/images'
import React, { useState } from 'react';

const AlumniStoriesOfSuccess = [
    // {img:Paresh_Mahapatra,name:'Paresh Mahapatra ',role:'Sports Analytics',stories:`As someone who has always had a passion for Cricket from childhood, I recently completed a Sports Analytics course with CoLLearn to deepen my understanding of how data and video analysis are transforming the game. The course gave me invaluable insights into how data-driven decisions shape strategies in cricket and other sports.\n I had the privilege of engaging with Gaurav Sundararaman, discussing the critical role Data Analysts play in cricket, and learning the finer details of the job. Additionally, Madan Rajagopal provided an exciting glimpse into the Ludimos app they've developed, which is currently employed by various cricket teams to enhance performance.\nA special thanks to Srishty Jain and the CoLLearn team for making this course accessible and for creating a platform to learn from such incredible professionals. Beyond the learning, I also had the opportunity to connect with a group of talented individuals like Susan DSilva, and Zoshua Colah and at the same time made some great friends, who share the same passion.\nI am excited to take this knowledge forward and enrich my passion for Cricket !!!`},
    { img: Gautham, name: 'Deep Gadhia ', role: 'Sports Analytics', stories: 'I’m delighted to share that I’m starting a new position as an Editorial Analyst at Disney Star and ESPN Cricinfo!   Looking forward to the exciting opportunities ahead and working with the wonderful team.   Would like to thank Gaurav Sundararaman, Srishty Jain and CoLLearn for this opportunity and the constant guidance throughout. Really grateful to them!    ' },
    // {img:Krupa_Choksi,name:'Krupa Choksi ',role:'Cricket Umpiring',stories:`I am thrilled to share that I have successfully completed Cricket Umpiring Certification from CoLLearn.\nThis certification not only marks a significant milestone in my sports career but also fuels my passion for cricket. The knowledge and experience gained will undoubtedly contribute`},
    // {img:Kalyaniblankimg,name:'Yanni (Kalyani)',role:'Sports Journalism',stories:'Just completed a Sports Journalism Program with CoLLearn which was so much fun and loads of learning. Thank you to Sayanta Sengupta Srishty Jain Rica Roy for this excellent program and would definitely recommend it!'},
    // {img:Aniket_Shinde,name:'Aniket Shinde',role:'Sports Analytics',stories:'The last few weeks have been an inspiration and a massive awakening for me as I experienced the use of data and analytics in Sports. Having played competitive cricket, I was curious to know more about the role of analytics in sports.Gaurav Sundararaman, Senior Data Analyst, ESPN along with'},
    // {img:Sudharshan_Sridharan,name:'Sudharshan Sridharan ',role:'Sports Analytics',stories:`Being very much passionate about cricket stats and numbers I decided to do this course to get to know more about the Sports Analytics and its wide range of application in Sports industry.\nThis course gave a clarity of how Sports Industry works and ho`},
    // {img:Yashraj_Kulkarni,name:'Yashraj Kulkarni ',role:'Cricket Umpiring',stories:'I had an absolutely lovely experience of attending and completing the #Cricket #Umpiring Fundamentals online course offered through CoLLearn and taught by sriharsha kuchimanchi. The sessions were well organized over Zoom, thanks to Srishty Jain, CFA, CAIA. It was a pleasure listening to Sriharsha, who'},
    // {img:Nitin_Murage,name:'Nitin Murage ',role:'Cricket Umpiring',stories:`Hi, Everyone !! pleased to informed you that I have successfully completed the Cricket south Africa Level 1 Umpire Examination with 91.71%.\n I\'m really thankfull to sriharsha kuchimanchi, Srishty jain , CFA, CAIA, and CoLLearn to support me reach out there .and also`},
    // {img:Arvindh_Sukumar,name:'Arvindh Sukumar ',role:'Cricket Umpiring',stories:`The umpiring course with CoLLearn mentored by sriharsha kuchimanchi was amazing, actually before taking up this course, I thought umpiring is some boring job when compared to cricket players. But after completion of this courses and the insights given by our mentor sriharsha kuchimanchi, I love`},
    // {img:Aaniqa_Hemnani,name:'Aaniqa Hemnani',role:'Sports Journalism',stories:`I've always loved sports, but as I grew, I discovered another passion: writing. Why not combine two of my favourite things and create a career out of it? This is how I considered pursuing a degree in sports journalism at the university level. This course by CoLLearn was given by someone who is not only a great`},
    // {img:CA_Aneesh_Chitale,name:'CA Aneesh Chitale ',role:'Sports Commentary',stories:`I am an extremely passionate guy when it comes to sports especially cricket and football. I had this thought of somehow trying to enter this industry, when I came across this education management startup CoLLearn managed by Srishty Jain, CFA, CAIA who is its founder and CEO, who were offering a course`},
    // {img:Vivek_Tyagi,name:'Vivek Tyagi',role:'Sports Commentary',stories:`One day I saw a post on LinkedIn about a course on sports broadcasting and commentary from CoLLearn, being a cricket enthusiast myself and knowing how big part commentary play in live sports, my curiosity motivated me to know more nuances about it and I registered myself without a second thought`},
    // {img:Sayanta_Sengupta,name:'Sayanta Sengupta',role:'Sports Commentary',stories:`Completed an insightful, detailed and practical-oriented sports broadcasting course organized by CoLLearn and Roshan Shetty sir. My aim in life is to get into the sports broadcasting industry and there was absolutely no better way I could get an insight and top-class advice than this amazing course. A huge shout`},
    // {img:Anusha_Ramachandran,name:'Anusha Ramachandran ',role:'Sports Journalism',stories:`I am so happy to have completed the Sports journalism course by Snehal Pradhan, conducted by CoLLearn.\nI enjoy talking, writing, reading about sports and used to do it without any guidance. Hence, decided to take up this course & it was a superb decision! The course covered writing, video &`},
    // {img:Kshiteej_Kulkarni,name:'Kshiteej Kulkarni ',role:'Cricket Umpiring',stories:`I Have Cleared The Cricket South Africa Level 1 Umpire's Exam..... \nA Big Thanks To sriharsha kuchimanchi Sir & Srishty Jain, CFA, CAIA Mam, For The Guidence & Team CoLLearn For Providing Golden Platform🙏🏻.....`},
    // {img:Sayem_Hosen,name:'Sayem Hosen ',role:'Sports Analytics',stories:`I am really happy to inform you that I have completed my course on "Analyze and Visualise Cricket using Tableau " .\nI really appreciate CoLLearn Instructor Zoshua Colah to incorporate most of the topics and explain in such an organise...`},

]

const StoriesOfSuccess = () => {

    const [showFullStory, setShowFullStory] = useState(new Array(AlumniStoriesOfSuccess.length).fill(false));

    const toggleShowFull = (index) => {
        setShowFullStory((prev) => {
            const newShowFullStory = [...prev];
            newShowFullStory[index] = !newShowFullStory[index];
            return newShowFullStory;
        });
    };

    const renderStories = (story) => {
        return story.split('\n').map((text, index) =>
        (<React.Fragment key={index}>
            {text} <br /><br />
        </React.Fragment>));
    };

    return (
        <div className={style.StoriesOfSuccess}>
            {/* <h6>Discover the Impact of our Programs</h6>
         <h4>Real Stories, <span style={{color:'var(--Sapphire-Blue)'}}>Real Success</span></h4> */}
            {/* <div className={style.divStyle}></div> */}
            <Swiper
                modules={[A11y]}
                loop={true}
                slidesPerView={1}
                // navigation={{
                //     nextEl: `.${style.swiperButtonNext}`, 
                //     prevEl: `.${style.swiperButtonPrev}`
                // }}
                // speed={1000}
                // pagination={{ 
                //     clickable: true, 
                //     el: `.${style.customPagination}`,
                //     type: 'bullets' }}
                // scrollbar={{ draggable: true }}
                style={{ '--swiper-scrollbar-size': '0px', display: 'none !important' }}
            >
                {AlumniStoriesOfSuccess.map((data, index) => (
                    <SwiperSlide className={style.StoriesOfSuccess_Card} key={index}>
                        <div className={style.Alumni_profile_img}>
                            <img src={data.img} alt='loading' loading='lazy' />
                            <div className={style.Alumni_profile}>
                                <div>
                                    <h5>{data.name}</h5>
                                    <h6>{data.role}</h6>
                                </div>
                                {/* <div className={style.LinkedInIcon}><span>{icons.LinkedInIcon}</span>LinkedIn</div> */}
                                <a
                                    href="https://www.linkedin.com/posts/deep-gadhia_disneystar-espncricinfo-jiostar-activity-7276093797829128192-lu-J?utm_source=share&utm_medium=member_desktop"
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className={style.LinkedInIcon}
                                >
                                    <span>{icons.LinkedInIcon}</span>LinkedIn
                                </a>

                            </div>
                        </div>
                        <div className={style.Alumni_storie}>
                            <img src={Bi_quote} loading='lazy' alt='Bi_Quote' />
                            <p className={showFullStory[index] ? style.ShowFullStorie : ''}>
                                {renderStories(data.stories)}
                            </p>
                            <button
                                className={style.button}
                                onClick={() => toggleShowFull(index)}
                            >
                                {showFullStory[index] ? 'Read Less' : 'Read More'} {icons.ArrowRightIcon}
                            </button>
                        </div>
                    </SwiperSlide>
                ))}
            </Swiper>

            <div className={`${style.buttonArrangment}`}>
                {/* <div className={`${style.buttonSwiper}`}> 
                    <div className={`swiper-button-prev ${style.swiperButtonPrev}`}></div> 
                    <div className={`swiper-button-next ${style.swiperButtonNext}`}></div> 
                </div> */}
            </div>
            {/* <div className={`swiper-pagination ${style.customPagination}`}></div>  */}
        </div>
    )
}

export default StoriesOfSuccess


