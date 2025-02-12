import { useState } from "react";
import styles from "./index.module.css";
import upponarrow from "../../../assets/uppon_arrow.svg";
import downarrow from "../../../assets/down_arrow.svg";

const faqData = [
  {
    question: "Who is this program designed for?",
    answer:
      "This program is designed for individuals looking to explore sports analytics as a serious career. It provides insights into sports analytics opportunities in India while equipping you with the knowledge and skills to kickstart your journey in the field.",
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
      "Our program includes over 10 weeks of LIVE-Online classes conducted by an experienced analyst. You will receive in-depth training on the intricacies of analytics and then 6 months of mentorship cum support.",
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
      "The mentorship program extends across six months. This will start after the live classes under the guidance of our expert, where he will be sharing internship and job opportunities. You will get projects from Netherland-based Sports Analytics company, Ludimos BV. and leading Indian sports analytics company,Kadamba Technologies. We will also provide you with the placement assistance and guide you in cracking those interviews, review your work and give you feedback. We will help you build a strong body of work, enhance your portfolio, and increase your visibility. Our guidance will refine your skills, showcase your expertise, and elevate your professional presence. We will also arrange one-on-one discussions with the mentors.",
  },
  {
    question:
      "Is there a community or network of analysts I can be a part of?",
    answer:
      "Yes, as a participant in our program, you will become a part of a vibrant community of sports analytics professionals and aspirants.",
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
      "To enroll in our program, you have to clear an assessment test as well as a personal interview with a senior sports analyst. In the event of your selection, our team will inform you of the further process.",
  },
  {
    question:
      "Is this program recognized or certified?",
    answer:
      "Yes, we do provide certificates in collaboration with NSDC and CoLLearn and our program provides you with the training and preparation needed to excel in analytics.",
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
      "After successfully completing our program and mentorship program, you'll be able to kickstart your analytics journey. You will have the knowledge, practical experience, and a supportive network to launch your sports analytics career.",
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
