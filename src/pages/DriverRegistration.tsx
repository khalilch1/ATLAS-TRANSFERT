import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Plane, CheckCircle2, Car, ShieldCheck, TrendingUp, Clock } from 'lucide-react';
import { Button } from '@/components/ui/Button';
import { Input } from '@/components/ui/Input';
import { Select } from '@/components/ui/Select';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/Card';

export default function DriverRegistration() {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const [formData, setFormData] = useState({
    companyName: '',
    contactName: '',
    phone: '',
    email: '',
    vehicleType: 'sedan',
    vehicleModel: '',
    vehicleYear: '',
    licenseNumber: '',
    city: 'Casablanca'
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    setFormData(prev => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    // Simulate API call for MVP
    setTimeout(() => {
      setIsSuccess(true);
      setIsSubmitting(false);
    }, 1500);
  };

  return (
    <div className="min-h-screen bg-[var(--color-gold-50)] text-[var(--color-gold-950)]">
      {/* Navigation */}
      <nav className="border-b border-[var(--color-gold-200)] bg-white/80 backdrop-blur-md sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Plane className="w-6 h-6 text-[var(--color-gold-600)]" />
            <span className="serif text-2xl font-semibold tracking-wide text-[var(--color-gold-900)]">
              ATLAS<span className="text-[var(--color-gold-600)]">PARTENAIRES</span>
            </span>
          </div>
          <div className="flex items-center gap-4 text-sm font-medium tracking-widest uppercase text-[var(--color-gold-600)]">
            <a href="/" className="hover:text-[var(--color-gold-800)] transition-colors">Retour au site</a>
          </div>
        </div>
      </nav>

      <main className="max-w-7xl mx-auto px-6 py-12 lg:py-20">
        <div className="grid lg:grid-cols-2 gap-16 items-start">
          
          {/* Left Column: Benefits */}
          <motion.div 
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            className="space-y-12"
          >
            <div>
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-[var(--color-gold-200)] bg-white/50 text-[var(--color-gold-700)] text-xs font-semibold tracking-widest uppercase mb-6">
                Rejoignez le réseau
              </div>
              <h1 className="serif text-4xl lg:text-5xl font-light leading-[1.2] mb-6 text-[var(--color-gold-950)]">
                Devenez partenaire <br />
                <span className="font-semibold text-[var(--color-gold-600)] italic">Atlas Transfers</span>
              </h1>
              <p className="text-lg text-[var(--color-gold-700)] max-w-md leading-relaxed font-light">
                Accédez à une clientèle premium et augmentez vos revenus en rejoignant la première plateforme nationale de transport touristique.
              </p>
            </div>

            <div className="grid gap-8">
              <div className="flex gap-4">
                <div className="w-12 h-12 rounded-full bg-[var(--color-gold-100)] flex items-center justify-center shrink-0">
                  <TrendingUp className="w-6 h-6 text-[var(--color-gold-600)]" />
                </div>
                <div>
                  <h3 className="text-xl font-semibold text-[var(--color-gold-900)] mb-2">Revenus garantis</h3>
                  <p className="text-[var(--color-gold-600)] text-sm leading-relaxed">
                    Bénéficiez d'un flux régulier de courses aéroport et touristiques. Commission fixe et transparente de 15%.
                  </p>
                </div>
              </div>

              <div className="flex gap-4">
                <div className="w-12 h-12 rounded-full bg-[var(--color-gold-100)] flex items-center justify-center shrink-0">
                  <ShieldCheck className="w-6 h-6 text-[var(--color-gold-600)]" />
                </div>
                <div>
                  <h3 className="text-xl font-semibold text-[var(--color-gold-900)] mb-2">Clientèle vérifiée</h3>
                  <p className="text-[var(--color-gold-600)] text-sm leading-relaxed">
                    Transportez des clients professionnels et des touristes internationaux. Paiement sécurisé et garanti.
                  </p>
                </div>
              </div>

              <div className="flex gap-4">
                <div className="w-12 h-12 rounded-full bg-[var(--color-gold-100)] flex items-center justify-center shrink-0">
                  <Clock className="w-6 h-6 text-[var(--color-gold-600)]" />
                </div>
                <div>
                  <h3 className="text-xl font-semibold text-[var(--color-gold-900)] mb-2">Flexibilité totale</h3>
                  <p className="text-[var(--color-gold-600)] text-sm leading-relaxed">
                    Acceptez les courses qui correspondent à votre planning. Gérez votre activité depuis votre smartphone.
                  </p>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Right Column: Registration Form */}
          <motion.div 
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="relative"
          >
            <div className="absolute -inset-1 bg-gradient-to-r from-[var(--color-gold-400)] to-[var(--color-gold-300)] rounded-2xl blur opacity-20" />
            <Card className="relative bg-white/90 backdrop-blur-xl border-[var(--color-gold-200)]">
              <CardHeader>
                <CardTitle className="text-2xl text-[var(--color-gold-950)]">Formulaire d'inscription</CardTitle>
                <CardDescription className="text-[var(--color-gold-600)]">Remplissez vos informations pour rejoindre le réseau.</CardDescription>
              </CardHeader>
              <CardContent>
                {isSuccess ? (
                  <div className="text-center py-12">
                    <div className="w-16 h-16 bg-[var(--color-gold-100)] rounded-full flex items-center justify-center mx-auto mb-4">
                      <CheckCircle2 className="w-8 h-8 text-[var(--color-gold-600)]" />
                    </div>
                    <h3 className="serif text-2xl text-[var(--color-gold-900)] mb-2">Demande envoyée !</h3>
                    <p className="text-[var(--color-gold-600)] mb-6">
                      Notre équipe va étudier votre dossier et vous contactera sous 48h pour finaliser votre inscription.
                    </p>
                    <Button variant="outline" onClick={() => setIsSuccess(false)}>
                      Nouvelle inscription
                    </Button>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} className="space-y-6">
                    
                    <div className="space-y-4">
                      <h4 className="text-sm font-semibold text-[var(--color-gold-800)] uppercase tracking-wider border-b border-[var(--color-gold-200)] pb-2">Informations Société</h4>
                      
                      <div className="grid grid-cols-2 gap-4">
                        <div className="space-y-2">
                          <label className="text-xs font-medium text-[var(--color-gold-700)] uppercase tracking-wider">Nom de la société</label>
                          <Input type="text" name="companyName" value={formData.companyName} onChange={handleChange} required />
                        </div>
                        <div className="space-y-2">
                          <label className="text-xs font-medium text-[var(--color-gold-700)] uppercase tracking-wider">Nom du contact</label>
                          <Input type="text" name="contactName" value={formData.contactName} onChange={handleChange} required />
                        </div>
                      </div>

                      <div className="grid grid-cols-2 gap-4">
                        <div className="space-y-2">
                          <label className="text-xs font-medium text-[var(--color-gold-700)] uppercase tracking-wider">Téléphone</label>
                          <Input type="tel" name="phone" value={formData.phone} onChange={handleChange} placeholder="+212 6XX XX XX XX" required />
                        </div>
                        <div className="space-y-2">
                          <label className="text-xs font-medium text-[var(--color-gold-700)] uppercase tracking-wider">Email</label>
                          <Input type="email" name="email" value={formData.email} onChange={handleChange} required />
                        </div>
                      </div>
                      
                      <div className="space-y-2">
                        <label className="text-xs font-medium text-[var(--color-gold-700)] uppercase tracking-wider">Ville principale</label>
                        <Select name="city" value={formData.city} onChange={handleChange} required>
                          <option value="Casablanca">Casablanca</option>
                          <option value="Rabat">Rabat</option>
                          <option value="Marrakech">Marrakech</option>
                          <option value="Tanger">Tanger</option>
                        </Select>
                      </div>
                    </div>

                    <div className="space-y-4">
                      <h4 className="text-sm font-semibold text-[var(--color-gold-800)] uppercase tracking-wider border-b border-[var(--color-gold-200)] pb-2">Informations Véhicule</h4>
                      
                      <div className="grid grid-cols-2 gap-4">
                        <div className="space-y-2">
                          <label className="text-xs font-medium text-[var(--color-gold-700)] uppercase tracking-wider">Type de véhicule</label>
                          <Select name="vehicleType" value={formData.vehicleType} onChange={handleChange} required>
                            <option value="sedan">Berline (Sedan)</option>
                            <option value="van">Van / Minibus</option>
                            <option value="luxury">Luxe (VIP)</option>
                          </Select>
                        </div>
                        <div className="space-y-2">
                          <label className="text-xs font-medium text-[var(--color-gold-700)] uppercase tracking-wider">Modèle</label>
                          <Input type="text" name="vehicleModel" value={formData.vehicleModel} onChange={handleChange} placeholder="Ex: Mercedes E-Class" required />
                        </div>
                      </div>

                      <div className="grid grid-cols-2 gap-4">
                        <div className="space-y-2">
                          <label className="text-xs font-medium text-[var(--color-gold-700)] uppercase tracking-wider">Année</label>
                          <Input type="number" min="2015" max="2026" name="vehicleYear" value={formData.vehicleYear} onChange={handleChange} placeholder="Ex: 2022" required />
                        </div>
                        <div className="space-y-2">
                          <label className="text-xs font-medium text-[var(--color-gold-700)] uppercase tracking-wider">N° Agrément / Licence</label>
                          <Input type="text" name="licenseNumber" value={formData.licenseNumber} onChange={handleChange} required />
                        </div>
                      </div>
                    </div>

                    <Button type="submit" className="w-full mt-6" disabled={isSubmitting}>
                      {isSubmitting ? 'Envoi en cours...' : 'Soumettre ma candidature'}
                    </Button>
                    <p className="text-xs text-center text-[var(--color-gold-500)] mt-4">
                      En soumettant ce formulaire, vous acceptez nos conditions générales de partenariat.
                    </p>
                  </form>
                )}
              </CardContent>
            </Card>
          </motion.div>

        </div>
      </main>
    </div>
  );
}
