import React, { useEffect, useState } from 'react';
import { Plane, Calendar, Clock, MapPin, Users, Phone, CheckCircle2, LogOut } from 'lucide-react';
import { Card, CardContent } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { Reservation } from '@/types';
import { useNavigate } from 'react-router-dom';

export default function PartnerDashboard() {
  const navigate = useNavigate();
  const [reservations, setReservations] = useState<Reservation[]>([]);
  const [loading, setLoading] = useState(true);

  // For MVP, assume the partner is "Atlas Premium Cars"
  const PARTNER_NAME = "Atlas Premium Cars";

  const fetchReservations = async () => {
    try {
      const res = await fetch('/api/reservations');
      const data = await res.json();
      // Filter only assigned to this partner or completed by this partner
      const partnerReservations = data.filter((r: Reservation) => r.assignedCompany === PARTNER_NAME);
      setReservations(partnerReservations);
    } catch (error) {
      console.error('Failed to fetch reservations', error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchReservations();
    const interval = setInterval(fetchReservations, 10000);
    return () => clearInterval(interval);
  }, []);

  const handleStatusUpdate = async (id: string, status: string) => {
    try {
      await fetch(`/api/reservations/${id}/status`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ status })
      });
      fetchReservations();
    } catch (error) {
      console.error('Failed to update status', error);
    }
  };

  const pendingTrips = reservations.filter(r => r.status === 'assigned');
  const completedTrips = reservations.filter(r => r.status === 'completed');

  return (
    <div className="min-h-screen bg-[var(--color-gold-50)] text-[var(--color-gold-950)]">
      <nav className="border-b border-[var(--color-gold-200)] bg-white/80 backdrop-blur-md sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
          <div className="flex items-center gap-2 cursor-pointer" onClick={() => navigate('/')}>
            <Plane className="w-6 h-6 text-[var(--color-gold-600)]" />
            <span className="serif text-2xl font-semibold tracking-wide text-[var(--color-gold-900)]">
              ATLAS<span className="text-[var(--color-gold-600)]">PARTENAIRE</span>
            </span>
          </div>
          <div className="flex items-center gap-6">
            <span className="text-sm font-medium text-[var(--color-gold-700)]">{PARTNER_NAME}</span>
            <button onClick={() => navigate('/login')} className="text-[var(--color-gold-600)] hover:text-[var(--color-gold-800)]">
              <LogOut className="w-5 h-5" />
            </button>
          </div>
        </div>
      </nav>

      <main className="max-w-7xl mx-auto px-6 py-12">
        <div className="mb-8 flex items-center justify-between">
          <div>
            <h1 className="serif text-4xl text-[var(--color-gold-950)] mb-2">Mes Courses</h1>
            <p className="text-[var(--color-gold-600)]">Gérez vos courses attribuées et votre historique.</p>
          </div>
          <div className="flex items-center gap-4">
            <div className="text-center px-6 py-3 rounded-xl border border-[var(--color-gold-200)] bg-white/50">
              <div className="text-2xl font-semibold text-[var(--color-gold-900)]">{pendingTrips.length}</div>
              <div className="text-xs uppercase tracking-wider text-[var(--color-gold-600)]">À venir</div>
            </div>
            <div className="text-center px-6 py-3 rounded-xl border border-[var(--color-gold-200)] bg-white/50">
              <div className="text-2xl font-semibold text-[var(--color-gold-900)]">{completedTrips.length}</div>
              <div className="text-xs uppercase tracking-wider text-[var(--color-gold-600)]">Terminées</div>
            </div>
          </div>
        </div>

        {loading ? (
          <div className="text-center py-20 text-[var(--color-gold-600)]">Chargement...</div>
        ) : (
          <div className="space-y-8">
            
            {/* Pending Trips */}
            <section>
              <h2 className="text-xl font-semibold text-[var(--color-gold-900)] mb-4">Courses à venir</h2>
              <div className="grid gap-4">
                {pendingTrips.length === 0 ? (
                  <div className="text-center py-12 text-[var(--color-gold-600)] bg-white rounded-xl border border-[var(--color-gold-200)]">
                    Aucune course à venir.
                  </div>
                ) : (
                  pendingTrips.map((res) => (
                    <Card key={res.id} className="bg-white border-blue-200 shadow-sm">
                      <CardContent className="p-6 flex flex-col md:flex-row gap-6 items-start md:items-center justify-between">
                        <div className="space-y-4 flex-1">
                          <div className="flex items-center gap-4">
                            <span className="text-lg font-semibold text-[var(--color-gold-900)]">{res.customerName}</span>
                            <span className="px-3 py-1 rounded-full text-xs font-medium uppercase tracking-wider border border-blue-500/50 text-blue-700 bg-blue-50">
                              Attribuée
                            </span>
                          </div>

                          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-sm text-[var(--color-gold-700)]">
                            <div className="flex items-center gap-2">
                              <Phone className="w-4 h-4 text-[var(--color-gold-500)]" />
                              {res.whatsapp}
                            </div>
                            <div className="flex items-center gap-2">
                              <Calendar className="w-4 h-4 text-[var(--color-gold-500)]" />
                              {res.date}
                            </div>
                            <div className="flex items-center gap-2">
                              <Clock className="w-4 h-4 text-[var(--color-gold-500)]" />
                              {res.time}
                            </div>
                            <div className="flex items-center gap-2">
                              <Users className="w-4 h-4 text-[var(--color-gold-500)]" />
                              {res.passengers} passagers
                            </div>
                            <div className="flex items-center gap-2 col-span-2">
                              <MapPin className="w-4 h-4 text-[var(--color-gold-500)]" />
                              {res.direction === 'from_airport' ? 'Aéroport → Casablanca' : 'Casablanca → Aéroport'}
                            </div>
                            {res.flightNumber && (
                              <div className="flex items-center gap-2 col-span-2">
                                <Plane className="w-4 h-4 text-[var(--color-gold-500)]" />
                                Vol: {res.flightNumber}
                              </div>
                            )}
                          </div>
                        </div>

                        <div className="w-full md:w-auto min-w-[200px]">
                          <Button 
                            className="w-full bg-blue-600 hover:bg-blue-700 text-white"
                            onClick={() => handleStatusUpdate(res.id, 'completed')}
                          >
                            Terminer la course
                          </Button>
                        </div>
                      </CardContent>
                    </Card>
                  ))
                )}
              </div>
            </section>

            {/* Completed Trips */}
            <section>
              <h2 className="text-xl font-semibold text-[var(--color-gold-900)] mb-4">Historique</h2>
              <div className="grid gap-4">
                {completedTrips.length === 0 ? (
                  <div className="text-center py-12 text-[var(--color-gold-600)] bg-white rounded-xl border border-[var(--color-gold-200)]">
                    Aucun historique.
                  </div>
                ) : (
                  completedTrips.map((res) => (
                    <Card key={res.id} className="bg-[var(--color-gold-50)] border-[var(--color-gold-200)] opacity-75">
                      <CardContent className="p-4 flex flex-col md:flex-row gap-4 items-start md:items-center justify-between">
                        <div>
                          <div className="font-medium text-[var(--color-gold-900)] mb-1">{res.customerName}</div>
                          <div className="text-sm text-[var(--color-gold-600)] flex items-center gap-4">
                            <span>{res.date} à {res.time}</span>
                            <span>{res.direction === 'from_airport' ? 'Aéroport → Casa' : 'Casa → Aéroport'}</span>
                          </div>
                        </div>
                        <div className="text-sm text-emerald-600 flex items-center gap-2 font-medium">
                          <CheckCircle2 className="w-4 h-4" />
                          Terminée
                        </div>
                      </CardContent>
                    </Card>
                  ))
                )}
              </div>
            </section>

          </div>
        )}
      </main>
    </div>
  );
}
