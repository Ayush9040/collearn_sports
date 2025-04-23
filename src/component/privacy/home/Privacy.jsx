import React from 'react'
import styles from "./index.module.css";

const Privacy = () => {
  return (
    <div className={styles.privacy_container}>
        <h2>Privacy Policy</h2>

        <div className={styles.content_wrapper}>

            <p>Collearn Sports ("we," "us," or "our") values your privacy. This Privacy Policy explains how we collect, use, disclose, and safeguard your information when you visit our website [https://www.collearnsports.com] (the "Site"), use our services, enroll in our programs, or engage with us in any other way. By using our Site or services, you agree to the collection and use of information in accordance with this policy.  </p>

            <div className={styles.points_wrapper}>
                <div className={styles.point_1}>
                    <h2 className={styles.point_title}>Information We Collect</h2>
                    <p className={styles.point_1_sub}>We may collect the following types of information:</p>

                    <h3 className={styles.point_1_subpoint_1}>Personal Information</h3>
                    <ul className={styles.list_wrapper_point}>
                        <li>Name</li>
                        <li>Email address</li>
                        <li>Phone number</li>
                        <li>Date of birth</li>
                        <li>Address</li>
                        <li>Payment information (processed via secure third-party services)</li>
                        <li>Educational background or professional information (for program enrollment)</li>
                    </ul>

                    <h3 className={styles.point_1_subpoint_1}>Non-Personal Information</h3>
                    <ul className={styles.list_wrapper_point}>
                        <li>Browser type</li>
                        <li>IP address</li>
                        <li>Device type</li>
                        <li>Pages visited and time spent</li>
                        <li>Referring website</li>
                    </ul>

                    <h3 className={styles.point_1_subpoint_1}>Cookies and Tracking Technologies  </h3>
                    <p>We use cookies and similar technologies to improve your browsing experience, analyze website traffic, and serve targeted content. You can control cookie settings through your browser preferences.</p>
                </div>
            </div>

            <div className={styles.points_wrapper}>
                <div className={styles.point_1}>
                    <h2 className={styles.point_title}>How We Use Your Information</h2>
                    <p className={styles.point_1_sub}>We use the information we collect to:</p>

                    {/* <h3 className={styles.point_1_subpoint_1}>Personal Information</h3> */}
                    <ul className={styles.list_wrapper_point}>
                        <li>Provide and manage our programs and services</li>
                        <li>Communicate with you (e.g., updates, support, marketing)</li>
                        <li>Process payments and registrations</li>
                        <li>Improve our website and user experience</li>
                        <li>Ensure security and prevent fraud</li>
                        <li>Comply with legal obligations</li>
                        {/* <li>Educational background or professional information (for program enrollment)</li> */}
                    </ul>

                </div>
            </div>

            <div className={styles.points_wrapper}>
                <div className={styles.point_1}>
                    <h2 className={styles.point_title}>Sharing of Information</h2>
                    <p className={styles.point_1_sub}>We do not sell or rent your personal information. However, we may share your data with:</p>

                   
                    <ul className={styles.list_wrapper_point}>
                        <li>*Trusted third-party service providers* (e.g., payment gateways, learning platforms, email providers)</li>
                        <li>*Academic and industry partners* (e.g., for certifications or placement support)</li>
                        <li>*Regulatory authorities*, if required by law or to protect our rights</li>
                        <li>*Affiliates or successors* in case of a merger or business reorganization</li>
                        
                    </ul>

                    <p>All partners are expected to maintain confidentiality and process data in accordance with applicable data protection laws.</p>

                </div>
            </div>

            <div className={styles.points_wrapper}>
                <div className={styles.point_1}>
                    <h2 className={styles.point_title}>Data Retention</h2>
                    


                    <p>We retain your personal information only for as long as necessary to fulfill the purposes outlined in this policy, unless a longer retention period is required or permitted by law.</p>

                </div>
            </div>

            <div className={styles.points_wrapper}>
                <div className={styles.point_1}>
                    <h2 className={styles.point_title}>Your Rights and Choices</h2>
                    <p className={styles.point_1_sub}>Depending on your jurisdiction, you may have the right to:</p>

                   
                    <ul className={styles.list_wrapper_point}>
                        <li>Access, correct, or delete your personal data</li>
                        <li>Withdraw consent or object to processing</li>
                        <li>Request data portability</li>
                        <li>Opt-out of marketing communications</li>
                        
                    </ul>

                    <p>To exercise these rights, please contact us at Srishty@thecollearn.com.</p>

                </div>
            </div>

            <div className={styles.points_wrapper}>
                <div className={styles.point_1}>
                    <h2 className={styles.point_title}>Security</h2>
                    


                    <p>We implement appropriate technical and organizational measures to protect your data. However, no method of transmission over the internet or electronic storage is 100% secure. We encourage you to use secure practices and notify us of any suspected breaches.</p>

                </div>
            </div>

            <div className={styles.points_wrapper}>
                <div className={styles.point_1}>
                    <h2 className={styles.point_title}>Children's Privacy</h2>
                    


                    <p>Our services are not directed at children under the age of 13 (or as defined by local laws). We do not knowingly collect personal information from minors without verifiable parental consent.</p>

                </div>
            </div>

            <div className={styles.points_wrapper}>
                <div className={styles.point_1}>
                    <h2 className={styles.point_title}>Third-Party Links</h2>
                    


                    <p>Our Site may contain links to third-party websites. We are not responsible for the content or privacy practices of those sites. Please review their policies before providing any personal information.</p>

                </div>
            </div>

            <div className={styles.points_wrapper}>
                <div className={styles.point_1}>
                    <h2 className={styles.point_title}>Changes to This Privacy Policy</h2>
                    


                    <p>We may update this policy periodically. The revised policy will be posted on this page with the updated effective date. Your continued use of the Site after such changes constitutes your acknowledgment and acceptance.</p>

                </div>
            </div>

            <div className={styles.points_wrapper}>
                <div className={styles.point_1}>
                    <h2 className={styles.point_title}>Contact Us</h2>
                    


                    <p>If you have questions or concerns about this Privacy Policy or your personal information, please contact us at:</p>

                    <div className={styles.contact_wrapper}>
                        <h4 style={{paddingBottom: '15px'}}><b>*Collearn Sports* </b></h4>
                        <p>Email: Srishty@thecollearn.com</p>
                        <p>Phone: 9108981949
                        </p>
                        <p>Address: No. 3800/20/4, Axis Praha Bilekahalli Village, Begur Hobli, Bangalore South – 560076</p>
                    </div>



                </div>
            </div>

            <div className={styles.contact_wrapper} style={{marginTop: '15px'}}>
                        <h4 style={{paddingBottom: '15px'}}><b>*Effective Date:* 21/9/2021  </b></h4>
                        <h4 style={{paddingBottom: '15px'}}><b>*Last Updated:* 23/04/2025 </b></h4>
                       
                    </div>

            
        </div>
    </div>
  )
}

export default Privacy