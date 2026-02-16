import { Link, Route, Switch } from "wouter";
import HasBledCalculator from "@/components/HasBledCalculator";
import medicalBg from "@/assets/medical-bg.png";
import { Info } from "lucide-react";

export default function Home() {
  return (
    <div className="min-h-screen bg-slate-50 relative font-sans">
      {/* Background Image Overlay */}
      <div 
        className="fixed inset-0 z-0 opacity-40 pointer-events-none mix-blend-multiply"
        style={{
          backgroundImage: `url(${medicalBg})`,
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          backgroundAttachment: 'fixed'
        }}
      />
      
      {/* Header */}
      <header className="relative z-10 bg-white/80 backdrop-blur-md border-b border-slate-200 sticky top-0">
        <div className="max-w-6xl mx-auto px-6 h-16 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <h1 className="font-display font-bold text-xl text-slate-900 tracking-tight">MedCalc<span className="text-primary">Pro</span></h1>
          </div>
          <div className="flex items-center gap-4">
            <div className="hidden sm:flex flex-col items-end mr-4">
               <span className="text-[10px] font-black uppercase tracking-widest text-slate-900">MedCalcPro</span>
               <span className="text-[10px] font-black uppercase tracking-widest text-blue-600">Group 3 Project MED221</span>
            </div>
            <nav className="hidden md:flex gap-6 text-sm font-medium text-slate-600">
              <a href="#" className="hover:text-primary transition-colors uppercase tracking-widest font-bold">YAZEED</a>
              <a href="#" className="hover:text-primary transition-colors uppercase tracking-widest font-bold">Guidelines</a>
            </nav>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="relative z-10 max-w-6xl mx-auto px-6 py-12">
        <div className="grid lg:grid-cols-[1fr_300px] gap-12 items-start">
          
          {/* Calculator Section */}
          <div className="space-y-8">
            <div className="space-y-2">
              <h2 className="text-3xl font-bold font-display text-slate-900 uppercase tracking-tighter">HAS-BLED Score Assessment</h2>
              <p className="text-slate-600 text-lg leading-relaxed max-w-2xl">
                Estimating the 1-year risk of major bleeding in patients with atrial fibrillation to inform anticoagulation therapy.
              </p>
            </div>
            
            <HasBledCalculator />
          </div>

          {/* Sidebar Info */}
          <div className="space-y-6 lg:sticky lg:top-24">
            <div className="bg-white rounded-none border-2 border-slate-900 p-6 space-y-4 shadow-[6px_6px_0px_0px_rgba(15,23,42,1)]">
              <h3 className="font-black text-slate-900 flex items-center gap-2 uppercase italic tracking-tighter text-xl">
                <Info className="h-5 w-5 text-red-600" />
                Score Guide
              </h3>
              <div className="space-y-3 text-sm font-bold">
                <div className="flex justify-between items-center pb-2 border-b-2 border-slate-100">
                  <span className="text-slate-600 uppercase">High Risk (≥3)</span>
                  <span className="font-black text-red-600">Major Caution</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-slate-600 uppercase">Standard (0-2)</span>
                  <span className="font-black text-green-600">Routine Care</span>
                </div>
              </div>
            </div>

            <div className="bg-red-600 text-white rounded-none border-2 border-slate-900 p-6 space-y-4 shadow-[6px_6px_0px_0px_rgba(15,23,42,1)]">
              <h3 className="font-black uppercase italic tracking-tighter text-xl underline decoration-2 underline-offset-4">Clinical Pearl</h3>
              <p className="text-sm text-red-50 font-medium leading-relaxed">
                A high HAS-BLED score should not be used to withhold anticoagulation but rather to identify and address reversible bleeding risk factors.
              </p>
            </div>
          </div>

        </div>
      </main>
    </div>
  );
}
