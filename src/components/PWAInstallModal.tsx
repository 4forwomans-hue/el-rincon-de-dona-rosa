import React, { useEffect, useState } from 'react';
import { Download, Share, PlusSquare, X, WifiOff } from 'lucide-react';
import { BrandLogo } from './BrandLogo';

interface BeforeInstallPromptEvent extends Event {
  prompt: () => Promise<void>;
  userChoice: Promise<{ outcome: 'accepted' | 'dismissed'; platform: string }>;
}

export function usePWAInstall() {
  const [deferredPrompt, setDeferredPrompt] = useState<BeforeInstallPromptEvent | null>(null);
  const [isInstalled, setIsInstalled] = useState(false);
  const [isIOS, setIsIOS] = useState(false);

  useEffect(() => {
    const isStandalone =
      window.matchMedia('(display-mode: standalone)').matches ||
      (window.navigator as unknown as { standalone?: boolean }).standalone === true;
    setIsInstalled(isStandalone);

    const ua = window.navigator.userAgent.toLowerCase();
    setIsIOS(/iphone|ipad|ipod/.test(ua));

    const onPrompt = (e: Event) => {
      e.preventDefault();
      setDeferredPrompt(e as BeforeInstallPromptEvent);
    };
    const onInstalled = () => {
      setIsInstalled(true);
      setDeferredPrompt(null);
    };

    window.addEventListener('beforeinstallprompt', onPrompt);
    window.addEventListener('appinstalled', onInstalled);
    return () => {
      window.removeEventListener('beforeinstallprompt', onPrompt);
      window.removeEventListener('appinstalled', onInstalled);
    };
  }, []);

  const install = async () => {
    if (!deferredPrompt) return false;
    await deferredPrompt.prompt();
    const { outcome } = await deferredPrompt.userChoice;
    if (outcome === 'accepted') {
      setIsInstalled(true);
      setDeferredPrompt(null);
      return true;
    }
    return false;
  };

  return { isInstallable: Boolean(deferredPrompt), isInstalled, isIOS, install };
}

export const PWAInstallButton: React.FC<{
  onInstalledTrack?: () => void;
  variant?: 'A' | 'B';
  compact?: boolean;
}> = ({ onInstalledTrack, variant = 'A', compact = false }) => {
  const { isInstallable, isInstalled, isIOS, install } = usePWAInstall();
  const [showGuide, setShowGuide] = useState(false);

  if (isInstalled) return null;

  const handleClick = async () => {
    if (isInstallable) {
      const ok = await install();
      if (ok && onInstalledTrack) onInstalledTrack();
    } else {
      setShowGuide(true);
    }
  };

  return (
    <>
      <button
        type="button"
        onClick={handleClick}
        className={
          compact
            ? 'inline-flex items-center gap-1.5 px-3 py-2 rounded-xl bg-[#E9BD55]/15 hover:bg-[#E9BD55]/25 text-[#E9BD55] text-xs font-semibold transition-colors whitespace-nowrap shrink-0 min-h-[40px]'
            : 'inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-[#E9BD55] text-[#2B1730] font-semibold text-sm hover:bg-[#F7DC91] transition-colors w-full min-h-[48px]'
        }
      >
        <Download className="w-4 h-4" />
        <span>Instalar app</span>
      </button>

      {showGuide && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 backdrop-blur-sm p-4">
          <div className="w-full max-w-sm rounded-3xl bg-[#371E3E] border border-[#E9BD55]/40 p-6 text-[#FBF6EC] shadow-2xl animate-fade-up">
            <div className="flex items-start justify-between gap-3">
              <div className="flex items-center gap-3">
                <BrandLogo variant={variant} size={42} />
                <div>
                  <h3 className="font-serif text-lg font-semibold">Instalar en tu celular</h3>
                  <p className="text-xs text-[#FBF6EC]/70">El Rincón de Doña Rosa</p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setShowGuide(false)}
                className="p-2 rounded-full hover:bg-white/10 min-w-[40px] min-h-[40px] flex items-center justify-center"
                aria-label="Cerrar"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {isIOS ? (
              <div className="mt-5 space-y-4 text-sm text-[#FBF6EC]/90">
                <p>En iPhone o iPad, agrega el rincón a tu pantalla de inicio en dos pasos:</p>
                <div className="flex items-center gap-3 p-3 rounded-2xl bg-[#2B1730]/70">
                  <div className="w-10 h-10 rounded-xl bg-[#E9BD55]/15 flex items-center justify-center shrink-0">
                    <Share className="w-5 h-5 text-[#E9BD55]" />
                  </div>
                  <p>1. Toca el botón <strong>Compartir</strong> en la barra de Safari.</p>
                </div>
                <div className="flex items-center gap-3 p-3 rounded-2xl bg-[#2B1730]/70">
                  <div className="w-10 h-10 rounded-xl bg-[#E9BD55]/15 flex items-center justify-center shrink-0">
                    <PlusSquare className="w-5 h-5 text-[#E9BD55]" />
                  </div>
                  <p>2. Desliza y toca <strong>Agregar a inicio</strong>.</p>
                </div>
              </div>
            ) : (
              <div className="mt-5 space-y-3 text-sm text-[#FBF6EC]/90">
                <p>Abre el menú de tu navegador (los tres puntos en la esquina superior derecha) y toca <strong>Instalar aplicación</strong> o <strong>Agregar a pantalla principal</strong>.</p>
                <p className="text-xs text-[#FBF6EC]/70">Así podrás entrar con un toque y leer tu carta del día incluso sin conexión.</p>
              </div>
            )}

            <button
              type="button"
              onClick={() => setShowGuide(false)}
              className="mt-6 w-full py-3 rounded-xl bg-[#E9BD55] text-[#2B1730] font-semibold text-sm hover:bg-[#F7DC91] transition-colors min-h-[44px]"
            >
              Entendido
            </button>
          </div>
        </div>
      )}
    </>
  );
};

export const OfflineIndicator: React.FC = () => {
  const [online, setOnline] = useState(typeof navigator !== 'undefined' ? navigator.onLine : true);

  useEffect(() => {
    const on = () => setOnline(true);
    const off = () => setOnline(false);
    window.addEventListener('online', on);
    window.addEventListener('offline', off);
    return () => {
      window.removeEventListener('online', on);
      window.removeEventListener('offline', off);
    };
  }, []);

  if (online) return null;

  return (
    <div className="fixed top-2 left-1/2 -translate-x-1/2 z-50 px-4 py-2 rounded-full bg-[#7A2348] border border-[#E9BD55]/60 text-[#FBF6EC] text-xs font-medium shadow-lg flex items-center gap-2 whitespace-nowrap">
      <WifiOff className="w-3.5 h-3.5 text-[#E9BD55]" />
      <span>Sin conexión — usando datos guardados</span>
    </div>
  );
};
