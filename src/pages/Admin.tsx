import React, { useEffect, useState } from 'react';
import { motion } from 'motion/react';
import { Plane, CheckCircle2, Clock, MapPin, Users, Phone, Car, Calendar } from 'lucide-react';
import { Button } from '@/components/ui/Button';
import { Select } from '@/components/ui/Select';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/Card';
import { Reservation, PARTNER_COMPANIES } from '@/types';

export default function Admin() {
  const [reservations, setReservations] = useState<Reservation[]>([]);
  const [loading, setLoading] = useState(true);

  const fetchReservations = async () => {
    try {
      const res = await fetch('/api/reservations');
      const data = await res.json();
      setReservations(data);
    } catch (error) {
      console.error('Failed to fetch reservations', error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchReservations();
    // Poll every 10 seconds for MVP
    const interval = setInterval(fetchReservations, 10000);
    return () => clearInterval(interval);
  }, []);

  const handleAssign = async (id: string, company: string) => {
    try {
      await fetch(`/api/reservations/${id}/assign`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ company })
      });
      fetchReservations();
    } catch (error) {
      console.error('Failed to assign reservation', error);
    }
  };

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

  return (
    <div className="min-h-screen bg-[var(--color-gold-50)] text-[var(--color-gold-950)]">
      {/* Navigation */}
      <nav className="border-b border-[var(--color-gold-200)] bg-white/80 backdrop-blur-md sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Plane className="w-6 h-6 text-[var(--color-gold-600)]" />
            <span className="serif text-2xl font-semibold tracking-wide text-[var(--color-gold-900)]">
              ATLAS<span className="text-[var(--color-gold-600)]">ADMIN</span>
            </span>
          </div>
          <div className="flex items-center gap-4 text-sm font-medium tracking-widest uppercase text-[var(--color-gold-600)]">
            <span>Tableau de bord</span>
          </div>
        </div>
      </nav>

      <main className="max-w-7xl mx-auto px-6 py-12">
        <div className="mb-8 flex items-center justify-between">
          <div>
            <h1 className="serif text-4xl text-[var(--color-gold-950)] mb-2">Réservations</h1>
            <p className="text-[var(--color-gold-600)]">Gérez les transferts et attribuez-les aux sociétés partenaires.</p>
          </div>
          <div className="flex items-center gap-4">
            <div className="text-center px-6 py-3 rounded-xl border border-[var(--color-gold-200)] bg-white/50">
              <div className="text-2xl font-semibold text-[var(--color-gold-900)]">{reservations.length}</div>
              <div className="text-xs uppercase tracking-wider text-[var(--color-gold-600)]">Total</div>
            </div>
            <div className="text-center px-6 py-3 rounded-xl border border-[var(--color-gold-200)] bg-white/50">
              <div className="text-2xl font-semibold text-[var(--color-gold-900)]">
                {reservations.filter(r => r.status === 'pending').length}
              </div>
              <div className="text-xs uppercase tracking-wider text-[var(--color-gold-600)]">En attente</div>
            </div>
          </div>
        </div>

        {loading ? (
          <div className="text-center py-20 text-[var(--color-gold-600)]">Chargement...</div>
        ) : (
          <div className="grid gap-6">
            {reservations.map((res) => (
              <Card key={res.id} className="bg-white border-[var(--color-gold-200)]">
                <CardContent className="p-6 flex flex-col md:flex-row gap-6 items-start md:items-center justify-between">
                  <div className="space-y-4 flex-1">
                    <div className="flex items-center gap-4">
                      <div className="flex items-center gap-2">
                        <span className="text-lg font-semibold text-[var(--color-gold-900)]">{res.customerName}</span>
                      </div>
                      <span className={`px-3 py-1 rounded-full text-xs font-medium uppercase tracking-wider border ${
                        res.status === 'pending' ? 'border-amber-500/50 text-amber-700 bg-amber-50' :
                        res.status === 'assigned' ? 'border-blue-500/50 text-blue-700 bg-blue-50' :
                        res.status === 'completed' ? 'border-emerald-500/50 text-emerald-700 bg-emerald-50' :
                        'border-red-500/50 text-red-700 bg-red-50'
                      }`}>
                        {res.status === 'pending' ? 'En attente' :
                         res.status === 'assigned' ? 'Attribuée' :
                         res.status === 'completed' ? 'Terminée' : 'Annulée'}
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

                  <div className="w-full md:w-auto flex flex-col gap-3 min-w-[250px]">
                    {res.status === 'pending' && (
                      <div className="space-y-2">
                        <label className="text-xs font-medium text-[var(--color-gold-700)] uppercase tracking-wider">Attribuer à</label>
                        <Select 
                          onChange={(e) => handleAssign(res.id, e.target.value)}
                          defaultValue=""
                        >
                          <option value="" disabled>Sélectionner une société</option>
                          {PARTNER_COMPANIES.map(company => (
                            <option key={company} value={company}>{company}</option>
                          ))}
                        </Select>
                      </div>
                    )}

                    {res.status === 'assigned' && (
                      <div className="space-y-2">
                        <div className="text-sm text-[var(--color-gold-700)]">
                          Attribuée à: <span className="font-semibold text-[var(--color-gold-900)]">{res.assignedCompany}</span>
                        </div>
                        <Button 
                          variant="outline" 
                          className="w-full border-emerald-500/50 text-emerald-600 hover:bg-emerald-50 hover:text-emerald-700"
                          onClick={() => handleStatusUpdate(res.id, 'completed')}
                        >
                          Marquer comme terminée
                        </Button>
                      </div>
                    )}
                    
                    {res.status === 'completed' && (
                      <div className="text-sm text-emerald-600 flex items-center gap-2">
                        <CheckCircle2 className="w-4 h-4" />
                        Course terminée par {res.assignedCompany}
                      </div>
                    )}
                  </div>
                </CardContent>
              </Card>
            ))}
            
            {reservations.length === 0 && (
              <div className="text-center py-20 text-[var(--color-gold-600)]">
                Aucune réservation pour le moment.
              </div>
            )}
          </div>
        )}
      </main>
    </div>
  );
}
