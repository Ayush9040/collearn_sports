import Partners from "../../component/event/Partners/partners";

import AchievementCard from "../../component/event/CourseHighlights/CourseHighlights";
import GuidedLearning from "../../component/event/GuidedLearning/GuidedLearning";
import CertificateSection from "../../component/event/certificate/CertificateSection";
import Content1 from "../../component/event/content/content";
import HeroSection1 from "../../component/event/Herosection/HeroSection";
//import LiveSessions1 from "../../component/event/LiveSection/LiveSection";
import AnalyticsHero1 from "../../component/event/AnalyticsHero/AnalyticsHero";
import TestimonialsCarousel2 from "../../component/event/Testimonial/TestimonialCarousal";
import FAQAccordion1 from "../../component/event/FAQ/FaqAccordian";
import NeedMoreHelp1 from "../../component/event/Help/NeedMoreHelp";
import Curriculum from "../../component/event/Curriculum/Curriculum";
import AluminiSlider1 from "../../component/event/Alumini/AluminiSlider";
import MentorsCarousel from "../../component/event/mentors/MentorsCarousel";
import WhereAreTheyNow from "../../component/event/WhereAreTheyNow/WhereAreTheyNow";
import { useEffect } from "react";

const Event = () => {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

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

export default Event;
