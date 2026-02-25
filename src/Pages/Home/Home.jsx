import React from 'react';
import Skill from './Section/Skill';
import EducationCard from './Section/EducationCard';
import HeroCard from './Section/HeroCard';
import ToolsCard from './Section/ToolsCard';
import ResumeCards from './Section/ResumeCards';
import SoftSkillsCard from './Section/SoftSkillsCard';
import StatsCard from './Section/StatsCard';
import ConnectCard from './Section/ConnectCard';
import ContactCard from './Section/ContactCard';
import TwitterCard from './Section/TwitterCard';
import ResearchCard from './Section/ResearchCard';
import ClubCard from './Section/ClubCard';
import AchievementCard from './Section/AchievementCard';
import WebProjectsCard from './Section/WebProjectsCard';
import AiNlpProjectsCard from './Section/AiNlpProjectsCard';

const Home = () => {
  return (
    <div className="w-full  min-h-screen md:h-screen bg-[#060606] text-white p-2 md:p-4 flex items-center justify-center overflow-y-auto md:overflow-hidden font-sans">
      
      {/*  (6 col, 4 row) */}
      <div className="w-full h-full max-w-[1450px] grid grid-cols-1 md:grid-cols-6 md:grid-rows-4 gap-3 md:gap-4">
        
        {/* ১. হিরো সেকশন - ২x২ (Row 1-2) */}
        <HeroCard delay={0.1} />

        {/* ২. এভিয়েশন প্রজেক্ট - ২x১ (Row 1) */}
        <AiNlpProjectsCard delay={0.1} className="md:col-span-2 md:row-span-1 min-h-[200px] md:min-h-[200px] lg:min-h-0 lg:h-full" />

        {/* ৩. ML/AI স্কিলস - ২x১ (Row 1) */}
        <WebProjectsCard delay={0.2} className="md:col-span-2 md:row-span-1 h-full min-h-[200px] md:min-h-[200px] lg:min-h-0 lg:h-full" />

        {/* ৪. স্কিল কার্ড - ২x১ (Row 2) */}
        <Skill delay={0.4} className="md:col-span-2 md:row-span-1" />

        {/* ৫. এচিভমেন্ট কার্ড - ১x২ (Row 2-3) */}
        <AchievementCard delay={0.5} />

        {/* ৬. টুইটার কার্ড - ১x১ (Row 2) */}
        <TwitterCard delay={0.6} className="min-h-[150px] md:min-h-[200px] lg:min-h-0 lg:h-full"/>

        {/* ৭. এডুকেশন - ২x১ (Row 3) */}
        <EducationCard delay={0.7} className="md:col-span-2 md:row-span-1 min-h-[200px] md:min-h-[200px] lg:min-h-0 lg:h-full"/>

        {/* ৮. সফট স্কিলস কার্ড - ২x১ (Row 3) */}
        <SoftSkillsCard delay={0.8} className=" min-h-[170px] md:min-h-[200px] lg:min-h-0 lg:h-full"/>

        {/* ৯. Volunteer & Research - */}
        <div className="md:col-span-1 md:row-span-2 grid grid-rows-[3fr_1fr] gap-3 md:gap-4">
          <ResearchCard delay={0.9} />
          <ClubCard delay={0.95} className="min-h-[100px] md:min-h-[150px] lg:min-h-0 lg:h-full"/>
        </div>

        {/* ১০. Resume - ১x১ (Row 4) */}
        <ResumeCards delay={1.0} className="min-h-[48px] md:min-h-[200px] lg:min-h-0 lg:h-full" />

        {/* ১১. Tools - ১x১ (Row 4) */}
        <ToolsCard delay={1.1} />

        {/* ১২. Stats - ১x১ (Row 4) */}
        <StatsCard delay={1.2} />

        {/* ১৩. Socials - ১x১ (Row 4) */}
        <ConnectCard delay={1.3} />

        {/* ১৪. Contact Button - ১x১ (Row 4) */}
        <ContactCard delay={1.4} className="min-h-[250px] md:min-h-[200px] lg:min-h-0 lg:h-full" />

      </div>
    </div>
  );
};

export default Home;