
import Partners from "../../component/sportsCommentary/Partners/partners"

// import AchievementCard from "../../component/sportsCommentary/CourseHighlights/CourseHighlights"
// import GuidedLearning from "../../component/sportsCommentary/GuidedLearning/GuidedLearning"
// import CertificateSection from "../../component/sportsCommentary/certificate/CertificateSection"
// import Content1 from "../../component/sportsCommentary/content/content"
// import HeroSection1 from "../../component/sportsCommentary/Herosection/HeroSection"
// import LiveSessions1 from "../../component/sportsCommentary/LiveSection/LiveSection"
// import AnalyticsHero1 from "../../component/sportsCommentary/AnalyticsHero/AnalyticsHero"
// import TestimonialsCarousel2 from "../../component/sportsCommentary/Testimonial/TestimonialCarousal"
// import FAQAccordion1 from "../../component/sportsCommentary/FAQ/FaqAccordian"
// import NeedMoreHelp1 from "../../component/sportsCommentary/Help/NeedMoreHelp"
// import Curriculum from "../../component/sportsCommentary/Curriculum/Curriculum"
// import AluminiSlider1 from "../../component/sportsCommentary/Alumini/AluminiSlider"
// import MentorsCarousel from "../../component/sportsCommentary/mentors/MentorsCarousel"
// import WhereAreTheyNow from "../../component/sportsCommentary/WhereAreTheyNow/WhereAreTheyNow"


import { useEffect } from "react"




import AchievementCard from "../../component/sportsCommentary/CourseHighlights/CourseHighlights";
import GuidedLearning from "../../component/sportsCommentary/GuidedLearning/GuidedLearning";
import CertificateSection from "../../component/sportsCommentary/certificate/CertificateSection";
import Content1 from "../../component/sportsCommentary/content/content";
import HeroSection1 from "../../component/sportsCommentary/Herosection/HeroSection";
// import LiveSessions1 from "../../component/sportsCommentary/LiveSection/LiveSection";
import AnalyticsHero1 from "../../component/sportsCommentary/AnalyticsHero/AnalyticsHero";
import TestimonialsCarousel2 from "../../component/sportsCommentary/Testimonial/TestimonialCarousal";
import FAQAccordion1 from "../../component/sportsCommentary/FAQ/FaqAccordian";
import NeedMoreHelp1 from "../../component/sportsCommentary/Help/NeedMoreHelp";
import Curriculum from "../../component/sportsCommentary/Curriculum/Curriculum";
import AluminiSlider1 from "../../component/sportsCommentary/Alumini/AluminiSlider";
import MentorsCarousel from "../../component/sportsCommentary/mentors/MentorsCarousel";
import WhereAreTheyNow from "../../component/sportsCommentary/WhereAreTheyNow/WhereAreTheyNow";

const SportsCommentary = () => {

  useEffect(()=>{
      window.scrollTo(0, 0);
    },[])

  return (
    <>
      <AnalyticsHero1 />
      <Partners />
      <AchievementCard />
      {/* <AluminiSlider1/>  */}
      <WhereAreTheyNow />
      <Content1 />
      <Curriculum />
      {/* <LiveSessions1 /> */}
      <GuidedLearning />
      <NeedMoreHelp1 />
      <div id="ourmentors">
        <MentorsCarousel />
      </div>
      <TestimonialsCarousel2 />
      <CertificateSection />
      <FAQAccordion1 />
      <HeroSection1 />
    </>
  );
};

export default SportsCommentary;
