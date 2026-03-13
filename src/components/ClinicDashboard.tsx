import { useEffect, useState } from "react";
import { Appointment } from "../types";
import { Calendar, Clock, User, Trash2, CheckCircle2, XCircle } from "lucide-react";

export function ClinicDashboard({ refreshKey }: { refreshKey: number }) {
  const [appointments, setAppointments] = useState<Appointment[]>([]);
  const [loading, setLoading] = useState(true);

  const fetchAppointments = async () => {
    try {
      const res = await fetch("/api/appointments");
      const data = await res.json();
      setAppointments(data);
    } catch (error) {
      console.error("Failed to fetch appointments");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchAppointments();
  }, [refreshKey]);

  const handleCancel = async (id: string) => {
    if (!confirm("Are you sure you want to cancel this appointment?")) return;
    try {
      await fetch(`/api/appointments/${id}`, { method: "DELETE" });
      fetchAppointments();
    } catch (error) {
      console.error("Failed to cancel");
    }
  };

  if (loading) return <div className="p-8 text-center text-slate-500">Loading appointments...</div>;

  return (
    <div className="w-full max-w-4xl mx-auto p-6">
      <div className="flex items-center justify-between mb-8">
        <h2 className="text-2xl font-bold text-slate-800">Appointment Ledger</h2>
        <span className="px-3 py-1 bg-slate-100 text-slate-600 rounded-full text-sm font-medium">
          {appointments.length} Total
        </span>
      </div>

      {appointments.length === 0 ? (
        <div className="bg-white rounded-3xl p-12 text-center border-2 border-dashed border-slate-200">
          <Calendar className="w-12 h-12 text-slate-300 mx-auto mb-4" />
          <p className="text-slate-500">No appointments booked yet. Call the clinic to start.</p>
        </div>
      ) : (
        <div className="grid gap-4">
          {appointments.map((apt) => (
            <div
              key={apt.id}
              className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100 flex flex-col md:flex-row md:items-center justify-between gap-4 transition-all hover:shadow-md"
            >
              <div className="flex items-start gap-4">
                <div className={`p-3 rounded-xl ${apt.status === 'confirmed' ? 'bg-emerald-50 text-emerald-600' : 'bg-rose-50 text-rose-600'}`}>
                  {apt.status === 'confirmed' ? <CheckCircle2 className="w-6 h-6" /> : <XCircle className="w-6 h-6" />}
                </div>
                <div>
                  <div className="flex items-center gap-2 mb-1">
                    <h3 className="font-bold text-slate-800">{apt.patient_name}</h3>
                    <span className="text-xs font-mono bg-slate-100 px-2 py-0.5 rounded text-slate-500">#{apt.id}</span>
                  </div>
                  <div className="flex flex-wrap gap-4 text-sm text-slate-500">
                    <div className="flex items-center gap-1.5">
                      <Calendar className="w-4 h-4" />
                      {apt.date}
                    </div>
                    <div className="flex items-center gap-1.5">
                      <Clock className="w-4 h-4" />
                      {apt.time}
                    </div>
                  </div>
                  <p className="mt-2 text-sm text-slate-600 italic">"{apt.symptoms}"</p>
                </div>
              </div>

              {apt.status === 'confirmed' && (
                <button
                  onClick={() => handleCancel(apt.id)}
                  className="p-2 text-slate-400 hover:text-rose-600 hover:bg-rose-50 rounded-lg transition-colors"
                  title="Cancel Appointment"
                >
                  <Trash2 className="w-5 h-5" />
                </button>
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
