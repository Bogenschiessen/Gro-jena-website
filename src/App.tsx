import { useEffect, useState } from 'react';
import { useHashRouter } from './lib/router';
import { SiteFooter, SiteHeader } from './components/Layout';
import { HomePage } from './pages/HomePage';
import { EinladungPage } from './pages/EinladungPage';
import { TerminePage } from './pages/TerminePage';
import { VideoPage } from './pages/VideoPage';
import { LinksPage } from './pages/LinksPage';
import { FuerEinsteigerPage } from './pages/FuerEinsteigerPage';
import { ProbetrainingPage } from './pages/ProbetrainingPage';
import { TurnierAnmeldungPage } from './pages/TurnierAnmeldungPage';
import { ImpressumPage } from './pages/ImpressumPage';
import { DatenschutzPage } from './pages/DatenschutzPage';
import { AdminPage } from './pages/AdminPage';

export default function App() {
  const { route, navigate } = useHashRouter();
  const [mapsQuotaExceeded, setMapsQuotaExceeded] = useState(false);

  useEffect(() => {
    const onQuotaExceeded = () => setMapsQuotaExceeded(true);
    window.addEventListener('gmp-quota-exceeded', onQuotaExceeded);
    return () => window.removeEventListener('gmp-quota-exceeded', onQuotaExceeded);
  }, []);

  const renderPage = () => {
    switch (route) {
      case '/einladung':
        return <EinladungPage onNavigate={navigate} />;
      case '/termine':
        return <TerminePage onNavigate={navigate} />;
      case '/video':
        return <VideoPage onNavigate={navigate} />;
      case '/links':
        return <LinksPage onNavigate={navigate} />;
      case '/fuer-einsteiger':
        return <FuerEinsteigerPage onNavigate={navigate} />;
      case '/probetraining':
        return <ProbetrainingPage onNavigate={navigate} />;
      case '/turnier-anmeldung':
        return <TurnierAnmeldungPage onNavigate={navigate} />;
      case '/impressum':
        return <ImpressumPage onNavigate={navigate} />;
      case '/datenschutz':
        return <DatenschutzPage onNavigate={navigate} />;
      case '/admin':
        return <AdminPage onNavigate={navigate} />;
      case '/':
      default:
        return <HomePage onNavigate={navigate} />;
    }
  };

  return (
    <div className="flex min-h-screen flex-col bg-sand text-ink">
      {mapsQuotaExceeded && (
        <div className="sticky top-0 z-[250] border-b border-amber-200 bg-amber-50 px-4 py-2.5 text-center text-xs text-amber-900 shadow-sm md:text-sm">
          <span>
            Google Maps Platform quota reached. If you are the app owner, visit{' '}
            <a
              href="https://developers.google.com/maps/ai/ai-studio?utm_campaign=gmp_mcp_codeassist_v1_aistudio#quota_exceeded_errors"
              target="_blank"
              rel="noopener noreferrer"
              className="font-semibold text-amber-950 underline hover:text-amber-800"
            >
              maps developer site
            </a>{' '}
            for instructions to update your account.
          </span>
        </div>
      )}
      <SiteHeader currentRoute={route} onNavigate={navigate} />
      <main className="flex-1">{renderPage()}</main>
      <SiteFooter onNavigate={navigate} />
    </div>
  );
}
