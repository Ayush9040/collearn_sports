import { useState } from "react";
import styles from "./index.module.css";
import upponarrow from "../../../assets/uppon_arrow.svg";
import downarrow from "../../../assets/down_arrow.svg";

const faqData = [
  {
    question: "Please provide the course schedule.",
    answer:
      "Days: Monday to Friday . Timings: 10:00 AMto 5:00 PM[IST]. Mentorship & Placement Assistance Duration: 6 Months.",
  },
  {
    question: "Will this course be Online or On field ?",
    answer: "On-field training would be conducted in Gurgaon. For candidates unable to attend physically, an online option can be provided.",
  },
  // {
  //   question: "Will the recordings of the sessions/classes be shared?",
  //   answer:
  //     "In case you miss any live session, the recording of the session will be provided (non-downloadable).",
  // },
  {
    question:
      " Are there any prerequisites to attend the course?",
    answer:
      "Passion for cricket is a must, along with a good understanding of cricket techniques.",
  },
  {
    question: "Would my doubts be addressed in the class?",
    answer:
      "Yes, all your doubts would be addressed during the classes. Post the classes, it can be addressed during the mentorship period through the community group.",
  },
  // {
  //   question:
  //     "Will I be getting any certificate after the completion of the course and project?",
  //   answer:
  //     "Yes, you will be getting the Certificate of Completion signed by the trainer after attending the course. The Project Completion certificate will be given upon successful completion of the project by Kadamba Technologies Pvt. Ltd. and Ludimos BV.",
  // },
  {
    question:
      "I have registered for the course but I haven’t received any confirmation message. What should I do?",
    answer:
      "No worries, please WhatsApp us your query at +91-9108981949 or email us at learn@thecollearn.com and we will get in touch with you.",
  },
  {
    question:
      "What is the Coach Training Program?",
    answer:
      "The Coach Training Program is a comprehensive training initiative by CoLLearn Education in association with NSDC, Shikhar Dhawan’s Da One Sports, and CoLLearn. It aims to equip aspiring cricket coaches with the necessary skills and knowledge to excel in their careers.",
  },
  {
    question:
      " Who are the target participants for this program?",
    answer:
      "The program is designed for freshers between the age group of 22 to 30 years, preferably those playing cricket and looking to pursue a career in coaching.",
  },
  {
    question:
      "Where will the training sessions be conducted?",
    answer:
      " The training sessions can be conducted both on-premise and online. Physical sessions will be held in Gurgaon.",
  },
  {
    question:
      "What does the program curriculum include?",
    answer:
      "The program includes modules on Batting Techniques, Bowling Skills, Fielding Fundamentals, Wicket-Keeping Techniques, Net Planning, Safety and Injury Prevention, Analytics for Coaches, Career Planning and Progression, Resume Building, and Interview Preparation.",
  },
  {
    question:
      "Who are the trainers for this program?",
    answer:
      " The trainers for the program are esteemed professionals Abhay Sharma, Sarandeep Singh and Shrisha Baleram for cricket training and Gaurav Sundararaman for analytics and Susan DSilva for Interview Prep and Resume Building.",
  },
  {
    question:
      "How long is the training program?",
    answer:
      " The program consists of a five-day intensive training session followed by six months of mentorship, job support, and additional networking sessions.",
  },
  {
    question:
      "Is there any certification provided at the end of the program",
    answer:
      " Yes, there will be a small graduation ceremony on the fifth day. Participants will receive a Co-branded certification from NSDC, CoLLearn, and Da One upon successful completion of the program.",
  },
  {
    question:
      "What kind of mentorship and support will be provided?",
    answer:
      " After the initial five-day training, participants will receive six months of mentorship, job support, and additional networking sessions to help them secure coaching positions and further their careers.",
  },
  {
    question:
      "What are the fees for the Coach Training Program?",
    answer:
      " The fee is INR 50,000. The further details for the program will be provided upon inquiry, considering it includes comprehensive training, mentorship, and career support.",
  },
  {
    question:
      "What's the outcome of this program?",
    answer:
      " A comprehensive coach education program in cricket in the Indian context aims to produce highly skilled and certified coaches capable of effectively nurturing talent and enhancing the quality of cricket coaching across the country.",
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
