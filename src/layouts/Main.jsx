import { Outlet } from "react-router-dom";

const Main = () => {
  return (
    <div className="min-h-screen bg-[#060606] text-white selection:bg-purple-500/30 relative">
      
      
      <main>
        <Outlet /> 
      </main>

    </div>
  );
};

export default Main;