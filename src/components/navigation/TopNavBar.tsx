import Image, { StaticImageData } from "next/image";
import logo from '/public/Logo-Main.png';
import { House, ChartNoAxesCombined, Book, Dumbbell, TrendingUp, CircleUserRound, Bell} from 'lucide-react';         //all of these are icons from a public library, https://lucide.dev/icons/


function TopNavBar() {
    return (
        <div className="topNavBarDiv">   
            <Image className="navBarLogo" src={logo as StaticImageData} alt='logo' />
            <a href = "/" className="dashboardButton"><House size={30} /> Dashboard</a>
            <a href = "/pages/analysis" className="analysisButton"><ChartNoAxesCombined /> Analysis</a>
            <a href = "/pages/openings" className="openingsButton"><Book /> Openings</a>
            <a href = "/pages/training" className="trainingButton"><Dumbbell /> Training</a>
            <a href = "/pages/progress" className="progressButton"><TrendingUp size={30} /> Progress</a>
            <a href = "https://example.com" className="notifButton"><Bell size={35} /></a>
            <a href = "https://example.com" className="profileButton"><CircleUserRound size={40} /></a>
        </div>
    );
}

export default TopNavBar;