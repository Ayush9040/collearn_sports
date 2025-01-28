import style from './index.module.css'
import icons from '../../../icons/icons'
import {XSymbol} from '../../../images/images';

const Footer=()=>{
    return(
        <>
             <div className={style.CollearnFooter_container}>
                <div className={style.CollearnFooter_detail}>
                    <h4>About Us</h4>
                    <p>At CoLLearn, we believe in empowering everyone in our community to quench their curiosity and transform their learning into a passport for their future.
                     Our highly curated courses are designed and delivered live by industry experts in an interactive manner.</p>
                     <div className={style.CollearnFooter_media}><span className={style.linkedin}>{icons.LinkedInIcon}</span><img src={XSymbol}alt='Vector'></img>
                     <span className={style.FacebookIcon}>{icons.FacebookIcon}</span>{icons.InstaIconComponent}</div>
                </div>
                <div className={style.CollearnFooter_detail}>
                    <h4 >Contact Us</h4>
                    <div className={style.CollearnFooter_location}><span className={style.Icon}>{icons.LocationIcon}</span><p>Nextcoworks 3800/20/4, Axis Praha<br></br> Bilekahalli Village, Begur Hobli, Bangalore <br></br>South - 560076</p></div>
                    <p><span className={style.Icon}>{icons.PhoneIcon}</span>+91 9880280424 / +91 9108981949</p>
               
                    <p><span className={style.Icon}>{icons.MailIcon}</span>learn@thecollearn.com</p>

                </div>
                <div className={style.CollearnFooter_detail}>
                    <h4>Quick links</h4>
                    <p>Home</p>
                    <p>About Us</p>
                    <p>Contact Us</p>
                    <p>FAQs</p>
                    <p>Blogs</p>
                </div>
            </div>
            <p className={style.Footer_Copyright}>Copyright © 2024 CoLLearn. All rights reserved</p> 
        </>
    )
}

export default Footer