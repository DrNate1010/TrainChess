import React from 'react';
import './globals.css';
import './dashboard/dashboard.css';
import logo from '/public/Logo-Main.png';
import tempBoard from '/public/temp-db-image.png';
import Image, { StaticImageData } from "next/image";

import { Target } from 'lucide-react';
import { ChartLine } from 'lucide-react';
import { ArrowUp } from 'lucide-react';
import { ArrowDown } from 'lucide-react'; 
import { Search } from 'lucide-react';
import { Trophy } from 'lucide-react';
import { History } from 'lucide-react';
import TopNavBar from "@/components/navigation/TopNavBar";
import WinRateCard from "@/components/dashboard/WinRateCard";
import AccuracyCard from "@/components/dashboard/AccuracyCard";
import GamesAnalyzedCard from "@/components/dashboard/GamesAnalyzedCard";
import RatingProgressCard from "@/components/dashboard/RatingProgressCard";

export default function Dashboard() {
  return (
    <div className="parentDiv">
      <TopNavBar />
      <div className="cardContainerParent">
        <div className="cardContainerDivRow1">

          <WinRateCard />
          <AccuracyCard />
          <GamesAnalyzedCard />
        </div>

        <div className="cardContainerDivRow2">

          <RatingProgressCard />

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

