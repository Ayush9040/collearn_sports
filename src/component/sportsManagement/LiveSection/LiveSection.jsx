
// import style from './index.module.css'; // Import CSS module

// const LiveSessions1 = () => {
//   return (
//     <div className={style.fullcontainer}>

// <p className={style['section-subtitle']}>See Our Classes in Action</p>
// <h2 className={style['section-title']}>Peek Inside Our Live Sessions</h2>
//     <section className={style['live-sessions']}>
//      <div className={style['sessions-container']}>
//       <div className={style['sessions-grid']}>
//           <div className={style['session-card']}>
//             <div className={style['card-image']}></div>
//             <p className={style['card-title']}>Why Sports Analytics? Passion or Compulsion</p>
//           </div>
//           <div className={style['session-card']}>
//             <div className={style['card-image']}></div>
//             <p className={style['card-title']}>Application of Performance Analytics in Sports</p>
//           </div>
//           <div className={style['session-card']}>
//             <div className={style['card-image']}></div>
//             <p className={style['card-title']}>Data Lifecycle and Management</p>
//           </div>
//         </div>
//       </div>
//     </section>
//     </div>
//   );
// };

// export default LiveSessions1;

// import React from "react";
// import { Swiper, SwiperSlide } from "swiper/react";
// import { Pagination } from "swiper/modules";
// import "swiper/css";
// import "swiper/css/pagination";

// import styles from "./index.module.css";

// const LiveSessions1 = () => {
//   const sessionData = [
//     "Why Sports Management? Passion or Compulsion",
//     "Application of Performance Analytics in Sports",
//     "Data Lifecycle and Management",
//   ];

//   return (
//     <div className={styles.fullContainer}>
//       <p className={styles.subtitle}>See Our Classes in Action</p>
//       <h2 className={styles.title}>Peek Inside Our Live Sessions</h2>
//       <section className={styles.liveSessions}>
//         <Swiper
//           modules={[Pagination]}
//           spaceBetween={20}
//           slidesPerView={1}
//           pagination={{ clickable: true }}
//           breakpoints={{
//             768: { slidesPerView: 2 },
//             1024: { slidesPerView: 3 },
//           }}
//         >
//           {sessionData.map((title, index) => (
//             <SwiperSlide key={index}>
//               <div className={styles.card}>
//                 <div className={styles.cardImage}></div>
//                 <p className={styles.cardTitle}>{title}</p>
//               </div>
//             </SwiperSlide>
//           ))}
//         </Swiper>
//       </section>
//     </div>
//   );
// };

// export default LiveSessions1;
