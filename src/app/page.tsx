import React from 'react';
import './globals.css';
import './dashboard/dashboard.css';
import logo from '/public/Logo-Main.png';
import tempBoard from '/public/temp-db-image.png';
import Image, { StaticImageData } from "next/image";
import { House } from 'lucide-react';         //all of these are icons from a public library, https://lucide.dev/icons/
import { ChartNoAxesCombined } from 'lucide-react';
import { Book } from 'lucide-react';
import { Target } from 'lucide-react';
import { TrendingUp } from 'lucide-react';
import { CircleUserRound } from 'lucide-react';
import { Bell } from 'lucide-react';
import { ChartLine } from 'lucide-react';
import { ArrowUp } from 'lucide-react';
import { ArrowDown } from 'lucide-react';
import { Dumbbell } from 'lucide-react';
import { Search } from 'lucide-react';
import { Trophy } from 'lucide-react';
import { History } from 'lucide-react';

export default function Dashboard() {
  return (
    <div className="parentDiv">
      <div className="topNavBarDiv">   {/**At some point this whole element should become a react component, maybe in a later version */}
        <Image className="navBarLogo" src={logo as StaticImageData} alt='logo' />
        <button className="dashboardButton"><House size={30} /> Dashboard</button>
        <button className="analysisButton"><ChartNoAxesCombined /> Analysis</button>
        <button className="openingsButton"><Book /> Openings</button>
        <button className="trainingButton"><Dumbbell /> Training</button>
        <button className="progressButton"><TrendingUp size={30} /> Progress</button>
        <button className="notifButton"><Bell size={35} /></button>
        <button className="profileButton"><CircleUserRound size={55} /></button>
      </div>
      <div className="cardContainerParent">
        <div className="cardContainerDivRow1">

          <div className="winrateCard">
            <div className="headerContainer">
              <span className="row1Icon"><Trophy size={40} /> </span>
              <span className="row1Title">Win Rate</span>
            </div>
            <span className="row1Stat">XX.X%</span>
            <div className="improvementInfoContainer">
              <span className="row1ImprovementStat"><ArrowUp /> +XX.X%</span>
              <span className="row1ImprovementText">vs. last month </span>
            </div>
            <div className="winrateGraph"></div>
          </div>

          <div className="accuracyCard">
            <div className="headerContainer">
              <span className="row1Icon"><Target size={40} /> </span>
              <span className="row1Title">Accuracy </span>
            </div>
            <span className="row1Stat">XX.X%</span>
            <div className="improvementInfoContainer">
              <span className="row1ImprovementStat"><ArrowUp /> +XX.X%</span>
              <span className="row1ImprovementText">vs. last month </span>
            </div>
            <div className="accuracyGraph"></div>
          </div>

          <div className="insightsCard">
            <div className="headerContainer">
              <span className="row1Icon"><Search size={40} /> </span>
              <span className="row1Title">Games Analyzed </span>
            </div>
            <span className="row1Stat">XX</span>
            <div className="improvementInfoContainer">
              <span className="row1ImprovementStat"><ArrowUp /> +XX</span>
              <span className="row1ImprovementText">vs. last month </span>
            </div>
            <div className="accuracyGraph"></div>
          </div>

        </div>

        <div className="cardContainerDivRow2">
          <div className="ratingProgressCard">
            <div className="headerContainer">
              <span className="row1Icon"><ChartLine size={40} /> </span>
              <span className="row1Title">Rating Progress</span>
            </div>
          </div>
          <div className="recentGamesCard">
            <div className="headerContainer">
              <span className="row1Icon"><History size={40} /> </span>
              <span className="row1Title">Recent Games</span>
            </div>
          </div>
        </div>
      </div>

      <div className = "boardDBContainer">
            <Image className="tempBoard" src={tempBoard as StaticImageData} alt='temporaryBoard' /> 
      </div>
      <div > </div>
    </div>
  );
}

