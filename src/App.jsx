import './App.css';
import { BrowserRouter as Router,Routes,Route} from 'react-router-dom';
import CollearnLayout from './layout/collearnLayout/collearnLayout';
import HomeLayout from './layout/homeLayout/homeLayout';
import CourseLayout from "./layout/courseLayout/courseLayout";
import SportsJournalism from './layout/sportsJournalism/sportsJournalism';
import CricketUmpiring from './layout/cricketUmpiring/cricketUmpiring';
import SuccessStories from './layout/successStories/successStories';
import About from './layout/about/about';
import CricketCoaching from './layout/cricketCoaching/cricketCoaching';
import Mentor from './layout/mentor/Mentor';
import SportsCommentary from './layout/sportsCommentary/sportsCommentary';
import Event from './layout/event/event';
import Media from './layout/socialMedia/socialMedia';
import SportsManagement from './layout/sportsManagement/sportsManagement';
import PrivacyLayout from './layout/privacy/PrivacyLayout';
import RefundPolicyLayout from './layout/refundPolicy/RefundPolicyLayout';
import TermLayout from './layout/Terms/TermLayout';
import IntegratedSportsManagement from './layout/integratedSportsManagement/integratedSportsManagement';

const App=()=>{
  const NotFound = () => ( <div className='notfoundpage'>
     <h2>Page Not Available for Now </h2> 
     <p>Oops! The page you are looking for does not exist now,Contact admin for any action</p> 
     </div> );
  return (
    <Router>
      <Routes>
        <Route path='/' exact element={<CollearnLayout/>}>
         <Route index exact element={<HomeLayout/>}/>
         <Route path="/sportsanalytics" exact element={<CourseLayout />} />
         <Route path="/sportsjournalism" exact element={<SportsJournalism />} />
         <Route path="/cricketumpiring" exact element={<CricketUmpiring />} />
         <Route path="/successStories" exact element={<SuccessStories />} />
         <Route path="/mentor" exact element={<Mentor />} />
         <Route path="/aboutUs" exact element={<About />} />
         <Route path="/privacy" exact element={<PrivacyLayout />} />
         <Route path="/refundPolicy" exact element={<RefundPolicyLayout />} />
         <Route path="/terms" exact element={<TermLayout />} />
         <Route path="/cricketCoaching" exact element={<CricketCoaching />} />
         <Route path="/sportsCommentary" exact element={<SportsCommentary />} />
         <Route path="/eventManagement" exact element={<Event />} />
         <Route path="/socialMedia" exact element={<Media />} />
         {/* <Route path="/sportsManagement" exact element={<SportsManagement />} /> */}
         <Route path="/integrateSportsManagement" exact element={<IntegratedSportsManagement />} />
        </Route>
        <Route path="*" element={<NotFound />} />
      </Routes>
    </Router>
  )
}

export default App
