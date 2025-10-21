// import style from './index.module.css'

// const HeroSection1 = () => {

//   const addClassToButton = () => {
//             const button = document.querySelector(`.${style.btn_secondary}`); 
        
//             let npfWfa8d07853144ca84bf26c589c41b9a9f = new NpfWidgetsInit({
//               widgetId: "fa8d07853144ca84bf26c589c41b9a9f", // Ensure this matches your widget ID
//               baseurl: "widgets.in6.nopaperforms.com", // Ensure this matches the correct server
//               formTitle: "Enquiry Form", // Title of the form
//               titleColor: "#17a43b", // Title color
//               backgroundColor: "#ddd", // Background color
//               iframeHeight: "461px", // IFrame height
//               buttonbgColor: "#4c79dc", // Button background color
//               buttonTextColor: "#FFF", // Button text color
//               //referrer: "http://localhost:8000" // Update to match your domain or localhost URL
//           });
        
//           var s=document.createElement("script"); 
//         s.type="text/javascript"; s.async=true; s.src="https://widgets.in6.nopaperforms.com/emwgts.js"; 
//         document.body.appendChild(s); 
            
//             // Select the button using its class
//             // if (button) {
//             //   button.classList.add("npfWidget-fa8d07853144ca84bf26c589c41b9a9f"); // Add the specified class
//             //   button.setAttribute("type", "button");
//             //   console.log("Class 'npfWidget-fa8d07853144ca84bf26c589c41b9a9f' added to button.");
//             // } else {
//             //   console.error("Button not found.");
//             // }
//           };

//   return (
//     <div className={style.fullhero_content}>
//       <div className={style.hero_content1}>
//           <h1 className={style.hero_title}>Take the First Step Toward Your Sports Career</h1>
//           <p className={style.hero_description}>
//           Ready to transform your passion for sports into a successful career? Join our expert-led
//           courses and gain the skills you need to excel in the sports industry. Start your journey
//           today!
//           </p>
//         <div className={style.hero_buttons}>
//           <button className={style.btn_primary}>Get Started!</button>
//           <button className={`${style.btn_secondary} npfWidget-fa8d07853144ca84bf26c589c41b9a9f`} onClick={addClassToButton}>Talk to a counselor</button>
//         </div>
//       </div>
//       </div>
//   );
// };

// export default HeroSection1;



// import style from './index.module.css';

// const HeroSection1 = () => {

//   const addClassToButton = () => {
//     const button = document.querySelector(`.${style.btn_secondary}`);
    
//     let npfWfa8d07853144ca84bf26c589c41b9a9f = new NpfWidgetsInit({
//       widgetId: "fa8d07853144ca84bf26c589c41b9a9f", 
//       baseurl: "widgets.in6.nopaperforms.com", 
//       formTitle: "Enquiry Form",
//       titleColor: "#17a43b",
//       backgroundColor: "#ddd",
//       iframeHeight: "461px",
//       buttonbgColor: "#4c79dc",
//       buttonTextColor: "#FFF",
//     });

//     var s = document.createElement("script");
//     s.type = "text/javascript";
//     s.async = true;
//     s.src = "https://widgets.in6.nopaperforms.com/emwgts.js"; 
//     document.body.appendChild(s);
//   };

//   return (
//     <div className={style.fullhero_content}>
//       <div className={style.hero_content1}>
//         <h1 className={style.hero_title}>Take the First Step Toward Your Sports Career</h1>
//         <p className={style.hero_description}>
//           Ready to transform your passion for sports into a successful career? Join our expert-led
//           courses and gain the skills you need to excel in the sports industry. Start your journey
//           today!
//         </p>
//         <div className={style.hero_buttons}>
//           <button className={style.btn_primary}>Get Started!</button>
//           <button 
//             className={`${style.btn_secondary} npfWidget-fa8d07853144ca84bf26c589c41b9a9f`} 
//             onClick={addClassToButton}
//           >
//             Talk to a counselor
//           </button>
//         </div>
//       </div>
//     </div>
//   );
// };

// export default HeroSection1;

import style from './index.module.css';

const HeroSection1 = () => {
  const addClassToButton = () => {
    // Initialize widget configuration
    let npfWfa8d07853144ca84bf26c589c41b9a9f = new NpfWidgetsInit({
      widgetId: "fa8d07853144ca84bf26c589c41b9a9f",
      baseurl: "widgets.in6.nopaperforms.com",
      formTitle: "Enquiry Form",
      titleColor: "#17a43b",
      backgroundColor: "#ddd",
      iframeHeight: "461px",
      buttonbgColor: "#4c79dc",
      buttonTextColor: "#FFF"
    });

    // Load widget script
    var s = document.createElement("script");
    s.type = "text/javascript";
    s.async = true;
    s.src = "https://widgets.in6.nopaperforms.com/emwgts.js";
    document.body.appendChild(s);

    window.dataLayer = window.dataLayer || [];
  window.dataLayer.push({
    event: "Generate Lead", 
    lead_source: "Jio star",
  });
  };

  return (
    <div className={style.fullhero_content}>
      <div className={style.hero_content1}>
        <h1 className={style.hero_title}>
          Take the <span style={{ color: 'var(--Amber)' }}>First Step</span> Toward Your{' '}
          <span style={{ color: 'var(--Sapphire-Blue)' }}>Sports Career</span>
        </h1>
        
        <p className={style.hero_description}>
          Ready to transform your passion for sports into a successful career? 
          Join our expert-led courses and gain the skills you need to excel in 
          the sports industry. Start your journey today!
        </p>

        <div className={style.hero_buttons}>
          <button 
            className={`${style.btn_primary} npfWidget-fa8d07853144ca84bf26c589c41b9a9f`}
            onClick={addClassToButton}
          >
            Get Started!
          </button>
          
          <button 
            className={`${style.btn_secondary} npfWidget-fa8d07853144ca84bf26c589c41b9a9f`}
            onClick={addClassToButton}
          >
            Talk to a counselor
          </button>
        </div>
      </div>
    </div>
  );
};

export default HeroSection1;
