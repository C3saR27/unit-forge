import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";

const WarMap = () => {
  const upcomingMissions = [
    { 
      name: "Big Pine Lakes", 
      date: "Mar 15", 
      distance: "8.2 mi", 
      elevation: "2,100 ft", 
      status: "planned",
      difficulty: "Advanced"
    },
    { 
      name: "Sequoia Backcountry", 
      date: "Apr 22", 
      distance: "15.6 mi", 
      elevation: "3,800 ft", 
      status: "scouting",
      difficulty: "Expert"
    },
  ];

  const sideHustles = [
    { name: "Bin Collection", earnings: "$180", status: "active", weekly: "$45" },
    { name: "Car Detailing", earnings: "$320", status: "active", weekly: "$80" },
    { name: "Food Delivery", earnings: "$95", status: "pending", weekly: "$24" },
  ];

  return (
    <section className="py-20 px-6">
      <div className="max-w-6xl mx-auto">
        {/* Section Header */}
        <div className="text-center mb-12">
          <Badge variant="outline" className="mb-4 border-accent/30 text-accent">
            MISSION PLANNING
          </Badge>
          <h2 className="text-4xl font-bold mb-4">War Map</h2>
          <p className="text-muted-foreground">
            Adventure planning, budget tracking, and mission logistics.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Adventure Planning */}
          <div>
            <h3 className="text-2xl font-semibold mb-6 flex items-center gap-2">
              <span className="text-primary">🏔️</span>
              Upcoming Missions
            </h3>
            
            <div className="space-y-4 mb-6">
              {upcomingMissions.map((mission, index) => (
                <Card key={index} className="p-4 bg-card/30 backdrop-blur-sm border-border/50 hover:border-primary/30 transition-all">
                  <div className="flex justify-between items-start mb-3">
                    <div>
                      <h4 className="font-semibold text-lg">{mission.name}</h4>
                      <p className="text-muted-foreground text-sm">{mission.date}</p>
                    </div>
                    <Badge 
                      variant="outline" 
                      className={mission.difficulty === 'Expert' ? 'border-destructive/30 text-destructive' : 'border-warning/30 text-warning'}
                    >
                      {mission.difficulty}
                    </Badge>
                  </div>
                  
                  <div className="grid grid-cols-2 gap-4 mb-4">
                    <div>
                      <span className="text-xs text-muted-foreground uppercase tracking-wide">Distance</span>
                      <div className="font-semibold text-primary">{mission.distance}</div>
                    </div>
                    <div>
                      <span className="text-xs text-muted-foreground uppercase tracking-wide">Elevation</span>
                      <div className="font-semibold text-accent">{mission.elevation}</div>
                    </div>
                  </div>

                  <Button 
                    variant={mission.status === 'planned' ? 'tactical' : 'operator'} 
                    size="sm" 
                    className="w-full"
                  >
                    {mission.status === 'planned' ? 'VIEW PLAN' : 'CONTINUE SCOUTING'}
                  </Button>
                </Card>
              ))}
            </div>

            <Button variant="mission" className="w-full">
              ADD NEW MISSION
            </Button>
          </div>

          {/* Budget & Hustles */}
          <div>
            <h3 className="text-2xl font-semibold mb-6 flex items-center gap-2">
              <span className="text-success">💰</span>
              Resource Management
            </h3>

            {/* Budget Overview */}
            <Card className="p-6 mb-6 bg-success/10 border-success/30">
              <h4 className="font-semibold mb-4 text-success">Monthly War Chest</h4>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <div className="text-2xl font-bold text-success">$595</div>
                  <div className="text-sm text-muted-foreground">Total Earned</div>
                </div>
                <div>
                  <div className="text-2xl font-bold text-accent">$149</div>
                  <div className="text-sm text-muted-foreground">Weekly Avg</div>
                </div>
              </div>
            </Card>

            {/* Side Hustles */}
            <div className="space-y-4">
              <h4 className="font-semibold flex items-center gap-2">
                <span>⚡</span>
                Active Operations
              </h4>
              
              {sideHustles.map((hustle, index) => (
                <Card key={index} className="p-4 bg-card/30 backdrop-blur-sm">
                  <div className="flex justify-between items-center mb-2">
                    <h5 className="font-semibold">{hustle.name}</h5>
                    <div className={`w-2 h-2 rounded-full ${
                      hustle.status === 'active' ? 'bg-success' : 'bg-warning'
                    }`} />
                  </div>
                  
                  <div className="grid grid-cols-2 gap-4 text-sm">
                    <div>
                      <span className="text-muted-foreground">Total</span>
                      <div className="font-semibold text-success">{hustle.earnings}</div>
                    </div>
                    <div>
                      <span className="text-muted-foreground">Weekly</span>
                      <div className="font-semibold text-accent">{hustle.weekly}</div>
                    </div>
                  </div>
                </Card>
              ))}
            </div>

            <Button variant="outline" className="w-full mt-4">
              ADD HUSTLE
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default WarMap;