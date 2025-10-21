import style from './index.module.css';
import { Outlet } from 'react-router-dom';
import {CollearnLogo} from '../../images/images';
import { NavLink } from 'react-router-dom';
import Footer from '../../component/footer/footer';
import { useNavigate } from 'react-router-dom';
import menu from '../../assets/menu.svg';
import icons from '../../icons/icons';
import { useState, useRef, useEffect } from 'react';
import downarrow from "../../assets/down_arrow.svg";

const CollearnLayout=()=>{
    const navigate=useNavigate();
    const [ShowSidebar,setShowSidebar]=useState(false);
    const [isDropdownOpen, setDropdownOpen] = useState(false);
    // const [isDropdownOpen, setIsDropdownOpen] = useState(false);
    // const dropdownRef = useRef(null);
  const dropdownRef = useRef(null);
    const logoclick=()=>{
        navigate('/')
        setShowSidebar(false)
    }

    

  const toggleDropdown = () => {
    setDropdownOpen(!isDropdownOpen);
  };

  const handleClickOutside = (event) => {
    if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
      setDropdownOpen(false);
    }
  };

  useEffect(() => {
    document.addEventListener('mousedown', handleClickOutside);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, []);

  // const addClass = () => {
  //   const button = document.querySelector(`.${style.BookSeatButton}`); // Select the button using its class
  //   if (button) {
  //     button.classList.add("npfWidget-fa8d07853144ca84bf26c589c41b9a9f"); // Add the specified class
  //     button.setAttribute("type", "button"); // Ensure the button type is set
  //     console.log("Class 'npfWidget-fa8d07853144ca84bf26c589c41b9a9f' added to the button.");
  //   } else {
  //     console.error("Button not found.");
  //   }
  // };

  // // Add the class when DOM is loaded
  // useEffect(() => {
  //   addClass();
  // }, []);

  // const handleButtonClick = () => {
  //   if (typeof window.createNpfWidget === "function") {
  //     // Pass the widget ID to the global function
  //     window.createNpfWidget("fa8d07853144ca84bf26c589c41b9a9f");
  //   } else {
  //     console.error("createNpfWidget function is not available.");
  //   }
  // };

  const addClassToButton = () => {
    const button = document.querySelector(`.${style.BookSeatButton}`); 

    let npfWfa8d07853144ca84bf26c589c41b9a9f = new NpfWidgetsInit({
      widgetId: "fa8d07853144ca84bf26c589c41b9a9f", // Ensure this matches your widget ID
      baseurl: "widgets.in6.nopaperforms.com", // Ensure this matches the correct server
      formTitle: "Enquiry Form", // Title of the form
      titleColor: "#17a43b", // Title color
      backgroundColor: "#ddd", // Background color
      iframeHeight: "461px", // IFrame height
      buttonbgColor: "#4c79dc", // Button background color
      buttonTextColor: "#FFF", // Button text color
      //referrer: "http://localhost:8000" // Update to match your domain or localhost URL
  });

  var s=document.createElement("script"); 
s.type="text/javascript"; s.async=true; s.src="https://widgets.in6.nopaperforms.com/emwgts.js"; 
document.body.appendChild(s); 


window.dataLayer = window.dataLayer || [];
  window.dataLayer.push({
    event: "Generate Lead", 
    lead_source: "Jio star",
  });

  console.log("Event pushed to dataLayer: generate_lead");
    
    // Select the button using its class
    // if (button) {
    //   button.classList.add("npfWidget-fa8d07853144ca84bf26c589c41b9a9f"); // Add the specified class
    //   button.setAttribute("type", "button");
    //   console.log("Class 'npfWidget-fa8d07853144ca84bf26c589c41b9a9f' added to button.");
    // } else {
    //   console.error("Button not found.");
    // }
  };

    return(
        <div className={style.CollearnLayout}>
            <div className={style.CollearnContent}>
                <div className={style.CollearnHeader}>
                    <div className={style.CollearnHeader_nav_container}>
                    <img className={style.CollearnHeader_logo} loading='lazy' src={CollearnLogo} alt='loading' onClick={()=>navigate('/')}/>
                    <p className={style.dropDown_container} ref={dropdownRef} onClick={toggleDropdown}><span className={style.courses_link}>Courses</span>
                    {/* <p 
                className={style.dropDown_container} 
                ref={dropdownRef} 
                onClick={toggleDropdown} 
                onMouseEnter={() => setIsDropdownOpen(true)} 
                onMouseLeave={() => setIsDropdownOpen(false)}
            >
               <span className={style.courses_link}>Courses</span>
                    <span><span className={style.icon}> */}
                  <img
                    src={downarrow}
                    alt="arrow"
                    className={style.arrow_icon}
                  />
                {/* </span></span> */}
                    {isDropdownOpen && (
                    <div className={style.dropdown_content}>
                            <div><a href="/sportsanalytics">Sports Analytics</a></div>
                            <div><a href="/sportsjournalism">Sports Journalism</a></div>
                            <div><a href="/cricketumpiring">Cricket Umpiring</a></div>
                            <div><a href="/cricketCoaching">Cricket Coach Education</a></div>
                            <div><a href="/eventManagement">Sports Event Management</a></div>
                            <div><a href="/sportsCommentary">Sports Commentary</a></div>
                            <div><a href="/socialMedia">Sports Social Media Management</a></div>
                            {/* <div><a href="/sportsManagement">Sports Management</a></div> */}
                            <div><a href="/integrateSportsManagement">Integrated Sports Management</a></div>
                    </div>
                    )}
                    </p>  
                    <NavLink to="/mentor" end className={({ isActive }) => isActive ? style.active : style.notactiveheader}>Mentors</NavLink>  
                    {/* <NavLink to="*" end className={({ isActive }) => isActive ? style.active : style.notactiveheader}>News</NavLink>   */}
                    <NavLink to="/successStories" end className={({ isActive }) => isActive ? style.active : style.notactiveheader}>Success Stories</NavLink>  
                    <NavLink to="/aboutUs" end className={({ isActive }) => isActive ? style.active : style.notactiveheader}>About Us</NavLink>  
                    {/* <NavLink to="/privacy" end className={({ isActive }) => isActive ? style.active : style.notactiveheader}>Privacy Policy</NavLink>   */}
                    </div>

                    <button className={`${style.BookSeatButton} npfWidget-fa8d07853144ca84bf26c589c41b9a9f`} onClick={addClassToButton}>Book Your Seat</button>

                    {/* <button
  type="button"
  class="npfWidget-fa8d07853144ca84bf26c589c41b9a9f"
>
  Book Seat
</button> */}



                    <img src={menu} alt='Menubar' loading='lazy' className={style.menubar} onClick={()=>setShowSidebar(true)}/>
                </div>
                <div>
                {/* <div className="npf_wgts" data-height="460px" data-w="fa8d07853144ca84bf26c589c41b9a9f"></div>
                <button type="button" className="npfWidgetButton npfWidget-fa8d07853144ca84bf26c589c41b9a9f">Enquire Now!</button> */}
                </div>
                {ShowSidebar && 
                   <div className={style.sidebar}>
                   <div className={style.menucross} onClick={()=>setShowSidebar(false)}>{icons.menucross}</div>
                   <img className={style.menuHeader_logo} loading='lazy' src={CollearnLogo} alt='loading' onClick={logoclick}/>
                   <div className={style.sidebar_nav}>
                   {/* <NavLink to="/course" end className={style.active} onClick={()=>setShowSidebar(false)}>Courses</NavLink>   */}
                   <p className={style.dropDown_container} ref={dropdownRef} onClick={toggleDropdown} style={{display: 'block', width: '100%', textAlign: 'end'}}><span style={{color: '#02347D', fontWeight: '700'}} className={style.courses_link}>Courses</span><span><span className={style.icon}>
                  <img
                    src={downarrow}
                    alt="arrow"
                    className={style.arrow_icon}
                  />
                </span></span>
                    {isDropdownOpen && (
                    <div className={style.dropdown_content} style={{justifyContent: 'center', alignItems: 'center'}}>
                            <div><a href="/sportsanalytics">Sports Analytics</a></div>
                            <div><a href="/sportsjournalism">Sports Journalism</a></div>
                            <div><a href="/cricketumpiring">Cricket Umpiring</a></div>
                            <div><a href="/cricketCoaching">Cricket Coach Education</a></div>
                            <div><a href="/eventManagement">Sports Event management</a></div>
                            <div><a href="/sportsCommentary">Sports Commentary</a></div>
                            <div><a href="/socialMedia">Sports Social Media Management</a></div>
                            {/* <div><a href="/sportsManagement">Sports Management</a></div> */}
                            <div><a href="/integrateSportsManagement">Integrated Sports Management</a></div>
                    </div>
                    )}
                    </p> 
                   <NavLink to="/mentor" end onClick={()=>setShowSidebar(false)}>Mentors</NavLink>  
                   {/* <NavLink to="*" end onClick={()=>setShowSidebar(false)}>News</NavLink>   */}
                   <NavLink to="/successStories" end onClick={()=>setShowSidebar(false)}>Success Stories</NavLink>  
                   <NavLink to="/aboutUs" end onClick={()=>setShowSidebar(false)}>About Us</NavLink> 
                   {/* <NavLink to="/privacy" end onClick={()=>setShowSidebar(false)}>Privacy Policy</NavLink>  */}
                   </div>
               </div>
                }
                <div className={style.CollearnContent_body}>
                 <Outlet/>
                </div>
                <div className={style.CollearnFooter}>
                    <Footer/>
                </div>
            </div>
        </div>
    )
}

export default CollearnLayout