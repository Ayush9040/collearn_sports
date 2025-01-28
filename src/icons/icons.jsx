// Importing from React Icons
import { LuPhone } from "react-icons/lu";
import { IoLocationOutline } from "react-icons/io5";
import { FiInstagram} from "react-icons/fi";
import { MdMailOutline,MdKeyboardArrowUp } from "react-icons/md";
import { FaFacebookF } from "react-icons/fa";
import { LiaLinkedinIn } from "react-icons/lia";
import { IoIosArrowForward,IoIosArrowDown} from "react-icons/io";
import { RxCross2 } from "react-icons/rx";



const icons={
  LinkedInIcon:<LiaLinkedinIn style={{fontSize:'25px'}}/>,
  FacebookIcon:<FaFacebookF style={{fontSize:'20px'}}/>,
  InstaIconComponent:<FiInstagram style={{fontSize:'28px'}}/>,
  LocationIcon:<IoLocationOutline style={{fontSize:'25px'}}/>,
  PhoneIcon:<LuPhone style={{fontSize:'20px'}}/>,
  MailIcon:<MdMailOutline style={{fontSize:'20px'}}/>,
  ArrowRightIcon:<IoIosArrowForward/>,
  ArrowDownIcon:<IoIosArrowDown/>,
  ArrowUpIcon:<MdKeyboardArrowUp/>,
  menucross:<RxCross2/>,

}

export default icons;

