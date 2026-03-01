import React, { useEffect, useState } from 'react';
import { Plane, Calendar, Clock, MapPin, Users, Car, LogOut } from 'lucide-react';
import { Card, CardContent } from '@/components/ui/Card';
import { Reservation } from '@/types';
import { useNavigate } from 'react-router-dom';

export default function ClientDashboard() {
  const navigate = useNavigate();
  const [reservations, setReservations] = useState<Reservation[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchReservations = async () => {
      try {
        const res = await fetch('/api/reservations');
        const data = await res.json();
        // For MVP, just show all reservations as if they belong to the logged-in user
        setReservations(data);
      } catch (error) {
        console.error('Failed to fetch reservations', error);
      } finally {
        setLoading(false);
      }
    };
    fetchReservations();
  }, []);

  return (
    <div className="min-h-screen bg-[var(--color-gold-50)] text-[var(--color-gold-950)]">
      <nav className="border-b border-[var(--color-gold-200)] bg-white/80 backdrop-blur-md sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
          <div className="flex items-center gap-2 cursor-pointer" onClick={() => navigate('/')}>
            <Plane className="w-6 h-6 text-[var(--color-gold-600)]" />
            <span className="serif text-2xl font-semibold tracking-wide text-[var(--color-gold-900)]">
              ATLAS<span className="text-[var(--color-gold-600)]">CLIENT</span>
            </span>
          </div>
          <div className="flex items-center gap-6">
            <span className="text-sm font-medium text-[var(--color-gold-700)]">Bonjour, Client</span>
            <button onClick={() => navigate('/login')} className="text-[var(--color-gold-600)] hover:text-[var(--color-gold-800)]">
              <LogOut className="w-5 h-5" />
            </button>
          </div>
        </div>
      </nav>

      <main className="max-w-7xl mx-auto px-6 py-12">
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="serif text-4xl text-[var(--color-gold-950)] mb-2">Mes Voyages</h1>
            <p className="text-[var(--color-gold-600)]">Suivez l'état de vos réservations et votre historique.</p>
          </div>
          <button onClick={() => navigate('/')} className="px-6 py-2 bg-[var(--color-gold-600)] text-white rounded-md text-sm font-medium hover:bg-[var(--color-gold-700)] transition-colors">
            Nouvelle réservation
          </button>
        </div>

        {loading ? (
          <div className="text-center py-20 text-[var(--color-gold-600)]">Chargement...</div>
        ) : (
          <div className="grid gap-6">
            {reservations.length === 0 ? (
              <div className="text-center py-20 text-[var(--color-gold-600)] bg-white rounded-xl border border-[var(--color-gold-200)]">
                Vous n'avez aucune réservation pour le moment.
              </div>
            ) : (
              reservations.map((res) => (
                <Card key={res.id} className="bg-white border-[var(--color-gold-200)]">
                  <CardContent className="p-6">
                    <div className="flex flex-col md:flex-row justify-between gap-6">
                      <div className="space-y-4 flex-1">
                        <div className="flex items-center gap-4">
                          <span className="text-lg font-semibold text-[var(--color-gold-900)]">
                            {res.direction === 'from_airport' ? 'Aéroport → Casablanca' : 'Casablanca → Aéroport'}
                          </span>
                          <span className={`px-3 py-1 rounded-full text-xs font-medium uppercase tracking-wider border ${
                            res.status === 'pending' ? 'border-amber-500/50 text-amber-700 bg-amber-50' :
                            res.status === 'assigned' ? 'border-blue-500/50 text-blue-700 bg-blue-50' :
                            res.status === 'completed' ? 'border-emerald-500/50 text-emerald-700 bg-emerald-50' :
                            'border-red-500/50 text-red-700 bg-red-50'
                          }`}>
                            {res.status === 'pending' ? 'En attente de confirmation' :
                             res.status === 'assigned' ? 'Chauffeur attribué' :
                             res.status === 'completed' ? 'Terminé' : 'Annulé'}
                          </span>
                        </div>

                        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-sm text-[var(--color-gold-700)]">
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
                          {res.flightNumber && (
                            <div className="flex items-center gap-2">
                              <Plane className="w-4 h-4 text-[var(--color-gold-500)]" />
                              Vol: {res.flightNumber}
                            </div>
                          )}
                        </div>
                      </div>
                      
                      {res.status === 'assigned' && res.assignedCompany && (
                        <div className="bg-[var(--color-gold-50)] p-4 rounded-lg border border-[var(--color-gold-200)] min-w-[250px]">
                          <div className="text-xs font-medium text-[var(--color-gold-600)] uppercase tracking-wider mb-2">Votre Chauffeur</div>
                          <div className="flex items-center gap-3">
                            <div className="w-10 h-10 rounded-full bg-white flex items-center justify-center border border-[var(--color-gold-200)]">
                              <Car className="w-5 h-5 text-[var(--color-gold-500)]" />
                            </div>
                            <div>
                              <div className="font-semibold text-[var(--color-gold-900)]">{res.assignedCompany}</div>
                              <div className="text-sm text-[var(--color-gold-600)]">Partenaire Atlas</div>
                            </div>
                          </div>
                        </div>
                      )}
                    </div>
                  </CardContent>
                </Card>
              ))
            )}
          </div>
        )}
      </main>
    </div>
  );
}
