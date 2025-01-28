import Partners from "../../component/mentor/Partners/partners"
import AchievementCard from "../../component/mentor/CourseHighlights/CourseHighlights"
import GuidedLearning from "../../component/mentor/GuidedLearning/GuidedLearning"
import CertificateSection from "../../component/mentor/certificate/CertificateSection"
import Content1 from "../../component/mentor/content/content"
import HeroSection1 from "../../component/mentor/Herosection/HeroSection"
import LiveSessions1 from "../../component/mentor/LiveSection/LiveSection"
import ProgramsOfExperts from "../../component/mentor/programsOfExpert/programsOfExpert"

import AnalyticsHero1 from "../../component/mentor/AnalyticsHero/AnalyticsHero"
import TestimonialsCarousel2 from "../../component/mentor/Testimonial/TestimonialCarousal"
import FAQAccordion1 from "../../component/mentor/FAQ/FaqAccordian"
import NeedMoreHelp1 from "../../component/mentor/Help/NeedMoreHelp"
import Curriculum from "../../component/mentor/Curriculum/Curriculum"
import AluminiSlider1 from "../../component/mentor/Alumini/AluminiSlider"
import MentorsCarousel from "../../component/mentor/mentors/MentorsCarousel"
import HeroSectionSwiper from "../../component/mentor/HeroSectionSwiper/HeroSectionSwiper"




const Mentor = () => {
  return (
   <>
   
   {/* <ProgramsOfExperts/> */}
   <HeroSectionSwiper />
     {/* <AnalyticsHero1/> */}
    {/* <Partners/>
  <AchievementCard/>  */}
   {/* <AluminiSlider1/>  */}
   {/* <Content1/>
     <Curriculum/> */}
   {/* <LiveSessions1/> */}
    {/* <GuidedLearning/>
    <NeedMoreHelp1/> */}
     <MentorsCarousel/>
    {/* <TestimonialsCarousel2/>
    <CertificateSection/>
   <FAQAccordion1/> */}
   <HeroSection1/> 
   
   </>
  )
}

export default Mentor