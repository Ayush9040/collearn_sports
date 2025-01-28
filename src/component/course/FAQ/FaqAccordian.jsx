import { useState } from "react";
import styles from "./index.module.css";
import upponarrow from "../../../assets/uppon_arrow.svg";
import downarrow from "../../../assets/down_arrow.svg";

const faqData = [
  {
    question: "Who is this program designed for?",
    answer:
      "This program is designed for people who want to evaluate sports analytics as a serious career. They want to know about sports analytics opportunities in India. At the same time, the program is designed in such a way so that you take the first step towards Sports Analytics.",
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
      "Our program includes over 10 weeks of LIVE-Online Classes conducted by an experienced analyst. You'll receive in-depth training on the intricacies of analytics and then 6 months of Mentorship cum Support.",
  },
  {
    question:
      "I have registered for the course but I haven’t received any confirmation message. What should I do?",
    answer:
      "No worries, please WhatsApp us your query at +91-9108981949 or email us at learn@thecollearn.com and we will get in touch with you.",
  },
  {
    question:
      "What is the duration of the mentorship program?",
    answer:
      "The mentorship program spans six months.This will start after the live classes under the guidance of our expert, where he will be sharing internship and job opportunities. You will get a Live-Project with a Netherland-based Sports Analytics company, Ludimos BV. and another Live-Project with Kadamba Technologies, a leading Indian Sports Analytics Company. We will also be guiding you in cracking those interviews. We will be reviewing your work and giving you feedback. We will also be discussing the relevant topics related to sports analytics in general. We will also arrange one-on-one discussions with the mentors.",
  },
  {
    question:
      "Is there a community or network of analysts I can be a part of?",
    answer:
      "Yes, as a participant in our program, you'll become a part of a vibrant community of sports analysts.",
  },
  {
    question:
      "When do the classes start, and what is the schedule?",
    answer:
      "Dates are not fixed yet. You can expect classes on Mondays & Fridays, timing of the classes will be 08:00 pm to 10:00 pm.(*Schedule is subject to change in case of inevitable circumstances)",
  },
  {
    question:
      "How do I enroll in the program, and what are the prerequisites?",
    answer:
      "To enroll in our program, you have to clear the next round of personal interview with a Senior Sport Analyst. In the event of your selection our team will inform you of the further process.",
  },
  {
    question:
      "Is this program recognized or certified?",
    answer:
      "Yes, we do provide Certificate in collaboration with NSDC and collearn and our program provides you with the training and preparation needed to excel in analytics. We offer guidance and mentorship to help you succeed in the sports analytics field.",
  },
  {
    question:
      "Are there any scholarships available?",
    answer:
      "Yes, we provide scholarships based on your performance in the selection process. We also offer flexible payment options in the form of EMIs.",
  },
  {
    question:
      "What should I expect after completing this program and mentorship?",
    answer:
      "After successfully completing our program and mentorship program, you'll be able to kickstart your analytics journey. You'll have the knowledge, practical experience, and a supportive network to launch your sports analytics career.",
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
