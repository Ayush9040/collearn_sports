import Partners from "../../component/sportsManagement/Partners/partners"

import AchievementCard from "../../component/sportsManagement/CourseHighlights/CourseHighlights"
import GuidedLearning from "../../component/sportsManagement/GuidedLearning/GuidedLearning"
import CertificateSection from "../../component/sportsManagement/certificate/CertificateSection"
import Content1 from "../../component/sportsManagement/content/content"
import HeroSection1 from "../../component/sportsManagement/Herosection/HeroSection"
// import LiveSessions1 from "../../component/sportsManagement/LiveSection/LiveSection"
import AnalyticsHero1 from "../../component/sportsManagement/AnalyticsHero/AnalyticsHero"
import TestimonialsCarousel2 from "../../component/sportsManagement/Testimonial/TestimonialCarousal"
import FAQAccordion1 from "../../component/sportsManagement/FAQ/FaqAccordian"
import NeedMoreHelp1 from "../../component/sportsManagement/Help/NeedMoreHelp"
import Curriculum from "../../component/sportsManagement/Curriculum/Curriculum"
import AluminiSlider1 from "../../component/sportsManagement/Alumini/AluminiSlider"
import MentorsCarousel from "../../component/sportsManagement/mentors/MentorsCarousel"
import { useEffect } from "react"
import WhereAreTheyNow from "../../component/sportsManagement/WhereAreTheyNow/WhereAreTheyNow"
import AlumniWorkAreas from '../../component/sportsManagement/alumniWorkAreas/alumniWorkAreas';




const SportsManagement = () => {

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

export default SportsManagement;