import React, { useState, useEffect } from "react";
import { Check, AlertCircle, RotateCcw, Activity, Droplets } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { motion, AnimatePresence } from "framer-motion";
import bleedingIcon from "@/assets/bleeding-icon.png";
import kidneyIcon from "@/assets/kidney-icon.png";

type Criterion = {
  id: string;
  label: string;
  points: number;
  description?: string;
};

const criteria: Criterion[] = [
  {
    id: "hypertension",
    label: "Hypertension",
    description: "Uncontrolled, >160 mmHg systolic",
    points: 1,
  },
  {
    id: "renal_disease",
    label: "Abnormal Renal Function",
    description: "Dialysis, transplant, or Cr >2.26 mg/dL",
    points: 1,
  },
  {
    id: "liver_disease",
    label: "Abnormal Liver Function",
    description: "Cirrhosis or bilirubin >2x normal with AST/ALT >3x normal",
    points: 1,
  },
  {
    id: "stroke",
    label: "Stroke History",
    points: 1,
  },
  {
    id: "bleeding",
    label: "Bleeding History or Predisposition",
    description: "Anemia or previous major bleed",
    points: 1,
  },
  {
    id: "labile_inr",
    label: "Labile INR",
    description: "Unstable/high INRs, time in therapeutic range <60%",
    points: 1,
  },
  {
    id: "elderly",
    label: "Elderly",
    description: "Age > 65 years",
    points: 1,
  },
  {
    id: "drugs",
    label: "Drugs (Antiplatelets/NSAIDs)",
    description: "Aspirin, clopidogrel, or NSAIDs",
    points: 1,
  },
  {
    id: "alcohol",
    label: "Alcohol Use",
    description: "≥ 8 drinks per week",
    points: 1,
  },
];

export default function HasBledCalculator() {
  const [selectedCriteria, setSelectedCriteria] = useState<Record<string, boolean>>({});
  const [score, setScore] = useState(0);

  useEffect(() => {
    const newScore = Object.entries(selectedCriteria).reduce((acc, [id, selected]) => {
      if (!selected) return acc;
      const criterion = criteria.find(c => c.id === id);
      return acc + (criterion?.points || 0);
    }, 0);
    setScore(newScore);
  }, [selectedCriteria]);

  const toggleCriterion = (id: string) => {
    setSelectedCriteria((prev) => ({
      ...prev,
      [id]: !prev[id],
    }));
  };

  const reset = () => {
    setSelectedCriteria({});
  };

  const getRiskGroup = (score: number) => {
    if (score >= 3) return { label: "High Risk", color: "text-red-600", bg: "bg-red-50", border: "border-red-200" };
    return { label: "Low to Moderate Risk", color: "text-green-600", bg: "bg-green-50", border: "border-green-200" };
  };

  const risk = getRiskGroup(score);

  return (
    <div className="w-full max-w-3xl mx-auto space-y-8">
      {/* Schedule Header */}
      <div className="flex items-center justify-between mb-2">
        <div className="flex items-center gap-4">
          <div className="bg-red-50 p-2 rounded-xl border border-red-100">
            <img src={bleedingIcon} alt="Bleeding" className="w-10 h-10 object-contain" />
          </div>
          <div>
            <h2 className="text-4xl font-black text-slate-900 tracking-tighter uppercase italic">HAS-BLED SCORE</h2>
            <div className="flex items-center gap-2 text-red-600 font-bold text-xs tracking-widest uppercase">
              <Droplets className="w-3 h-3" />
              Major Bleeding Risk Assessment
            </div>
          </div>
        </div>
        <div className="hidden sm:block">
           <img src={kidneyIcon} alt="Renal" className="w-12 h-12 opacity-50 grayscale hover:grayscale-0 transition-all cursor-help" />
        </div>
      </div>

      <Card className="border-2 border-slate-900 shadow-[8px_8px_0px_0px_rgba(15,23,42,1)] overflow-hidden rounded-none">
        <div className="grid grid-cols-[1fr_100px] bg-slate-900 text-white font-bold uppercase tracking-tighter text-sm py-3 px-6">
          <div>CLINICAL CHARACTERISTIC</div>
          <div className="text-center">POINTS</div>
        </div>
        
        <CardContent className="p-0">
          <div className="divide-y-2 divide-slate-900">
            {criteria.map((criterion) => (
              <motion.div 
                key={criterion.id}
                className={cn(
                  "grid grid-cols-[1fr_100px] items-center transition-all cursor-pointer group",
                  selectedCriteria[criterion.id] ? "bg-red-600 text-white" : "hover:bg-slate-50"
                )}
                onClick={() => toggleCriterion(criterion.id)}
              >
                <div className="py-4 px-6 border-r-2 border-slate-900">
                  <div className="font-bold text-lg leading-tight uppercase tracking-tight">
                    {criterion.label}
                  </div>
                  {criterion.description && (
                    <div className={cn(
                      "text-xs mt-1 font-medium",
                      selectedCriteria[criterion.id] ? "text-red-100" : "text-slate-500"
                    )}>
                      {criterion.description}
                    </div>
                  )}
                </div>
                
                <div className="text-center font-black text-2xl flex items-center justify-center h-full tabular-nums">
                  +{criterion.points}
                </div>
              </motion.div>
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
          <RotateCcw className="mr-2 h-4 w-4" /> Reset Score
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
                <p className="text-xs font-black uppercase tracking-[0.2em] text-slate-400">TOTAL SCORE</p>
                <div className="text-7xl font-black text-slate-900 tabular-nums tracking-tighter">
                  {score} <span className="text-2xl font-bold text-slate-500 uppercase">PTS</span>
                </div>
              </div>

              <div className="text-left md:pl-8 space-y-3">
                <p className="text-xs font-black uppercase tracking-[0.2em] text-slate-400">BLEEDING RISK</p>
                <div className={cn("text-4xl font-black uppercase tracking-tighter leading-none italic", risk.color)}>
                  {risk.label}
                </div>
                <div className="flex items-center gap-2 text-slate-500 font-bold text-sm">
                  {score >= 3 ? <AlertCircle className="h-5 w-5 text-red-500" /> : <Check className="h-5 w-5 text-green-500" />}
                  <span className="uppercase">
                    {score >= 3 ? "CAUTION: HIGH BLEEDING RISK" : "STANDARD RISK PROFILE"}
                  </span>
                </div>
              </div>
            </CardContent>
          </Card>
        </motion.div>
      </AnimatePresence>
      
      <div className="border-l-4 border-red-200 pl-6 py-2 max-w-xl italic">
        <p className="text-sm font-medium text-slate-500 leading-relaxed">
          The HAS-BLED score is a tool to assess the 1-year risk of major bleeding in patients with atrial fibrillation. A score ≥3 indicates "high risk," and caution should be exercised.
        </p>
      </div>
    </div>
  );
}
