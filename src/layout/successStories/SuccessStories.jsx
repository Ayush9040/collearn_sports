import Partners from "../../component/successStories/Partners/partners"

import AchievementCard from "../../component/successStories/CourseHighlights/CourseHighlights"
import GuidedLearning from "../../component/successStories/GuidedLearning/GuidedLearning"
import CertificateSection from "../../component/successStories/certificate/CertificateSection"
import Content1 from "../../component/successStories/content/content"
import HeroSection1 from "../../component/successStories/Herosection/HeroSection"
import LiveSessions1 from "../../component/successStories/LiveSection/LiveSection"
import AnalyticsHero1 from "../../component/successStories/AnalyticsHero/AnalyticsHero"
import TestimonialsCarousel2 from "../../component/successStories/Testimonial1/TestimonialCarousal"
import TestimonialsCarousel3 from "../../component/successStories/Testimonial2/TestimonialCarousal"
import TestimonialsCarousel4 from "../../component/successStories/Testimonial3/TestimonialCarousal"
import TestimonialsCarousel5 from "../../component/successStories/Testimonial4/TestimonialCarousal"
// import TestimonialsCarousel6 from "../../component/successStories/Testimonial6/TestimonialCarousal"
// import TestimonialsCarousel7 from "../../component/successStories/Testimonial7/TestimonialCarousal"
// import TestimonialsCarousel8 from "../../component/successStories/Testimonial8/TestimonialCarousal"
// import TestimonialsCarousel9 from "../../component/successStories/Testimonial9/TestimonialCarousal"
// import TestimonialsCarousel10 from "../../component/successStories/Testimonial10/TestimonialCarousal"
// import TestimonialsCarousel11 from "../../component/successStories/Testimonial11/TestimonialCarousal"
import FAQAccordion1 from "../../component/successStories/FAQ/FaqAccordian"
import NeedMoreHelp1 from "../../component/successStories/Help/NeedMoreHelp"
import Curriculum from "../../component/successStories/Curriculum/Curriculum"
import AluminiSlider1 from "../../component/successStories/Alumini/AluminiSlider"
import StoriesOfSuccess1 from '../../component/successStories/storiesOfSuccess1/storiesOfSuccess';
import StoriesOfSuccess2 from '../../component/successStories/storiesOfSuccess2/storiesOfSuccess';
import MentorsCarousel from "../../component/successStories/mentors/MentorsCarousel"
import HeadStories from "../../component/successStories/HeadStories/HeadStories"
import SuccessStoriesCard from '../../component/successStories/SuccessStoriesCard/SuccessStoriesCard'
import SuccessStoriesCard2 from '../../component/successStories/SuccessStoriesCard2/SuccessStoriesCard2'




const SuccessStories = () => {
  return (
   <>
   <HeadStories />
   <StoriesOfSuccess1 />
     {/* <AnalyticsHero1/>
    <Partners/>
  <AchievementCard/> 
   <AluminiSlider1/> 
   <Content1/>
     <Curriculum/>
   <LiveSessions1/>
    <GuidedLearning/>
    <NeedMoreHelp1/>
     <MentorsCarousel/> */}
    <TestimonialsCarousel2/>
    <TestimonialsCarousel3/>
    
    <TestimonialsCarousel5/>
    <StoriesOfSuccess2 />
    <SuccessStoriesCard />
    <SuccessStoriesCard2 />

    
    {/* <TestimonialsCarousel4/> */}
    {/* <TestimonialsCarousel6/>
    <TestimonialsCarousel7/>
    <TestimonialsCarousel8 />
    <TestimonialsCarousel9 />
    <TestimonialsCarousel10 />
    <TestimonialsCarousel11 /> */}
    {/* <CertificateSection/>
   <FAQAccordion1/> */}
   <HeroSection1/> 
   
   </>
  )
}

export default SuccessStories