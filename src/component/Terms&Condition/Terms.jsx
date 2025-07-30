import React from 'react'
import styles from "./index.module.css";

const Terms = () => {
  return (
    <div className={styles.privacy_container}>
        <h2>Terms and Conditions </h2>

        <div className={styles.content_wrapper}>

            

            <div className={styles.points_wrapper}>
                <div className={styles.point_1}>
                    {/* <h2 className={styles.point_title}>Information We Collect</h2>
                    <p className={styles.point_1_sub}>We may collect the following types of information:</p> */}

                    <h3 className={styles.point_1_subpoint_1}>1. Acceptance of Terms</h3>

                    <p> By accessing and using [https://collearnsports.com/ ](“Website”), you agree to be bound by these Terms and Conditions and our Privacy Policy. If you do not agree, please do not use our services or Website. </p>
                    {/* <ul className={styles.list_wrapper_point}>
                        <li>Name</li>
                        <li>Email address</li>
                        <li>Phone number</li>
                        <li>Date of birth</li>
                        <li>Address</li>
                        <li>Payment information (processed via secure third-party services)</li>
                        <li>Educational background or professional information (for program enrollment)</li>
                    </ul> */}

                    <h3 className={styles.point_1_subpoint_1}>2. Definitions </h3>
                    <ul className={styles.list_wrapper_point}>
                        <li>“CoLLearn Sports”, “we”, “us”, or “our” refers to CoLLearn Technology Pvt. Ltd.</li>
                        <li>“You”, “User”, or “Participant” refers to any individual or entity using our Website or enrolling in our programs.</li>
                        
                    </ul>

                      <h3 className={styles.point_1_subpoint_1}>3. Use of Website & Services </h3>
                    <ul className={styles.list_wrapper_point}>
                        <li>You agree to use the Website for lawful purposes only.</li>
                        <li>You shall not copy, modify, distribute, or exploit any content, courseware, or media unless explicitly authorized.</li>
                        <li>You are responsible for maintaining the confidentiality of your login credentials. Sharing of access is strictly prohibited.</li>
                        
                    </ul>

                     <h3 className={styles.point_1_subpoint_1}>4. Program Content</h3>

                    <p> All course content, videos, assessments, and related materials are the intellectual property of CoLLearn Sports or its partners. Any unauthorized use is a violation of applicable copyright and trademark laws. </p>

                    <h3 className={styles.point_1_subpoint_1}>5. Payments, Refund & Deferment Policy  </h3>
                    <h3 className={styles.point_title}>Refund Policy</h3>
                    <ul className={styles.list_wrapper_point}>
                        <li>Once the full or partial program fee has been paid, no refund requests will be entertained, regardless of the reason for withdrawal or discontinuation.</li>
                        <li>This applies to all payment modes, including one-time payments, EMIs, or third-party financing.</li>
                        <li>We advise all candidates to thoroughly review the program details, schedule, trainer credentials, and FAQs before enrolling.</li>
                        
                    </ul>

                    <h3 className={styles.point_title}>Deferment Policy </h3>
                    <ul className={styles.list_wrapper_point}>
                        <li>A one-time deferment option is available to move enrollment to a future batch of the same program, in case you're unable to attend the enrolled batch.</li>
                        <li>Requests must be made at least 3 days before the batch start date.</li>
                        <li> Deferment is subject to internal approval and seat availability in the chosen future batch.</li>
                        
                    </ul>

                    <h3 className={styles.point_1_subpoint_1}>6. Limitation of Liability</h3>

                    <p>  We do not guarantee uninterrupted access or error-free content. CoLLearn Sports shall not be liable for any direct or indirect damages arising from the use of our Website, services, or programs. </p>

                    <h3 className={styles.point_1_subpoint_1}>7. User Conduct  </h3>
                    <p> You agree not to:</p>
                     <ul className={styles.list_wrapper_point}>
                        <li>Harass or threaten others</li>
                        <li>Post or share harmful, offensive, or illegal content</li>
                        <li> Infringe upon intellectual property rights</li>
                        <li>Attempt to hack or damage the Website</li>
                        
                    </ul>

                    <h3 className={styles.point_1_subpoint_1}>8. Privacy</h3>

                    <p>  We may collect and use your personal data as outlined in our Privacy Policy. Your information will not be sold or misused. </p>

                    <h3 className={styles.point_1_subpoint_1}>9. Modifications</h3>

                    <p>  CoLLearn Sports reserves the right to update these Terms and Conditions at any time. Continued use of the Website constitutes acceptance of any revised terms.  </p>

                    <h3 className={styles.point_1_subpoint_1}>10. Governing Law</h3>

                    <p>  These Terms shall be governed by the laws of India. Any disputes shall be subject to the jurisdiction of the courts in Bangalore, Karnataka. </p>

                    <h3 className={styles.point_1_subpoint_1}>11. Contact Us</h3>

                    <p>   For queries or grievances, write to us at: </p>
                    <p><b>Email:</b> learn@collearnsports.com</p>
                </div>
            </div>


            
        </div>
    </div>
  )
}

export default Terms