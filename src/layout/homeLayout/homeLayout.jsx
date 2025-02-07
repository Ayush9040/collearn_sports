import ProgramsOfExperts from '../../component/home/programsOfExpert/programsOfExpert';
import AlumniWorkAreas from '../../component/home/alumniWorkAreas/alumniWorkAreas';
import CareerPlan from '../../component/home/careerPlan/careerPlan';
import LiveWebinarIntro from '../../component/home/liveWebinarIntro/liveWebinarIntro';
import ExpertsInAction from '../../component/home/expertsInAction/expertsInAction';
import {Harsha_bhogle} from '../../images/images';
import NewsUpdate from '../../component/home/newsUpdate/newsUpdate';
import SportsCareerStart from '../../component/home/sportsCareerStart/sportsCareerStart';
import WhatAreTheyNow from '../../component/home/whatAreTheyNow/whatAreTheyNow';
import StoriesOfSuccess from '../../component/home/storiesOfSuccess/storiesOfSuccess';
import ExcellenceAwards from '../../component/home/excellenceAwards/excellenceAwards'
import HeroSectionSwiper from '../../component/home/HeroSectionSwiper/HeroSectionSwiper';
const HomeLayout=()=>{
    const liveWebinarData={
        event:'Webinar Update',
        header:'Join our free webinar with Harsha Bhogle',
        topic:'Learn to analyze the art of live commentary with the man himself !',
        butonname:'Register Now',
        introimg:Harsha_bhogle,
    }
    return(
        <> 
       {/* <ProgramsOfExperts/> */}
       <HeroSectionSwiper />
       <AlumniWorkAreas />
       <CareerPlan/>
       {/* <LiveWebinarIntro {...liveWebinarData}/> */}
       <ExpertsInAction/>
        {/* <NewsUpdate/> */}
        <WhatAreTheyNow/>
        <StoriesOfSuccess/>
        <ExcellenceAwards/>
        <SportsCareerStart/>
        </>
    )
}
export default HomeLayout