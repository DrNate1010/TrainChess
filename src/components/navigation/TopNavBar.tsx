import Image, { StaticImageData } from "next/image";
import logo from '/public/Logo-Main.png';
import { House } from 'lucide-react';         //all of these are icons from a public library, https://lucide.dev/icons/
import { ChartNoAxesCombined } from 'lucide-react';
import { Book } from 'lucide-react';
import { Dumbbell } from 'lucide-react';
import { TrendingUp } from 'lucide-react';
import { CircleUserRound } from 'lucide-react';
import { Bell } from 'lucide-react';

function TopNavBar() {
    return (
        <div className="topNavBarDiv">   
            <Image className="navBarLogo" src={logo as StaticImageData} alt='logo' />
            <button className="dashboardButton"><House size={30} /> Dashboard</button>
            <button className="analysisButton"><ChartNoAxesCombined /> Analysis</button>
            <button className="openingsButton"><Book /> Openings</button>
            <button className="trainingButton"><Dumbbell /> Training</button>
            <button className="progressButton"><TrendingUp size={30} /> Progress</button>
            <button className="notifButton"><Bell size={35} /></button>
            <button className="profileButton"><CircleUserRound size={55} /></button>
        </div>
    );
}

export default TopNavBar;