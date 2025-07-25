import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";

const UnitTracker = () => {
  const dailyMissions = [
    { id: 1, name: "0500 Wake Up", completed: true, xp: 50, streak: 7 },
    { id: 2, name: "Cold Shower", completed: true, xp: 30, streak: 5 },
    { id: 3, name: "Workout", completed: false, xp: 100, streak: 3 },
    { id: 4, name: "Read 30min", completed: false, xp: 40, streak: 12 },
    { id: 5, name: "Journal", completed: false, xp: 25, streak: 8 },
    { id: 6, name: "2200 Sleep", completed: false, xp: 35, streak: 4 },
  ];

  const completedMissions = dailyMissions.filter(m => m.completed).length;
  const totalXP = dailyMissions.filter(m => m.completed).reduce((sum, m) => sum + m.xp, 0);
  const progressPercent = (completedMissions / dailyMissions.length) * 100;

  return (
    <section className="py-20 px-6">
      <div className="max-w-4xl mx-auto">
        {/* Section Header */}
        <div className="text-center mb-12">
          <Badge variant="outline" className="mb-4 border-primary/30 text-primary">
            DAILY OPERATIONS
          </Badge>
          <h2 className="text-4xl font-bold mb-4">Unit Tracker</h2>
          <p className="text-muted-foreground">
            Military-grade daily routines. Complete missions, earn XP, maintain streaks.
          </p>
        </div>

        {/* Daily Progress Overview */}
        <Card className="p-6 mb-8 bg-card/50 backdrop-blur-sm border-primary/20">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-6">
            <div className="text-center">
              <div className="text-3xl font-bold text-primary">{completedMissions}/{dailyMissions.length}</div>
              <div className="text-sm text-muted-foreground uppercase tracking-wide">MISSIONS</div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold text-success">{totalXP}</div>
              <div className="text-sm text-muted-foreground uppercase tracking-wide">XP EARNED</div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold text-accent">{Math.round(progressPercent)}%</div>
              <div className="text-sm text-muted-foreground uppercase tracking-wide">COMPLETE</div>
            </div>
          </div>
          
          <Progress value={progressPercent} className="h-3 bg-secondary" />
        </Card>

        {/* Mission List */}
        <div className="space-y-4">
          {dailyMissions.map((mission) => (
            <Card 
              key={mission.id} 
              className={`p-4 bg-card/30 backdrop-blur-sm transition-all hover:bg-card/50 ${
                mission.completed 
                  ? 'border-success/30 bg-success/5' 
                  : 'border-border hover:border-primary/30'
              }`}
            >
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-4">
                  <div className={`w-4 h-4 rounded-full border-2 ${
                    mission.completed 
                      ? 'bg-success border-success' 
                      : 'border-muted-foreground'
                  }`} />
                  
                  <div>
                    <h3 className={`font-semibold ${
                      mission.completed ? 'text-success line-through' : 'text-foreground'
                    }`}>
                      {mission.name}
                    </h3>
                    <div className="flex items-center gap-3 mt-1">
                      <span className="text-sm text-accent">+{mission.xp} XP</span>
                      <span className="text-sm text-muted-foreground">
                        🔥 {mission.streak} streak
                      </span>
                    </div>
                  </div>
                </div>

                <Button 
                  variant={mission.completed ? "outline" : "tactical"} 
                  size="sm"
                  disabled={mission.completed}
                >
                  {mission.completed ? "COMPLETE" : "EXECUTE"}
                </Button>
              </div>
            </Card>
          ))}
        </div>

        {/* Penalty Alert */}
        <Card className="p-4 mt-8 bg-destructive/10 border-destructive/30">
          <div className="flex items-center gap-3">
            <div className="text-destructive text-xl">⚠️</div>
            <div>
              <h4 className="font-semibold text-destructive">Missed Mission Penalty</h4>
              <p className="text-sm text-muted-foreground">
                Incomplete missions result in push-up penalties. Stay disciplined.
              </p>
            </div>
          </div>
        </Card>
      </div>
    </section>
  );
};

export default UnitTracker;