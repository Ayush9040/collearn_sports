import style from './index.module.css';
import {Harsha_bhogle} from '../../../images/images';
import Live_web from '../../../assets/Live_web.png'
const LiveWebinarIntro=(props)=>{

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
        <div className={style.LiveWebinarIntro_Layout}>
            <div className={style.LiveWebinarIntro}>
                <div className={style.LiveWebinarIntro_body}>
                    <p className={style.LiveWebinarIntro_live}><span></span>{props.event}</p>
                    <h4>{props.header}</h4>
                    <p className={style.LiveWebinarIntro_topic}>{props.topic}</p>
                    <button className={`${style.live_btn} npfWidget-fa8d07853144ca84bf26c589c41b9a9f`} onClick={addClassToButton}>{props.butonname}</button>
                </div>
                <div className={style.LiveWebinarIntro_image}>
                <button className={`${style.live_btn_2} npfWidget-fa8d07853144ca84bf26c589c41b9a9f`} onClick={addClassToButton}>{props.butonname}</button>
                    <img src={props.introimg} alt='Harsha_bhogle' loading='lazy'/>
                    {/* <div className={style.LiveWebinarIntro_mob_image}>
                    <img src={props.introimg} alt='Harsha_bhogle' loading='lazy'/>
                    </div> */}
                </div>
            </div>
        </div>
    )
}

export default LiveWebinarIntro;