import HeroSection from "@/components/HeroSection";
import UnitTracker from "@/components/UnitTracker";
import MasteryDashboard from "@/components/MasteryDashboard";
import WarMap from "@/components/WarMap";

const Index = () => {
  return (
    <div className="min-h-screen bg-background">
      <HeroSection />
      <UnitTracker />
      <MasteryDashboard />
      <WarMap />
    </div>
  );
};

export default Index;
