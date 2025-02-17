import styles from "./index.module.css";
import journey from '../../../assets/journey.svg'
import arrow_mobile from '../../../assets/arrow_mobile.svg'
import rocketIcon from '../../../assets/rocket.svg';

const Journey = () => {
    return (
        <div className={styles.journey_wrapper}>
            <div className={styles.journey_title_wrapper}>
                <p className={styles.Journey_first_title}>The Path We've Traveled</p>
                <h2 className={styles.Journey_Second_title}>The Journey Of CoLLearn</h2>
            </div>

            <div className={styles.journey_second_section}>
                <div className={styles.journey_desktop_img}>
                    <img src={journey} alt="" />
                </div>
                
                <div className={styles.first_container}>
                    <div className={styles.data_wrapper}>
                        <p className={styles.data_title}>2019: The Idea is Born</p>
                        <div className={styles.rocket_text_wrapper}>
                            <img src={rocketIcon} alt="rocket" className={styles.rocket_icon} />
                            <p className={styles.data_desc}>Founder, Srishty Jain conceptualized CoLLearn to provide non-traditional educational opportunities, focusing on fields like sports.</p>
                        </div>
                    </div>
                </div>

                <div className={styles.second_container}>
                    <div className={styles.data_wrapper}>
                        <p className={styles.data_title}>2021: Official Launch</p>
                        <div className={styles.rocket_text_wrapper}>
                            <img src={rocketIcon} alt="rocket" className={styles.rocket_icon} />
                            <p className={styles.data_desc}>CoLLearn was officially incorporated on September 29, 2021. It launched its first courses in sports analytics, cricket umpiring, and commentary, taught by industry experts.</p>
                        </div>
                        <div className={styles.rocket_text_wrapper}>
                            <img src={rocketIcon} alt="rocket" className={styles.rocket_icon} />
                            <p className={styles.data_desc}>Early students started achieving success, landing roles at organizations like ESPN.</p>
                        </div>
                    </div>
                </div>

                <div className={styles.third_container}>
                    <div className={styles.data_wrapper}>
                        <p className={styles.data_title}>2022: Rapid Growth</p>
                        <div className={styles.rocket_text_wrapper}>
                            <img src={rocketIcon} alt="rocket" className={styles.rocket_icon} />
                            <p className={styles.data_desc}>CoLLearn was proud to be selected as one of the 20 startups for the prestigious Google for Startups Accelerator program.</p>
                        </div>
                    </div>
                </div>

                <div className={styles.fourth_container}>
                    <div className={styles.data_wrapper}>
                        <p className={styles.data_title}>2023: Recognition and Global Reach</p>
                        <div className={styles.rocket_text_wrapper}>
                            <img src={rocketIcon} alt="rocket" className={styles.rocket_icon} />
                            <p className={styles.data_desc}>Won the Gujarat Sports Startup Conclave for pitch book competition.</p>
                        </div>
                        <div className={styles.rocket_text_wrapper}>
                            <img src={rocketIcon} alt="rocket" className={styles.rocket_icon} />
                            <p className={styles.data_desc}>Achieved a 76.3% placement rate, with students excelling in sports careers.</p>
                        </div>
                        <div className={styles.rocket_text_wrapper}>
                            <img src={rocketIcon} alt="rocket" className={styles.rocket_icon} />
                            <p className={styles.data_desc}>Expanded internationally, welcoming students from South Africa, UAE, and Australia.</p>
                        </div>
                        <div className={styles.rocket_text_wrapper}>
                            <img src={rocketIcon} alt="rocket" className={styles.rocket_icon} />
                            <p className={styles.data_desc}>Awarded from Smriti Irani as Women Raising Star of the year.</p>
                        </div>
                    </div>
                </div>

                <div className={styles.fifth_container}>
                    <div className={styles.data_wrapper}>
                        <p className={styles.data_title}>2024: Accreditation from Ministry of Government India</p>
                        {/* <div className={styles.rocket_text_wrapper}>
                            <img src={rocketIcon} alt="rocket" className={styles.rocket_icon} />
                            <p className={styles.data_desc}>CoLLearn became the only sports company to receive accreditation from the National Skill Development Corporation (NSDC) under the Ministry of Government India.</p>
                        </div> */}
                        <div className={styles.rocket_text_wrapper}>
                            <img src={rocketIcon} alt="rocket" className={styles.rocket_icon} />
                            <p className={styles.data_desc}>CoLLearn founder Srishty Jain is the winner of the 40under40 list by BW Education and BW Businessworld, celebrating our innovation and transformative impact in the education sector.</p>
                        </div>
                    </div>
                </div>

                <div className={styles.sixth_container}>
                    <div className={styles.data_wrapper}>
                        <p className={styles.data_title}>2025 Has Just Started...</p>
                        <div className={styles.rocket_text_wrapper}>
                            <img src={rocketIcon} alt="rocket" className={styles.rocket_icon} />
                            <p className={styles.data_desc}>Partnered with Infosys Springboard for launching Sports Internship Program - Digital Technologies and their Adoption in Sports, training 300+ sports enthusiasts.</p>
                        </div>
                        <div className={styles.rocket_text_wrapper}>
                            <img src={rocketIcon} alt="rocket" className={styles.rocket_icon} />
                            <p className={styles.data_desc}>CoLLearn and IITM Pravartak joined forces to launch a Sports Management Program, mentored by IIT Madras' CESSA. Redefining Sports Management with IITM Pravartak & CoLLearn.</p>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    )
}

export default Journey;