import Partners from "../../component/course/Partners/partners"
import AchievementCard from "../../component/course/CourseHighlights/CourseHighlights"
import GuidedLearning from "../../component/course/GuidedLearning/GuidedLearning"
import CertificateSection from "../../component/course/certificate/CertificateSection"
import Content1 from "../../component/course/content/content"
import HeroSection1 from "../../component/course/Herosection/HeroSection"
// import LiveSessions1 from "../../component/course/LiveSection/LiveSection"

import AnalyticsHero1 from "../../component/course/AnalyticsHero/AnalyticsHero"
import TestimonialsCarousel2 from "../../component/course/Testimonial/TestimonialCarousal"
import FAQAccordion1 from "../../component/course/FAQ/FaqAccordian"
import NeedMoreHelp1 from "../../component/course/Help/NeedMoreHelp"
import Curriculum from "../../component/course/Curriculum/Curriculum"
import AluminiSlider1 from "../../component/course/Alumini/AluminiSlider"
import MentorsCarousel from "../../component/course/mentors/MentorsCarousel"
import WhereAreTheyNow from "../../component/course/WhereAreTheyNow/WhereAreTheyNow"
import { useEffect } from "react"




const CourseLayout = () => {

  useEffect(()=>{
    window.scrollTo(0, 0);
  },[])

  return (
   <>
     <AnalyticsHero1/>
    <Partners/>
  <AchievementCard/> 
   {/* <AluminiSlider1/>  */}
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

export default CourseLayout