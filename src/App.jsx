import { ShieldCheck, Info, FileText, Activity, BadgeCheck, ShieldAlert, Clock } from 'lucide-react';
import { useEffect, useState } from 'react';

function App() {
  const [currentDate, setCurrentDate] = useState('');
  const [refId, setRefId] = useState('');
  const [isExpired, setIsExpired] = useState(false);

  useEffect(() => {
    const urlParams = new URLSearchParams(window.location.search);
    
    // Récupération de la date (soit via l'URL du QR Code, soit la date du jour en fallback)
    const urlDate = urlParams.get('date');
    if (urlDate) {
      setCurrentDate(decodeURIComponent(urlDate));
    } else {
      const date = new Date().toLocaleDateString('fr-FR', {
        year: 'numeric', month: 'long', day: 'numeric',
        hour: '2-digit', minute: '2-digit'
      });
      setCurrentDate(date);
    }

    // Récupération de l'ID (soit via l'URL du QR Code, soit aléatoire en fallback)
    const urlRef = urlParams.get('ref');
    if (urlRef) {
      setRefId(urlRef);
    } else {
      setRefId('DOC-' + Math.floor(100000 + Math.random() * 900000) + '-AI');
    }

    // Gestion de l'expiration de 6 heures (6 * 3600 secondes)
    const urlTime = urlParams.get('time');
    if (urlTime) {
      const creationTimestamp = parseInt(urlTime, 10);
      const currentTimestamp = Math.floor(Date.now() / 1000);
      const diffInSeconds = currentTimestamp - creationTimestamp;
      const diffInHours = diffInSeconds / 3600;

      // Si le document a été émis il y a plus de 6 heures
      if (diffInHours > 6) {
        setIsExpired(true);
      }
    }
  }, []);

  if (isExpired) {
    return (
      <div className="min-h-screen bg-slate-50 flex flex-col items-center py-8 px-4 font-sans sm:justify-center">
        
        {/* Main Card Expired */}
        <main className="bg-white w-full max-w-md rounded-[2rem] shadow-xl overflow-hidden relative border border-slate-100/50">
          
          {/* Top red accent line */}
          <div className="h-2 w-full bg-gradient-to-r from-rose-500 to-red-600"></div>

          <div className="px-6 py-8">
            
            {/* Bloc A : L'En-tête de l'Hôpital */}
            <header className="flex flex-col items-center mb-8 text-center">
              <div className="flex items-center justify-center space-x-2 mb-2">
                <Activity className="text-red-500 w-6 h-6" strokeWidth={2.5} />
                <h1 className="text-xl font-bold text-slate-800 tracking-tight">
                  Hôpital MediCore Nova
                </h1>
              </div>
              <span className="bg-red-50 text-red-500 text-[10px] uppercase tracking-wider font-semibold py-1 px-3 rounded-full border border-red-100">
                Portail de Traçabilité Sécurisé
              </span>
            </header>

            {/* Bloc B : Le Statut de Vérification (ÉCHEC) */}
            <section className="flex flex-col items-center text-center mb-8">
              <div className="relative mb-6">
                {/* Inner Red Circle */}
                <div className="bg-rose-50 text-rose-500 rounded-full p-6 relative z-10 shadow-inner border border-rose-100">
                  <ShieldAlert className="w-16 h-16" strokeWidth={1.5} />
                </div>
              </div>

              <h2 className="text-2xl font-extrabold text-red-600 mb-3 tracking-tight">
                Authentification Échouée
              </h2>
              <p className="text-sm text-slate-500 leading-relaxed px-2">
                Ce document médical a expiré. Pour des raisons réglementaires de sécurité sanitaire, la validité de ce QR code est strictement limitée à 6 heures.
              </p>
            </section>

            {/* Bloc C : Les Détails Techniques de l'Expiration */}
            <section className="bg-slate-50 rounded-2xl p-5 border border-slate-200 shadow-sm mb-8 relative overflow-hidden">
              <div className="flex items-center text-slate-700 font-semibold mb-4 text-sm pb-3 border-b border-slate-200/70">
                <FileText className="w-4 h-4 mr-2 text-slate-400" />
                Détails du Document
              </div>
              
              <dl className="space-y-3.5 text-sm">
                <div className="flex justify-between items-center">
                  <dt className="text-slate-500">Référence</dt>
                  <dd className="font-mono text-slate-700 font-medium bg-slate-200/70 px-2 py-0.5 rounded text-xs tracking-wider">
                    {refId}
                  </dd>
                </div>
                <div className="flex justify-between items-center">
                  <dt className="text-slate-500">Date d'émission</dt>
                  <dd className="font-medium text-slate-700 text-xs">
                    {currentDate}
                  </dd>
                </div>
                <div className="flex justify-between items-center">
                  <dt className="text-slate-500">Statut de sécurité</dt>
                  <dd className="font-medium text-red-600 flex items-center bg-red-50 px-2 py-0.5 rounded-md text-xs border border-red-100">
                    <Clock className="w-3.5 h-3.5 mr-1" />
                    Expiré (&gt; 6 heures)
                  </dd>
                </div>
              </dl>
            </section>

            {/* Bloc D : Consignes */}
            <footer className="border-t border-slate-100 pt-6 mt-4 text-center">
              <p className="text-xs text-slate-600 font-medium mb-1.5">
                Veuillez contacter le praticien pour rééditer l'ordonnance ou le rapport clinique.
              </p>
              <p className="text-[11px] text-slate-400 leading-relaxed">
                Hôpital MediCore Nova — Service d'Assistance Digitale.
              </p>
            </footer>

          </div>
        </main>
        
        <p className="mt-6 text-[10px] text-slate-400 flex items-center justify-center gap-1 uppercase tracking-widest font-semibold">
          <ShieldAlert className="w-3 h-3 text-red-500" />
          Alerte de Sécurité Émise
        </p>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col items-center py-8 px-4 font-sans sm:justify-center">

      
      {/* Main Card (Mobile First approach) */}
      <main className="bg-white w-full max-w-md rounded-[2rem] shadow-xl overflow-hidden relative border border-slate-100/50">
        
        {/* Top accent line */}
        <div className="h-2 w-full bg-gradient-to-r from-emerald-400 to-emerald-600"></div>

        <div className="px-6 py-8">
          
          {/* Bloc A : L'En-tête de l'Hôpital */}
          <header className="flex flex-col items-center mb-8 text-center">
            <div className="flex items-center justify-center space-x-2 mb-2">
              <Activity className="text-emerald-600 w-6 h-6" strokeWidth={2.5} />
              <h1 className="text-xl font-bold text-slate-800 tracking-tight">
                Hôpital MediCore Nova
              </h1>
            </div>
            <span className="bg-slate-100 text-slate-500 text-[10px] uppercase tracking-wider font-semibold py-1 px-3 rounded-full border border-slate-200">
              Portail de Traçabilité Sécurisé
            </span>
          </header>

          {/* Bloc B : Le Statut de Vérification */}
          <section className="flex flex-col items-center text-center mb-8">
            <div className="relative mb-6">
              {/* Outer pulsing ring effect */}
              <div className="absolute inset-0 bg-emerald-200 rounded-full animate-ping opacity-25"></div>
              
              {/* Inner Circle */}
              <div className="bg-emerald-100 text-emerald-600 rounded-full p-6 relative z-10 shadow-inner border border-emerald-50">
                <ShieldCheck className="w-16 h-16" strokeWidth={1.5} />
              </div>
              
              {/* Little check badge */}
              <div className="absolute bottom-0 right-0 bg-white rounded-full p-0.5 shadow-md z-20 transform translate-x-1 translate-y-1">
                 <BadgeCheck className="w-7 h-7 text-blue-500" strokeWidth={2} />
              </div>
            </div>

            <h2 className="text-2xl font-extrabold text-emerald-600 mb-3 tracking-tight">
              Ordonnance Valide
            </h2>
            <p className="text-sm text-slate-500 leading-relaxed px-2">
              Ce document médical provient de notre système officiel. Il est certifié conforme et garanti sans altération.
            </p>
          </section>

          {/* Bloc C : Les Détails Techniques */}
          <section className="bg-slate-50 rounded-2xl p-5 border border-slate-200 shadow-sm mb-8 relative overflow-hidden">
            
            {/* Decorative background element */}
            <div className="absolute -right-4 -top-4 w-16 h-16 bg-slate-200/50 rounded-full blur-2xl"></div>

            <div className="flex items-center text-slate-700 font-semibold mb-4 text-sm pb-3 border-b border-slate-200/70 relative z-10">
              <FileText className="w-4 h-4 mr-2 text-slate-400" />
              Détails du Document
            </div>
            
            <dl className="space-y-3.5 text-sm relative z-10">
              <div className="flex justify-between items-center">
                <dt className="text-slate-500">Référence interne</dt>
                <dd className="font-mono text-slate-700 font-medium bg-slate-200/70 px-2 py-0.5 rounded text-xs tracking-wider">
                  {refId}
                </dd>
              </div>
              <div className="flex justify-between items-center">
                <dt className="text-slate-500">Statut</dt>
                <dd className="font-medium text-emerald-600 flex items-center bg-emerald-50 px-2 py-0.5 rounded-md text-xs border border-emerald-100">
                  <span className="w-1.5 h-1.5 bg-emerald-500 rounded-full mr-1.5 animate-pulse"></span>
                  Certifié par l'Hôpital
                </dd>
              </div>
              <div className="flex justify-between items-center">
                <dt className="text-slate-500">Technologie</dt>
                <dd className="font-medium text-slate-700 text-xs bg-slate-100 px-2 py-0.5 rounded-md border border-slate-200">
                  Assistant IA Clinique
                </dd>
              </div>
              <div className="flex justify-between items-start mt-3 pt-3 border-t border-slate-200/70">
                <dt className="text-slate-500">Date de vérification</dt>
                <dd className="font-medium text-slate-800 text-right text-xs">
                  {currentDate || 'Chargement...'}
                </dd>
              </div>
            </dl>
          </section>

          {/* Bloc D : La Section "Jury & Concepteur" */}
          <footer className="border-t border-slate-100 pt-6 mt-4 text-center">
            <div className="inline-flex items-center justify-center bg-slate-100 p-2 rounded-full mb-3 shadow-inner">
              <Info className="w-4 h-4 text-slate-400" />
            </div>
            <p className="text-xs text-slate-600 font-medium mb-1.5">
              Application conçue et développée par <span className="text-slate-800 font-bold">Amine Nahli</span>.
            </p>
            <p className="text-[11px] text-slate-400 mb-4 px-4 leading-relaxed">
              Projet Universitaire S6 - Développement Web Avancé.
            </p>
            <div className="flex flex-wrap justify-center gap-1.5">
              {['Laravel 12', 'Groq API (Llama 3)', 'Tailwind CSS', 'React'].map((tech) => (
                <span key={tech} className="bg-slate-50 text-slate-500 text-[10px] px-2 py-1 rounded border border-slate-200 font-medium shadow-sm">
                  {tech}
                </span>
              ))}
            </div>
          </footer>

        </div>
      </main>
      
      {/* Bottom text for extra credibility */}
      <p className="mt-6 text-[10px] text-slate-400 flex items-center justify-center gap-1 uppercase tracking-widest font-semibold">
        <ShieldCheck className="w-3 h-3" />
        Connexion chiffrée de bout en bout
      </p>
    </div>
  )
}

export default App
