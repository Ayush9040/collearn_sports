import { useState } from "react";
import styles from "./index.module.css";
import upponarrow from "../../../assets/uppon_arrow.svg";
import downarrow from "../../../assets/down_arrow.svg";

const faqData = [
  {
    question: "Who is this program designed for?",
    answer:
      "This program is designed for every sports enthusiast and also people who wish to transition or switch their career into sports commentary or broadcasting and for  Sports Commentators, Presenters, Hosts, Anchors, YouTubers, Podcasters etc who want to learn the art of commentary.",
  },
  {
    question: "Will this course be live or pre-recorded?",
    answer: "It is a completely LIVE online course.",
  },
  {
    question: "Will the recordings of the sessions/classes be shared?",
    answer:
      "In case you miss any live session, the recording of the session will be provided (non-downloadable).",
  },
  {
    question:
      "Are there any prerequisites, technical or otherwise, to attend the course?",
    answer:
      "Passion for sports is a must, and then a smart device with internet would be enough.",
  },
  {
    question: "Would my doubts be addressed in the class?",
    answer:
      "Yes, all your doubts would be addressed during the classes. Post the classes, it can be addressed during the mentorship period through the community group.",
  },
  {
    question:
      "What does the program offer in terms of instruction?",
    answer:
      "Our program includes over 6 weeks of LIVE-Online Classes conducted by an experienced Sports Commentator. You will receive in-depth training on the intricacies of sports commentary and then 6 months of mentorship cum support.",
  },
  {
    question:
      "I have registered for the course but I haven’t received any confirmation message. What should I do?",
    answer:
      "No worries, please WhatsApp us your query at +91-9108981949 or email us at learn@collearnsports.com and we will get in touch with you.",
  },
  {
    question:
      "What is the duration of the mentorship program?",
    answer:
      "The mentorship program extends across six months. This will start after the live classes under the guidance of our expert. You will get an assignments or commentary gigs with leading sports companies like SportVot, SportsKPI etc. We will help you build a strong body of work, enhance your portfolio, and increase your visibility. Our guidance will refine your skills, showcase your expertise, and elevate your professional presence. We will also arrange one-on-one discussions with the mentors.",
  },
  {
    question: "What exams will I be prepared for during the mentorship program?",
    answer: "We will prepare you for various umpiring exams, including those conducted by the District, State Cricket Associations & BCCI in India, as well as international exams such as Cricket South Africa Level 1, 2, and 3 umpiring exams. Our goal is to equip you with the knowledge and skills needed to excel in umpiring at various levels."
  },
  {
    question:
      "  Is there a community or network of commentators I can be a part of?",
    answer:
      "Yes, as a participant in our program, you will become a part of a vibrant community of sports commentary professionals and aspirants.",
  },
  {
    question:
      "When do the classes start, and what is the schedule?",
    answer:
      "Dates change with every new batch. You can expect classes on Mondays & Fridays, timing of the classes will be 08:00 pm to 10:00 pm [IST].(*Schedule is subject to change in case of inevitable circumstances). Please email us at learn@collearnsports.com or WhatsApp us at +919108981949 for further queries.",
  },
  {
    question:
      "How do I enroll in the program, and what are the prerequisites?",
    answer:
      "To enroll in our program, you have to clear an assessment test. In the event of your selection, our team will inform you of the further process. ",
  },
  {
    question:
      "Is this program recognized or certified?",
    answer:
      "Yes, we do provide certificates in collaboration with NSDC and CoLLearn and our program provides you with the training and preparation needed to excel in sports commentary.",
  },
  {
    question:
      "Are there any scholarships available",
    answer:
      "Yes, we have scholarships based on your performance in the selection process. We also offer flexible payment options in the form of EMIs.",
  },
  {
    question:
      "What should I expect after completing this program and mentorship?",
    answer:
      "After successfully completing our program and mentorship program, you will be able to kicakstart your commentary journey. You will have the knowledge, practical experience, and a supportive network to launch your sports commentary career.",
  },
];
const FAQAccordion1 = () => {
  const [activeIndexes, setActiveIndexes] = useState([]);

  const toggleFAQ = (index) => {
    setActiveIndexes((prev) =>
      prev.includes(index) ? prev.filter((i) => i !== index) : [...prev, index]
    );
  };

  return (
    <div className={styles.fullcontainer}>
      <div className={styles.container}>
        <h2 className={styles.subtitle}>FAQs</h2>
        <h2 className={styles.title}>Frequently Asked Questions</h2>
        <div className={styles.faqWrapper}>
          {faqData.map((faq, index) => (
            <div key={index} className={styles.faqItem}>
              <div className={styles.question} onClick={() => toggleFAQ(index)}>
                <span>{faq.question}</span>
                <span className={styles.icon}>
                  <img
                    src={activeIndexes.includes(index) ? upponarrow : downarrow}
                    alt="arrow"
                    className={styles.arrow_icon}
                  />
                </span>
              </div>
              {activeIndexes.includes(index) && (
                <div className={styles.answer}>{faq.answer}</div>
              )}
              <hr className={styles.divider} />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default FAQAccordion1;
