import React from 'react'
import styles from "./index.module.css";

const Refund = () => {
  return (
    <div className={styles.privacy_container}>
        <h2>Refund & Deferment Policy – CoLLearn </h2>

        <div className={styles.content_wrapper}>

            <p>At CoLLearn, we aim to deliver high-impact, industry-relevant learning experiences. We strongly encourage all prospective learners to carefully review the program details, curriculum, trainer credentials, and FAQs before making an enrollment decision.   </p>
            <br/>
            {/* <p>Please note the following policy terms: </p> */}

            <div className={styles.points_wrapper}>
                <div className={styles.point_1}>
                    {/* <h2 className={styles.point_title}>Information We Collect</h2> */}
                    <p className={styles.point_1_sub}>Please note the following policy terms:</p>

                    <h3 className={styles.point_1_subpoint_1}>Refund Policy </h3>
                    <ul className={styles.list_wrapper_point}>
                        <li>Once the full or partial program fee has been paid, <b>no refund requests will be entertained,</b> regardless of the reason for withdrawal or discontinuation.</li>
                        <li>This applies to all modes of payment, including one-time payments, EMI, or third-party financing options</li>
                        <li>We recommend candidates ensure clarity on program expectations, outcomes, schedules, and delivery format prior to enrolling</li>
                    </ul>

                    <h3 className={styles.point_1_subpoint_1}>Deferment Policy </h3>
                    <ul className={styles.list_wrapper_point}>
                        <li>In case a candidate is unable to attend the batch they enrolled for, we offer a <b>one-time deferment option</b> to shift their admission to a future batch of the <b>same program.</b></li>
                        <li>Deferment requests must be raised <b>at least 3 days prior</b> to the program start date.</li>
                        <li>Approval is subject to internal review and availability of seats in the requested future batch. </li>
                        
                    </ul>

                    {/* <h3 className={styles.point_1_subpoint_1}>Cookies and Tracking Technologies  </h3>
                    <p>We use cookies and similar technologies to improve your browsing experience, analyze website traffic, and serve targeted content. You can control cookie settings through your browser preferences.</p> */}
                </div>
            </div>

            <div className={styles.points_wrapper}>
                <div className={styles.point_1}>
                    {/* <h2 className={styles.point_title}>How We Use Your Information</h2> */}
                    <p className={styles.point_1_sub}>Note: </p>

                    {/* <h3 className={styles.point_1_subpoint_1}>Personal Information</h3> */}
                    <ul className={styles.list_wrapper_point}>
                        <li>CoLLearn reserves the right to amend or update this policy at its sole discretion.</li>
                        {/* <li>Communicate with you (e.g., updates, support, marketing)</li>
                        <li>Process payments and registrations</li>
                        <li>Improve our website and user experience</li>
                        <li>Ensure security and prevent fraud</li>
                        <li>Comply with legal obligations</li> */}
                        {/* <li>Educational background or professional information (for program enrollment)</li> */}
                    </ul>

                </div>
            </div>

            
        </div>
    </div>
  )
}

export default Refund