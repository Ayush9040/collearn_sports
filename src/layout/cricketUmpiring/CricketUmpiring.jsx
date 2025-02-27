import Partners from "../../component/cricketUmpiring/Partners/partners"

import AchievementCard from "../../component/cricketUmpiring/CourseHighlights/CourseHighlights"
import GuidedLearning from "../../component/cricketUmpiring/GuidedLearning/GuidedLearning"
import CertificateSection from "../../component/cricketUmpiring/certificate/CertificateSection"
import Content1 from "../../component/cricketUmpiring/content/content"
import HeroSection1 from "../../component/cricketUmpiring/Herosection/HeroSection"
// import LiveSessions1 from "../../component/cricketUmpiring/LiveSection/LiveSection"
import AnalyticsHero1 from "../../component/cricketUmpiring/AnalyticsHero/AnalyticsHero"
import TestimonialsCarousel2 from "../../component/cricketUmpiring/Testimonial/TestimonialCarousal"
import FAQAccordion1 from "../../component/cricketUmpiring/FAQ/FaqAccordian"
import NeedMoreHelp1 from "../../component/cricketUmpiring/Help/NeedMoreHelp"
import Curriculum from "../../component/cricketUmpiring/Curriculum/Curriculum"
import AluminiSlider1 from "../../component/cricketUmpiring/Alumini/AluminiSlider"
import MentorsCarousel from "../../component/cricketUmpiring/mentors/MentorsCarousel"
import { useEffect } from "react"
import WhereAreTheyNow from "../../component/cricketUmpiring/WhereAreTheyNow/WhereAreTheyNow"




const CricketUmpiring = () => {

  useEffect(()=>{
          window.scrollTo(0, 0);
        },[])

  return (
   <>
     <AnalyticsHero1/>
    <Partners/>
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

export default CricketUmpiring;