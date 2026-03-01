import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Calendar, Clock, MapPin, Users, Plane, CheckCircle2 } from 'lucide-react';
import { Button } from '@/components/ui/Button';
import { Input } from '@/components/ui/Input';
import { Select } from '@/components/ui/Select';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/Card';
import { Vehicle } from '@/types';

const VEHICLES: Vehicle[] = [
  {
    id: 'v1',
    type: 'sedan',
    name: 'Premium Sedan',
    description: 'Mercedes E-Class or similar. Perfect for solo travelers or couples.',
    capacity: 3,
    luggage: 2,
    priceMAD: 350,
    imageUrl: 'https://picsum.photos/seed/sedan/800/500'
  },
  {
    id: 'v2',
    type: 'van',
    name: 'Luxury Van',
    description: 'Mercedes V-Class. Ideal for families and small groups.',
    capacity: 7,
    luggage: 7,
    priceMAD: 600,
    imageUrl: 'https://picsum.photos/seed/van/800/500'
  },
  {
    id: 'v3',
    type: 'luxury',
    name: 'VIP Class',
    description: 'Mercedes S-Class. The ultimate luxury experience.',
    capacity: 3,
    luggage: 2,
    priceMAD: 900,
    imageUrl: 'https://picsum.photos/seed/vip/800/500'
  }
];

