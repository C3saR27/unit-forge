import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";

const MasteryDashboard = () => {
  const metrics = [
    { label: "Weight", value: "175", unit: "lbs", target: "170", progress: 70, color: "text-primary" },
    { label: "Body Fat", value: "12", unit: "%", target: "10", progress: 80, color: "text-success" },
    { label: "Sleep", value: "7.5", unit: "hrs", target: "8", progress: 94, color: "text-accent" },
    { label: "Water", value: "3.2", unit: "L", target: "4", progress: 80, color: "text-primary" },
  ];

  const supplements = [
    { name: "Creatine", dosage: "5g", time: "Post-workout", status: "active" },
    { name: "Omega-3", dosage: "2g", time: "Morning", status: "active" },
    { name: "Vitamin D", dosage: "2000 IU", time: "Morning", status: "pending" },
  ];

  return (
    <section className="py-20 px-6 bg-secondary/20">
      <div className="max-w-6xl mx-auto">
        {/* Section Header */}
        <div className="text-center mb-12">
          <Badge variant="outline" className="mb-4 border-success/30 text-success">
            COMMAND CENTER
          </Badge>
          <h2 className="text-4xl font-bold mb-4">Self-Mastery Dashboard</h2>
          <p className="text-muted-foreground">
            Central control panel for your physical and mental optimization.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Live Metrics */}
          <div className="lg:col-span-2">
            <h3 className="text-2xl font-semibold mb-6 flex items-center gap-2">
              <span className="text-success">📊</span>
              Live Metrics
            </h3>
            
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-8">
              {metrics.map((metric, index) => (
                <Card key={index} className="p-4 bg-card/30 backdrop-blur-sm border-border/50">
                  <div className="flex justify-between items-start mb-3">
                    <div>
                      <h4 className="font-semibold text-foreground">{metric.label}</h4>
                      <div className="flex items-baseline gap-1">
                        <span className={`text-2xl font-bold ${metric.color}`}>
                          {metric.value}
                        </span>
                        <span className="text-sm text-muted-foreground">{metric.unit}</span>
                      </div>
                    </div>
                    <Badge variant="outline" className="text-xs">
                      Target: {metric.target}{metric.unit}
                    </Badge>
                  </div>
                  <Progress value={metric.progress} className="h-2" />
                  <div className="text-xs text-muted-foreground mt-2">
                    {metric.progress}% to target
                  </div>
                </Card>
              ))}
            </div>

            {/* Dopamine Recovery Score */}
            <Card className="p-6 bg-gradient-to-r from-primary/10 to-success/10 border-primary/30">
              <div className="flex items-center justify-between mb-4">
                <h4 className="text-xl font-semibold">Dopamine Recovery Score</h4>
                <Badge variant="outline" className="bg-success/20 text-success border-success/30">
                  OPTIMAL
                </Badge>
              </div>
              <div className="flex items-center gap-4">
                <div className="text-4xl font-bold text-success">87%</div>
                <div className="flex-1">
                  <Progress value={87} className="h-3 bg-secondary" />
                  <p className="text-sm text-muted-foreground mt-2">
                    Based on screen time, sleep, and discipline metrics
                  </p>
                </div>
              </div>
            </Card>
          </div>

          {/* Supplements & Protocols */}
          <div>
            <h3 className="text-2xl font-semibold mb-6 flex items-center gap-2">
              <span className="text-accent">🧪</span>
              Active Protocols
            </h3>
            
            <div className="space-y-4">
              {supplements.map((supplement, index) => (
                <Card key={index} className="p-4 bg-card/30 backdrop-blur-sm">
                  <div className="flex items-center justify-between mb-2">
                    <h4 className="font-semibold">{supplement.name}</h4>
                    <div className={`w-2 h-2 rounded-full ${
                      supplement.status === 'active' ? 'bg-success' : 'bg-warning'
                    }`} />
                  </div>
                  <div className="text-sm text-muted-foreground">
                    <div>{supplement.dosage}</div>
                    <div>{supplement.time}</div>
                  </div>
                </Card>
              ))}
            </div>

            {/* Macro Tracking */}
            <Card className="p-4 mt-6 bg-accent/10 border-accent/30">
              <h4 className="font-semibold mb-3 text-accent">Cut Mode Active</h4>
              <div className="space-y-2 text-sm">
                <div className="flex justify-between">
                  <span>Calories</span>
                  <span className="font-semibold">1,847 / 2,100</span>
                </div>
                <div className="flex justify-between">
                  <span>Protein</span>
                  <span className="font-semibold">142g / 160g</span>
                </div>
                <div className="flex justify-between">
                  <span>Carbs</span>
                  <span className="font-semibold">89g / 120g</span>
                </div>
              </div>
            </Card>
          </div>
        </div>
      </div>
    </section>
  );
};

export default MasteryDashboard;