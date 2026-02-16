import React, { useState, useEffect } from "react";
import { Check, AlertCircle, RotateCcw, Activity, Wind } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { motion, AnimatePresence } from "framer-motion";
import asthmaIcon from "@/assets/asthma-icon.png";
import spirometryIcon from "@/assets/spirometry-icon.png";

type Criterion = {
  id: string;
  label: string;
  options: { label: string; points: number }[];
};

const criteria: Criterion[] = [
  {
    id: "suprasternal_retraction",
    label: "Suprasternal Retractions",
    options: [
      { label: "Absent", points: 0 },
      { label: "Present", points: 2 },
    ],
  },
  {
    id: "scalene_contraction",
    label: "Scalene Muscle Contraction",
    options: [
      { label: "Absent", points: 0 },
      { label: "Present", points: 2 },
    ],
  },
  {
    id: "air_entry",
    label: "Air Entry",
    options: [
      { label: "Normal", points: 0 },
      { label: "Decreased at bases", points: 1 },
      { label: "Widespread decrease", points: 2 },
      { label: "Absent/Minimal", points: 3 },
    ],
  },
  {
    id: "wheezing",
    label: "Wheezing",
    options: [
      { label: "Absent", points: 0 },
      { label: "Expiratory only", points: 1 },
      { label: "Inspiratory & Expiratory", points: 2 },
      { label: "Audible without stethoscope / Silent chest", points: 3 },
    ],
  },
  {
    id: "oxygen_saturation",
    label: "O2 Saturation (Room Air)",
    options: [
      { label: "≥ 95%", points: 0 },
      { label: "92 - 94%", points: 1 },
      { label: "< 92%", points: 2 },
    ],
  },
];

