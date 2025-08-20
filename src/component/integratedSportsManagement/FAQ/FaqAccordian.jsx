import { useState } from "react";
import styles from "./index.module.css";
import upponarrow from "../../../assets/uppon_arrow.svg";
import downarrow from "../../../assets/down_arrow.svg";

const faqData = [
  {
    question: "Who is this program designed for?",
    answer: `This program is designed for individuals aspiring to build a career in the sports industry. Whether you're a student, athlete, sports enthusiast, or working professional, the course equips you with the knowledge and skills to pursue opportunities in sports marketing, event management, athlete management, sports law, sponsorships, and more.`

//       `Course commencement: February 2025 (schedule will be shared on email. Subject to change in case of any inevitable circumstances, so the duration might change accordingly)
// Day: Mondays and Wednesdays
// Timings: 8:00 pm to 10:00 pm [IST].
// Mentorship & Placement Assistance Duration: 6 Months (post classes). Also includes interview preparation, resume building, grooming and other guest sessions (schedule to be finalized).`,
  },
  {
    question: "What are the eligibility criteria to join the PGP in Sports Management?",
    answer: "Any graduate who has completed their studies or final-year students currently pursuing their degree are eligible to apply for this program. A strong interest in sports and the drive to build a career in the sports industry are key.",
  },
  {
    question: "Will this course be live or pre-recorded?",
    answer:
      "This is a completely LIVE online program, designed to provide interactive and real-time learning with industry experts.",
  },
  {
    question:
      "Will the recordings of the sessions be shared?",
    answer:
      "Yes, if you miss any session, recordings will be shared for a limited time (non-downloadable) so that you can catch up at your convenience.",
  },
  {
    question: "Are there any prerequisites, technical or otherwise, to attend the course?",
    answer:
      "A passion for sports is the only major requirement. A laptop or smart device with a stable internet connection is sufficient to attend the sessions.",
  },
  {
    question:
      "Will my doubts be addressed in class?",
    answer:
      "Absolutely. All doubts will be addressed live during class. You can also connect with mentors through the dedicated community group during the program and mentorship phase.",
  },
  // {
  //   question:
  //     "What does the program offer in terms of instruction and mentorship?",
  //   answer:
  //     "This is a comprehensive program with 10+ weeks of live sessions, followed by 6 months of guided mentorship and career support. The sessions are delivered by seasoned professionals in the sports industry.",
  // },
  {
    question:
      "I have registered for the course but haven’t received a confirmation. What should I do?",
    answer:
      "Please WhatsApp us at +91-9108981949 or email learn@collearnsports.com and our team will get back to you promptly.",
  },
  // {
  //   question:
  //     "What is the duration and benefit of the mentorship program?",
  //   answer:
  //     "The mentorship lasts for 6 months after the live classes. You will receive: Career guidance and job referrals, Internship/project opportunities with top sports organizations, Portfolio feedback, One-on-one sessions with mentors, Support in resume building and interview preparation",
  // },
  {
    question:
      "Is there a community or alumni network I can join?",
    answer:
      "Yes! You will become a part of an exclusive alumni community of sports professionals, enthusiasts, and industry mentors for lifelong learning and networking.",
  },
  {
    question:
      "When do the classes start, and what’s the schedule?",
    answer:
      "New batches begin regularly. Classes are generally held on Mondays and Fridays from 8:00 PM to 10:00 PM IST. (Schedule may be subject to change)",
  },
  {
    question:
      "How do I enroll in the program? What is the selection process?",
    answer:
      "To enroll, you must clear an assessment test and a personal interview with a senior professional. Once selected, our team will guide you through the onboarding and fee payment process.",
  },
  {
    question:
      "Is this program recognized or certified?",
    answer:
      "Yes, participants will receive a joint certificate from CoLLearn and Rush Sports upon successful completion.",
  },
  {
    question:
      "Are there any scholarships or EMI options available?",
    answer:
      "Yes, scholarships are available based on performance in the selection process. We also offer flexible EMI payment options to make the program more accessible.",
  },
  // {
  //   question:
  //     "Are there any scholarships available?",
  //   answer:
  //     "Yes, we provide scholarships based on your performance in the selection process. We also offer flexible payment options in the form of EMIs.",
  // },
  // {
  //   question:
  //     "What should I expect after completing this program and mentorship?",
  //   answer:
  //     "After successfully completing our program and mentorship program, you will be able to kickstart your sports management journey. You will have the knowledge, practical experience, and a supportive network to launch your career.",
  // },

  // {
  //   question:
  //     "What is the duration of the mentorship program?",
  //   answer:
  //     "The mentorship program spans six months. During this period, you'll have the opportunity to officiate in practical matches and even participate in practice matches at the Karnataka Institute of Cricket in Bangalore. Food and accommodation during your stay in Bangalore will be taken care of.",
  // },
  // {
  //   question: "What exams will I be prepared for during the mentorship program?",
  //   answer: "We will prepare you for various umpiring exams, including those conducted by the District, State Cricket Associations & BCCI in India, as well as international exams such as Cricket South Africa Level 1, 2, and 3 umpiring exams. Our goal is to equip you with the knowledge and skills needed to excel in umpiring at various levels."
  // },
  // {
  //   question:
  //     " Is there a community or network of umpires I can be a part of?",
  //   answer:
  //     "Yes, as a participant in our program, you'll become a part of a vibrant community of active umpires. This community actively discusses umpiring scenarios and delves into the 42 laws of cricket, fostering continuous learning and improvement.",
  // },
  // {
  //   question:
  //     "When do the classes start, and what is the schedule?",
  //   answer:
  //     "Dates are not fixed yet. You can expect classes on Mondays & Wednesdays. Timing of the classes will be 08:00 pm to 10:00 pm.(*Schedule is subject to change in case of inevitable circumstances)",
  // },
  // {
  //   question:
  //     "How do I enroll in the program, and what are the prerequisites?",
  //   answer:
  //     "To enroll in our program, you can pay the fee and register. ",
  // },
  // {
  //   question:
  //     "Is this program recognized or certified?",
  //   answer:
  //     "Yes, we do provide Certificate in collaboration with IITM Pravartak and collearn and our program provides you with the training and preparation needed to excel in umpiring. We offer guidance and mentorship to help you succeed in various umpiring exams, both at the state and international levels.",
  // },
  // {
  //   question:
  //     "Are there any EMI options available?",
  //   answer:
  //     "Yes we offer flexible payment options, in the form of EMIs.",
  // },
  // {
  //   question:
  //     "What should I expect after completing this program and mentorship?",
  //   answer:
  //     "After successfully completing our program and mentorship program, you'll be able to kickstart your umpiring journey. You'll have the knowledge, practical experience, and a supportive network to launch your umpiring career.",
  // },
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
