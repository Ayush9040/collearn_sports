import Partners from "../../component/socialMedia/Partners/partners"

import AchievementCard from "../../component/socialMedia/CourseHighlights/CourseHighlights"
import GuidedLearning from "../../component/socialMedia/GuidedLearning/GuidedLearning"
import CertificateSection from "../../component/socialMedia/certificate/CertificateSection"
import Content1 from "../../component/socialMedia/content/content"
import HeroSection1 from "../../component/socialMedia/Herosection/HeroSection"
// import LiveSessions1 from "../../component/socialMedia/LiveSection/LiveSection"
import AnalyticsHero1 from "../../component/socialMedia/AnalyticsHero/AnalyticsHero"
import TestimonialsCarousel2 from "../../component/socialMedia/Testimonial/TestimonialCarousal"
import FAQAccordion1 from "../../component/socialMedia/FAQ/FaqAccordian"
import NeedMoreHelp1 from "../../component/socialMedia/Help/NeedMoreHelp"
import Curriculum from "../../component/socialMedia/Curriculum/Curriculum"
import AluminiSlider1 from "../../component/socialMedia/Alumini/AluminiSlider"
import MentorsCarousel from "../../component/socialMedia/mentors/MentorsCarousel"
import { useEffect } from "react"
import WhereAreTheyNow from "../../component/socialMedia/WhereAreTheyNow/WhereAreTheyNow"




const Media = () => {

  useEffect(()=>{
      window.scrollTo(0, 0);
    },[])

  return (
   <>
     <AnalyticsHero1/>
    <Partners/>
  <AchievementCard/> 
   {/* <AluminiSlider1/> */}
   <WhereAreTheyNow /> 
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

export default Media