export default function PRAMCalculator() {
  const [selectedPoints, setSelectedPoints] = useState<Record<string, number>>({});
  const [score, setScore] = useState(0);

  useEffect(() => {
    const newScore = Object.values(selectedPoints).reduce((acc, pts) => acc + pts, 0);
    setScore(newScore);
  }, [selectedPoints]);

  const selectOption = (criterionId: string, points: number) => {
    setSelectedPoints((prev) => ({
      ...prev,
      [criterionId]: points,
    }));
  };

  const reset = () => {
    setSelectedPoints({});
  };

  const getRiskGroup = (score: number) => {
    if (score >= 8) return { label: "Severe", color: "text-red-600", bg: "bg-red-50", border: "border-red-200" };
    if (score >= 4) return { label: "Moderate", color: "text-orange-600", bg: "bg-orange-50", border: "border-orange-200" };
    return { label: "Mild", color: "text-green-600", bg: "bg-green-50", border: "border-green-200" };
  };

  const risk = getRiskGroup(score);

  return (
    <div className="w-full max-w-4xl mx-auto space-y-8">
      {/* Schedule Header */}
      <div className="flex items-center justify-between mb-2">
        <div className="flex items-center gap-4">
          <div className="bg-primary/10 p-2 rounded-xl border border-primary/20">
            <img src={asthmaIcon} alt="Asthma" className="w-10 h-10 object-contain" />
          </div>
          <div>
            <h2 className="text-4xl font-black text-slate-900 tracking-tighter uppercase italic">PRAM     FOR  ASTHMA</h2>
            <div className="flex items-center gap-2 text-primary font-bold text-xs tracking-widest uppercase">
              <Wind className="w-3 h-3" />
              Pediatric Respiratory Assessment Measure
            </div>
          </div>
        </div>
        <div className="hidden sm:block">
           <img src={spirometryIcon} alt="Spirometry" className="w-12 h-12 opacity-50 grayscale hover:grayscale-0 transition-all cursor-help" />
        </div>
      </div>
      <Card className="border-2 border-slate-900 shadow-[8px_8px_0px_0px_rgba(15,23,42,1)] overflow-hidden rounded-none">
        <div className="grid grid-cols-[1fr_auto] bg-slate-900 text-white font-bold uppercase tracking-tighter text-sm py-3 px-6">
          <div>CLINICAL FEATURE</div>
          <div className="text-center px-4">SCORE OPTIONS</div>
        </div>
        
        <CardContent className="p-0">
          <div className="divide-y-2 divide-slate-900">
            {criteria.map((criterion) => (
              <div 
                key={criterion.id}
                className="grid grid-cols-1 md:grid-cols-[1fr_auto] items-stretch transition-all"
              >
                <div className="py-6 px-6 border-b-2 md:border-b-0 md:border-r-2 border-slate-900 bg-slate-50/50">
                  <div className="font-bold text-xl leading-tight uppercase tracking-tight text-slate-900">
                    {criterion.label}
                  </div>
                </div>
                
                <div className="flex flex-wrap items-center justify-start md:justify-end gap-2 p-4 bg-white min-w-[300px]">
                  {criterion.options.map((option) => (
                    <button
                      key={option.label}
                      onClick={() => selectOption(criterion.id, option.points)}
                      className={cn(
                        "px-4 py-2 text-sm font-black border-2 border-slate-900 transition-all uppercase tracking-tight",
                        selectedPoints[criterion.id] === option.points 
                          ? "bg-primary text-white shadow-[2px_2px_0px_0px_rgba(15,23,42,1)] translate-x-[-1px] translate-y-[-1px]" 
                          : "bg-white text-slate-900 hover:bg-slate-50"
                      )}
                    >
                      {option.label} ({option.points})
                    </button>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
      <div className="flex justify-center">
        <Button 
          variant="outline" 
          onClick={reset} 
          className="rounded-none border-2 border-slate-900 font-bold uppercase tracking-widest hover:bg-slate-900 hover:text-white transition-all shadow-[4px_4px_0px_0px_rgba(15,23,42,1)] active:translate-x-[2px] active:translate-y-[2px] active:shadow-none"
        >
          <RotateCcw className="mr-2 h-4 w-4" /> Reset PRAM Score
        </Button>
      </div>
      <AnimatePresence mode="wait">
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          key={score}
          transition={{ type: "spring", stiffness: 400, damping: 20 }}
        >
          <Card className={cn("border-4 shadow-[12px_12px_0px_0px_rgba(15,23,42,1)] rounded-none", risk.border, risk.bg)}>
            <CardContent className="p-8 grid md:grid-cols-2 gap-8 items-center">
              <div className="space-y-2 border-b-2 md:border-b-0 md:border-r-2 border-slate-200 pb-6 md:pb-0 md:pr-8">
                <p className="text-xs font-black uppercase tracking-[0.2em] text-slate-400">PRAM TOTAL SCORE</p>
                <div className="text-7xl font-black text-slate-900 tabular-nums tracking-tighter">
                  {score} <span className="text-2xl font-bold text-slate-500 uppercase">PTS</span>
                </div>
              </div>

              <div className="text-left md:pl-8 space-y-3">
                <p className="text-xs font-black uppercase tracking-[0.2em] text-slate-400">SEVERITY INDEX</p>
                <div className={cn("text-5xl font-black uppercase tracking-tighter leading-none italic", risk.color)}>
                  {risk.label}
                </div>
                <div className="flex items-center gap-2 text-slate-500 font-bold text-sm">
                  {score >= 8 ? <AlertCircle className="h-6 w-6 text-red-500" /> : <Check className="h-6 w-6 text-green-500" />}
                  <span className="uppercase">
                    {score >= 8 ? "URGENT INTERVENTION REQUIRED" : score >= 4 ? "INTENSIVE TREATMENT" : "ROUTINE MANAGEMENT"}
                  </span>
                </div>
              </div>
            </CardContent>
          </Card>
        </motion.div>
      </AnimatePresence>
      <div className="border-l-4 border-slate-200 pl-6 py-2 max-w-xl italic">
        <p className="text-sm font-medium text-slate-500 leading-relaxed">
          The Pediatric Respiratory Assessment Measure (PRAM) is a validated 12-point clinical score used to capture the severity of airway obstruction in children with asthma.
        </p>
      </div>
    </div>
  );
}
