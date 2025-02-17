import style from "./index.module.css";

const HeadStories = () => {
    return (
        <div className={style.head_stories_wrapper}>
            <div className={style.head_stories}>
            <h1 className={style.head_stories_heading}>Hear from Our Students: <br></br>
            <span style={{color:'var(--Amber)'}}>Success Stories</span> and <span style={{color:'var(--Sapphire-Blue)'}}>Experiences</span></h1>
            <p className={style.head_stories_desc}>Discover how our programs have transformed careers. Hear from students who have experienced the journey, gained valuable skills, and achieved success in the sports analytics industry.</p>
        </div>
        </div>
    )
}

export default HeadStories;