import Partners from "../../component/integratedSportsManagement/Partners/partners"

import AchievementCard from "../../component/integratedSportsManagement/CourseHighlights/CourseHighlights"
import GuidedLearning from "../../component/integratedSportsManagement/GuidedLearning/GuidedLearning"
import CertificateSection from "../../component/integratedSportsManagement/certificate/CertificateSection"
import Content1 from "../../component/integratedSportsManagement/content/content"
import HeroSection1 from "../../component/integratedSportsManagement/Herosection/HeroSection"
// import LiveSessions1 from "../../component/sportsManagement/LiveSection/LiveSection"
import AnalyticsHero1 from "../../component/integratedSportsManagement/AnalyticsHero/AnalyticsHero"
import TestimonialsCarousel2 from "../../component/integratedSportsManagement/Testimonial/TestimonialCarousal"
import FAQAccordion1 from "../../component/integratedSportsManagement/FAQ/FaqAccordian"
import NeedMoreHelp1 from "../../component/integratedSportsManagement/Help/NeedMoreHelp"
import Curriculum from "../../component/integratedSportsManagement/Curriculum/Curriculum"
import AluminiSlider1 from "../../component/integratedSportsManagement/Alumini/AluminiSlider"
import MentorsCarousel from "../../component/integratedSportsManagement/mentors/MentorsCarousel"
import { useEffect } from "react"
import WhereAreTheyNow from "../../component/integratedSportsManagement/WhereAreTheyNow/WhereAreTheyNow"
import AlumniWorkAreas from '../../component/integratedSportsManagement/alumniWorkAreas/alumniWorkAreas';




const IntegratedSportsManagement = () => {

  useEffect(()=>{
          window.scrollTo(0, 0);
        },[])

  return (
   <>
     <AnalyticsHero1/>
    {/* <Partners/> */}
    <AlumniWorkAreas />
  <AchievementCard/> 
  <WhereAreTheyNow />
   {/* <AluminiSlider1/>  */}
   <Content1/>
     <Curriculum/>
   {/* <LiveSessions1/> */}
    <GuidedLearning/>
    <NeedMoreHelp1/>
    <div id="ourmentors">
     <MentorsCarousel/>
     </div>
    <TestimonialsCarousel2/>
    <CertificateSection/>
   <FAQAccordion1/> 
   <HeroSection1/>
   
   </>
  )
}

export default IntegratedSportsManagement;