import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Plane } from 'lucide-react';
import { Button } from '@/components/ui/Button';
import { Input } from '@/components/ui/Input';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/Card';

export default function Login() {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-[var(--color-gold-50)] flex flex-col items-center justify-center p-6">
      <div className="flex items-center gap-2 mb-8 cursor-pointer" onClick={() => navigate('/')}>
        <Plane className="w-8 h-8 text-[var(--color-gold-600)]" />
        <span className="serif text-3xl font-semibold tracking-wide text-[var(--color-gold-900)]">
          ATLAS<span className="text-[var(--color-gold-600)]">TRANSFERS</span>
        </span>
      </div>

      <Card className="w-full max-w-md bg-white border-[var(--color-gold-200)]">
        <CardHeader className="text-center">
          <CardTitle className="text-2xl text-[var(--color-gold-950)]">Connexion</CardTitle>
          <CardDescription className="text-[var(--color-gold-600)]">
            Accédez à votre espace personnel
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-6">
          <div className="space-y-4">
            <div className="space-y-2">
              <label className="text-xs font-medium text-[var(--color-gold-700)] uppercase tracking-wider">Email</label>
              <Input type="email" placeholder="votre@email.com" />
            </div>
            <div className="space-y-2">
              <label className="text-xs font-medium text-[var(--color-gold-700)] uppercase tracking-wider">Mot de passe</label>
              <Input type="password" placeholder="••••••••" />
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4 pt-4">
            <Button onClick={() => navigate('/client')} className="w-full">
              Espace Client
            </Button>
            <Button onClick={() => navigate('/partenaire')} variant="outline" className="w-full">
              Espace Partenaire
            </Button>
          </div>
          <div className="text-center mt-4">
             <Button variant="link" onClick={() => navigate('/admin')} className="text-xs">
              Accès Administrateur
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
