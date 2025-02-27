import Partners from "../../component/sportsjournalism/Partners/partners";

import AchievementCard from "../../component/sportsjournalism/CourseHighlights/CourseHighlights";
import GuidedLearning from "../../component/sportsjournalism/GuidedLearning/GuidedLearning";
import CertificateSection from "../../component/sportsjournalism/certificate/CertificateSection";
import Content1 from "../../component/sportsjournalism/content/content";
import HeroSection1 from "../../component/sportsjournalism/Herosection/HeroSection";
// import LiveSessions1 from "../../component/sportsjournalism/LiveSection/LiveSection";
import AnalyticsHero1 from "../../component/sportsjournalism/AnalyticsHero/AnalyticsHero";
import TestimonialsCarousel2 from "../../component/sportsjournalism/Testimonial/TestimonialCarousal";
import FAQAccordion1 from "../../component/sportsjournalism/FAQ/FaqAccordian";
import NeedMoreHelp1 from "../../component/sportsjournalism/Help/NeedMoreHelp";
import Curriculum from "../../component/sportsjournalism/Curriculum/Curriculum";
import AluminiSlider1 from "../../component/sportsjournalism/Alumini/AluminiSlider";
import MentorsCarousel from "../../component/sportsjournalism/mentors/MentorsCarousel";
import { useEffect } from "react";
import WhereAreTheyNow from "../../component/sportsjournalism/WhereAreTheyNow/WhereAreTheyNow";

const SportsJournalism = () => {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <>
      <AnalyticsHero1 />
      <Partners />
      <AchievementCard />
      <WhereAreTheyNow />
      {/* <AluminiSlider1/>  */}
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

export default SportsJournalism;
