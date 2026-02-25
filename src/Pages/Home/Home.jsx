import React from 'react';
import BentoCard from '../../components/ui/BentoCard';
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
    // md:h-screen দিয়ে ডেস্কটপে স্ক্রল বন্ধ করা হয়েছে
    <div className="w-full min-h-screen md:h-screen bg-[#060606] text-white p-2 md:p-4 flex items-center justify-center overflow-hidden font-sans">
      
      {/* ৬ কলাম এবং ৪ সারির গ্রিড (Total 24 Blocks) */}
      <div className="w-full h-full max-w-[1450px] grid grid-cols-1 md:grid-cols-6 md:grid-rows-4 gap-3 md:gap-4">
        
        {/* ১. হিরো সেকশন - ২x২ ব্লক (Row 1-2) */}
       {/* ১. হিরো সেকশন এবং ইন-কার্ড নেভিগেশন - ২x২ ব্লক (Row 1-2) */}
       {/* ১. হিরো সেকশন - ২x২ ব্লক (Row 1-2) */}
        <HeroCard delay={0.1} />

        {/* ২. এভিয়েশন প্রজেক্ট - ২x১ ব্লক (Row 1) */}
        <div className="md:col-span-2 md:row-span-1">
          <AiNlpProjectsCard delay={0.1} />
        </div>

        {/* ৩. ML/AI স্কিলস - ২x১ ব্লক (Row 1) */}
        <div className="md:col-span-2 md:row-span-1">
           <WebProjectsCard delay={0.2} className="h-full" />
        </div>

        {/* ৪. নেচার-নেস্ট প্রজেক্ট - ২x১ ব্লক (Row 2) */}
        <Skill delay={0.4} className="md:col-span-2 md:row-span-1" />

        {/* ৫. বাংলা চ্যাটবট - ১x২ লম্বা কার্ড (Row 2-3) */}
        <AchievementCard delay={0.5} />

        {/* ৬. মেডিকেল এআই - ১x১ ছোট কার্ড (Row 2) */}
        <TwitterCard delay={0.6} />
        {/* ৭. এডুকেশন - ২x১ ব্লক (Row 3) */}
        <EducationCard delay={0.7} />

        {/* ৮. কন্ট্যাক্ট কার্ড - ২x১ ব্লক (Row 3) */}
        <SoftSkillsCard delay={0.8} />

        {/* ৯. Volunteer & Research - ১x২ লম্বা জায়গাকে ৭৫% এবং ২৫% ভাগে ভাগ করা হয়েছে (Row 3-4) */}
        <div className="md:col-span-1 md:row-span-2 grid grid-rows-[3fr_1fr] gap-3 md:gap-4">
  {/* ৭৫% অংশ (Research) */}
  <ResearchCard delay={0.9} />
  
  {/* ২৫% অংশ (Volunteer/Club) */}
  <ClubCard delay={0.95} />
</div>

        {/* ১০. Resume - ১x১ ব্লককে ২ টি রো তে ভাগ করা হয়েছে (Row 4) */}
        <ResumeCards delay={1.0} />

        {/* ১১. Tools প্রজেক্ট - ১x১ ব্লক (Row 4) */}
        <ToolsCard delay={1.1} />

        {/* ১২. Soft Skills - ১x১ ব্লক (Row 4) */}
        <StatsCard delay={1.2} />

        {/* ১৩. Socials - ১x১ ব্লক (Row 4) */}
        <ConnectCard delay={1.3} />

        {/* ১৪. Contact Button - ১x১ ব্লক (Row 4) */}
        <ContactCard delay={1.4} />

      </div>
    </div>
  );
};

export default Home;