import style from './index.module.css'
import {Collearn_Short_Logo} from '../../../images/images';
import React, { useState, useEffect } from 'react';
const ProgramSlider=(props)=>{
    const [screenSize, setScreenSize] = useState(window.innerWidth);

     useEffect(() => { 
        const handleResize = () => {
            setScreenSize(window.innerWidth);
       }
        window.addEventListener('resize', handleResize); 
    }, []);
    return(
    <div className={style.ProgramSlider} >
        <div className={style.ProgramSlider_programbrief}>
                {/* <h1>Transform Your <span className={style.ProgramSlider_passion}>Passion</span> for Sports into 
                a <span className={style.ProgramSlider_win_career}>Winning Career</span></h1> */}
                <h1>Meet the Experts Shaping Your Future</h1>

                {/* <p><span>Learn:</span> Courses led by experts with real-world sports experience.</p>
                <p><span>Develop:</span> Develop expertise in what you need for a sports career.</p>
                <p><span>Succeed:</span> Join a network of like-minded sports enthusiasts. </p> */}
                <p>Learn from the best in the industry. Our mentors are seasoned professionals with extensive experience in their courses, dedicated to guiding you every step of the way.</p>
                <div className={style.ProgramSlider_Button_container}>
                <button className={style.explorebutton}>Explore Courses</button>
                <button className={style.BookSeatButton}>Learn More</button>
                </div>
        </div>
        <div className={style.ProgramSlider_instructor}>
        <img
                  className={style.mentorImage}
                  src={props.img}
                  alt=""
                />  
            {/* <div className={style.ProgramSlider_background}>
            <img src={props.backgroundimg} loading='lazy' alt='backgroundimg' style={{width: '100%'}}  />

            </div>
                <img src={props.img}  loading='lazy' alt="pic" 
                style={screenSize > 720 ? { width:props?.imgwidth || '100%', height: props?.imgheight || 'auto', left: props?.left } : { width:'fit-content',height: '317px', overflow: 'hidden' } }
                 className={style.ProgramSlider_imgOfInstructor} />
                <div className={style.ProgramSlider_card}>
                    <h3>{props.name}</h3>
                    <h5>{props.role}</h5>
                    <img src={props.instituteimg} loading='lazy' alt={props.institutename} className={style.ProgramSliderCard_img} /> 
                    <p>{props.position}</p>
                </div>
                <div  className={style.cologo_in_card}>
                    <img src={Collearn_Short_Logo} loading='lazy' alt='logo'></img>
                    <p>CoLLearn Alumni</p>
                </div> */}
        </div>
    </div>
    )
}

export default ProgramSlider