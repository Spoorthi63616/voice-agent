import { useState } from "react";
import { VoiceReceptionist } from "./components/VoiceReceptionist";
import { ClinicDashboard } from "./components/ClinicDashboard";
import { Stethoscope } from "lucide-react";

export default function App() {
  const [refreshKey, setRefreshKey] = useState(0);

  const handleRefresh = () => {
    setRefreshKey((prev) => prev + 1);
  };

  return (
    <div className="min-h-screen bg-slate-50 font-sans text-slate-900">
      {/* Header */}
      <header className="bg-white border-b border-slate-200 sticky top-0 z-10">
        <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="bg-emerald-600 p-2 rounded-xl">
              <Stethoscope className="w-6 h-6 text-white" />
            </div>
            <div>
              <h1 className="text-xl font-bold tracking-tight">Health Clinic</h1>
              <p className="text-xs text-slate-500 font-medium uppercase tracking-widest">Autonomous Intake System</p>
            </div>
          </div>
          <div className="hidden md:flex items-center gap-6 text-sm font-medium text-slate-500">
            <span className="flex items-center gap-2">
              <div className="w-2 h-2 bg-emerald-500 rounded-full" />
              System Online
            </span>
            <span>Support: 1-800-CLINIC</span>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-6 py-12">
        <div className="grid lg:grid-cols-[400px_1fr] gap-12 items-start">
          {/* Left Column: Voice Interface */}
          <div className="lg:sticky lg:top-32">
            <VoiceReceptionist onAppointmentBooked={handleRefresh} />
            
            <div className="mt-8 p-6 bg-emerald-900 rounded-3xl text-emerald-50 shadow-xl">
              <h3 className="font-bold mb-2">How to use</h3>
              <ul className="text-sm space-y-3 text-emerald-100/80">
                <li className="flex gap-2">
                  <span className="font-bold text-emerald-400">01.</span>
                  Click "Call Clinic" to start talking.
                </li>
                <li className="flex gap-2">
                  <span className="font-bold text-emerald-400">02.</span>
                  Ask to book, check, or cancel an appointment.
                </li>
                <li className="flex gap-2">
                  <span className="font-bold text-emerald-400">03.</span>
                  The AI will handle your request automatically.
                </li>
              </ul>
            </div>
          </div>

          {/* Right Column: Dashboard */}
          <div className="bg-white rounded-[2.5rem] shadow-sm border border-slate-200 overflow-hidden">
            <ClinicDashboard refreshKey={refreshKey} />
          </div>
        </div>
      </main>

      {/* Footer */}
      <footer className="max-w-7xl mx-auto px-6 py-12 border-t border-slate-200 mt-12">
        <p className="text-center text-slate-400 text-sm">
          &copy; 2026 Health Clinic. Powered by Gemini Multimodal Live AI.
        </p>
      </footer>
    </div>
  );
}