export default function Landing() {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const [formData, setFormData] = useState({
    customerName: '',
    whatsapp: '',
    date: '',
    time: '',
    passengers: '1',
    direction: 'from_airport',
    flightNumber: '',
    vehicleId: VEHICLES[0].id
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    setFormData(prev => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    try {
      const res = await fetch('/api/reservations', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          ...formData,
          passengers: parseInt(formData.passengers, 10)
        })
      });
      if (res.ok) {
        setIsSuccess(true);
      }
    } catch (error) {
      console.error('Failed to submit reservation', error);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen bg-[var(--color-gold-50)] text-[var(--color-gold-950)]">
      {/* Navigation */}
      <nav className="border-b border-[var(--color-gold-200)] bg-white/80 backdrop-blur-md fixed top-0 w-full z-50">
        <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Plane className="w-6 h-6 text-[var(--color-gold-600)]" />
            <span className="serif text-2xl font-semibold tracking-wide text-[var(--color-gold-900)]">
              ATLAS<span className="text-[var(--color-gold-600)]">TRANSFERS</span>
            </span>
          </div>
          <div className="hidden md:flex items-center gap-8 text-sm font-medium tracking-widest uppercase text-[var(--color-gold-600)]">
            <a href="#vehicles" className="hover:text-[var(--color-gold-800)] transition-colors">Flotte</a>
            <a href="#booking" className="hover:text-[var(--color-gold-800)] transition-colors">Réserver</a>
            <a href="/chauffeurs" className="hover:text-[var(--color-gold-800)] transition-colors">Devenir Partenaire</a>
            <a href="/login" className="px-4 py-2 border border-[var(--color-gold-600)] text-[var(--color-gold-600)] rounded-md hover:bg-[var(--color-gold-600)] hover:text-white transition-colors">Connexion</a>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative pt-32 pb-20 lg:pt-48 lg:pb-32 overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img 
            src="https://picsum.photos/seed/morocco/1920/1080" 
            alt="Casablanca" 
            className="w-full h-full object-cover opacity-10"
            referrerPolicy="no-referrer"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[var(--color-gold-50)] via-[var(--color-gold-50)]/80 to-transparent" />
        </div>

        <div className="max-w-7xl mx-auto px-6 relative z-10 grid lg:grid-cols-2 gap-16 items-center">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-[var(--color-gold-200)] bg-white/50 text-[var(--color-gold-700)] text-xs font-semibold tracking-widest uppercase mb-6">
              <span className="w-2 h-2 rounded-full bg-[var(--color-gold-500)] animate-pulse" />
              Service Premium
            </div>
            <h1 className="serif text-5xl lg:text-7xl font-light leading-[1.1] mb-6 text-[var(--color-gold-950)]">
              L'excellence du <br />
              <span className="font-semibold text-[var(--color-gold-600)] italic">Transport Privé</span>
            </h1>
            <p className="text-lg text-[var(--color-gold-700)] mb-8 max-w-md leading-relaxed font-light">
              Transferts aéroport Mohammed V et trajets touristiques sur mesure. 
              Une flotte de véhicules premium pour une expérience inoubliable au Maroc.
            </p>
            <div className="flex items-center gap-4">
              <Button size="lg" className="rounded-full px-8" onClick={() => document.getElementById('booking')?.scrollIntoView({ behavior: 'smooth' })}>
                Réserver maintenant
              </Button>
              <div className="flex items-center gap-2 text-sm text-[var(--color-gold-600)]">
                <CheckCircle2 className="w-4 h-4 text-[var(--color-gold-600)]" />
                <span>Confirmation immédiate</span>
              </div>
            </div>
          </motion.div>

          {/* Booking Widget */}
          <motion.div 
            id="booking"
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="relative"
          >
            <div className="absolute -inset-1 bg-gradient-to-r from-[var(--color-gold-400)] to-[var(--color-gold-300)] rounded-2xl blur opacity-20" />
            <Card className="relative bg-white/90 backdrop-blur-xl border-[var(--color-gold-200)]">
              <CardHeader>
                <CardTitle className="text-2xl text-[var(--color-gold-950)]">Réserver votre transfert</CardTitle>
                <CardDescription className="text-[var(--color-gold-600)]">Casablanca ⇄ Aéroport Mohammed V</CardDescription>
              </CardHeader>
              <CardContent>
                {isSuccess ? (
                  <div className="text-center py-12">
                    <div className="w-16 h-16 bg-[var(--color-gold-100)] rounded-full flex items-center justify-center mx-auto mb-4">
                      <CheckCircle2 className="w-8 h-8 text-[var(--color-gold-600)]" />
                    </div>
                    <h3 className="serif text-2xl text-[var(--color-gold-900)] mb-2">Réservation confirmée</h3>
                    <p className="text-[var(--color-gold-600)] mb-6">
                      Notre équipe vous contactera sur WhatsApp dans les plus brefs délais pour finaliser les détails.
                    </p>
                    <Button variant="outline" onClick={() => setIsSuccess(false)}>
                      Nouvelle réservation
                    </Button>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} className="space-y-4">
                    <div className="grid grid-cols-2 gap-4">
                      <div className="space-y-2">
                        <label className="text-xs font-medium text-[var(--color-gold-700)] uppercase tracking-wider">Direction</label>
                        <Select name="direction" value={formData.direction} onChange={handleChange} required>
                          <option value="from_airport">Depuis l'Aéroport</option>
                          <option value="to_airport">Vers l'Aéroport</option>
                        </Select>
                      </div>
                      <div className="space-y-2">
                        <label className="text-xs font-medium text-[var(--color-gold-700)] uppercase tracking-wider">Véhicule</label>
                        <Select name="vehicleId" value={formData.vehicleId} onChange={handleChange} required>
                          {VEHICLES.map(v => (
                            <option key={v.id} value={v.id}>{v.name} ({v.priceMAD} MAD)</option>
                          ))}
                        </Select>
                      </div>
                    </div>

                    <div className="grid grid-cols-2 gap-4">
                      <div className="space-y-2">
                        <label className="text-xs font-medium text-[var(--color-gold-700)] uppercase tracking-wider">Date</label>
                        <div className="relative">
                          <Calendar className="absolute left-3 top-2.5 h-4 w-4 text-[var(--color-gold-500)]" />
                          <Input type="date" name="date" value={formData.date} onChange={handleChange} className="pl-9" required />
                        </div>
                      </div>
                      <div className="space-y-2">
                        <label className="text-xs font-medium text-[var(--color-gold-700)] uppercase tracking-wider">Heure</label>
                        <div className="relative">
                          <Clock className="absolute left-3 top-2.5 h-4 w-4 text-[var(--color-gold-500)]" />
                          <Input type="time" name="time" value={formData.time} onChange={handleChange} className="pl-9" required />
                        </div>
                      </div>
                    </div>

                    <div className="space-y-2">
                      <label className="text-xs font-medium text-[var(--color-gold-700)] uppercase tracking-wider">Nom complet</label>
                      <Input type="text" name="customerName" value={formData.customerName} onChange={handleChange} placeholder="Votre nom" required />
                    </div>

                    <div className="grid grid-cols-2 gap-4">
                      <div className="space-y-2">
                        <label className="text-xs font-medium text-[var(--color-gold-700)] uppercase tracking-wider">WhatsApp</label>
                        <Input type="tel" name="whatsapp" value={formData.whatsapp} onChange={handleChange} placeholder="+212 6XX XX XX XX" required />
                      </div>
                      <div className="space-y-2">
                        <label className="text-xs font-medium text-[var(--color-gold-700)] uppercase tracking-wider">Passagers</label>
                        <div className="relative">
                          <Users className="absolute left-3 top-2.5 h-4 w-4 text-[var(--color-gold-500)]" />
                          <Input type="number" min="1" max="7" name="passengers" value={formData.passengers} onChange={handleChange} className="pl-9" required />
                        </div>
                      </div>
                    </div>

                    <div className="space-y-2">
                      <label className="text-xs font-medium text-[var(--color-gold-700)] uppercase tracking-wider">N° de Vol (Optionnel)</label>
                      <Input type="text" name="flightNumber" value={formData.flightNumber} onChange={handleChange} placeholder="Ex: AT 201" />
                    </div>

                    <Button type="submit" className="w-full mt-6" disabled={isSubmitting}>
                      {isSubmitting ? 'Traitement...' : 'Confirmer la réservation'}
                    </Button>
                  </form>
                )}
              </CardContent>
            </Card>
          </motion.div>
        </div>
      </section>

      {/* Vehicles Section */}
      <section id="vehicles" className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="serif text-4xl text-[var(--color-gold-950)] mb-4">Notre Flotte Premium</h2>
            <p className="text-[var(--color-gold-600)] max-w-2xl mx-auto">
              Des véhicules récents, climatisés et entretenus selon les plus hauts standards de qualité.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {VEHICLES.map((vehicle) => (
              <Card key={vehicle.id} className="bg-[var(--color-gold-50)] border-none overflow-hidden group">
                <div className="aspect-[4/3] overflow-hidden relative">
                  <img 
                    src={vehicle.imageUrl} 
                    alt={vehicle.name} 
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute top-4 right-4 bg-white/90 backdrop-blur text-[var(--color-gold-900)] px-3 py-1 rounded-full text-sm font-medium shadow-sm">
                    {vehicle.priceMAD} MAD
                  </div>
                </div>
                <CardHeader>
                  <CardTitle className="text-[var(--color-gold-900)]">{vehicle.name}</CardTitle>
                  <CardDescription className="text-[var(--color-gold-600)]">{vehicle.description}</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="flex items-center gap-6 text-sm text-[var(--color-gold-700)]">
                    <div className="flex items-center gap-2">
                      <Users className="w-4 h-4 text-[var(--color-gold-500)]" />
                      <span>{vehicle.capacity} max</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <MapPin className="w-4 h-4 text-[var(--color-gold-500)]" />
                      <span>Casa ⇄ Aéroport</span>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-[var(--color-gold-200)] py-12 bg-[var(--color-gold-50)]">
        <div className="max-w-7xl mx-auto px-6 text-center">
          <div className="flex items-center justify-center gap-2 mb-6">
            <Plane className="w-5 h-5 text-[var(--color-gold-600)]" />
            <span className="serif text-xl font-semibold tracking-wide text-[var(--color-gold-900)]">
              ATLAS<span className="text-[var(--color-gold-600)]">TRANSFERS</span>
            </span>
          </div>
          <p className="text-[var(--color-gold-500)] text-sm">
            © 2024 Plateforme Nationale de Réservation de Transport Touristique. Tous droits réservés.
          </p>
        </div>
      </footer>
    </div>
  );
}
