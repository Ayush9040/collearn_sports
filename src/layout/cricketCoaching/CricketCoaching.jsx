import Partners from "../../component/cricketCoaching/Partners/partners"
import AchievementCard from "../../component/cricketCoaching/CourseHighlights/CourseHighlights"
import GuidedLearning from "../../component/cricketCoaching/GuidedLearning/GuidedLearning"
import CertificateSection from "../../component/cricketCoaching/certificate/CertificateSection"
import Content1 from "../../component/cricketCoaching/content/content"
import HeroSection1 from "../../component/cricketCoaching/Herosection/HeroSection"
//import LiveSessions1 from "../../component/cricketCoaching/LiveSection/LiveSection"

import AnalyticsHero1 from "../../component/cricketCoaching/AnalyticsHero/AnalyticsHero"
import TestimonialsCarousel2 from "../../component/cricketCoaching/Testimonial/TestimonialCarousal"
import FAQAccordion1 from "../../component/cricketCoaching/FAQ/FaqAccordian"
import NeedMoreHelp1 from "../../component/cricketCoaching/Help/NeedMoreHelp"
import Curriculum from "../../component/cricketCoaching/Curriculum/Curriculum"
import AluminiSlider1 from "../../component/cricketCoaching/Alumini/AluminiSlider"
import MentorsCarousel from "../../component/cricketCoaching/mentors/MentorsCarousel"
import WhereAreTheyNow from "../../component/cricketCoaching/WhereAreTheyNow/WhereAreTheyNow"
import { useEffect } from "react"




const CricketCoaching = () => {

  useEffect(()=>{
      window.scrollTo(0, 0);
    },[])

  return (
   <>
     <AnalyticsHero1/>
    <Partners/>
  <AchievementCard/> 
  <WhereAreTheyNow/>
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

export default CricketCoaching