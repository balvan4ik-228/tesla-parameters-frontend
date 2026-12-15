import { useEffect, useState } from 'react';

type InstallPrompt = Event & { prompt: () => Promise<unknown> };

export function InstallTeslaApp() {
  const [installPrompt, setInstallPrompt] = useState<InstallPrompt | null>(null);

  useEffect(() => {
    function offerInstall(event: Event) {
      event.preventDefault();
      setInstallPrompt(event as InstallPrompt);
    }
    function markInstalled() {
      setInstallPrompt(null);
    }
    window.addEventListener('beforeinstallprompt', offerInstall);
    window.addEventListener('appinstalled', markInstalled);
    return () => {
      window.removeEventListener('beforeinstallprompt', offerInstall);
      window.removeEventListener('appinstalled', markInstalled);
    };
  }, []);

  if (!installPrompt) return null;

  function install() {
    if (!installPrompt) return;
    void installPrompt.prompt().catch(() => {});
    setInstallPrompt(null);
  }

  return <button className="install-app" type="button" onClick={install}>Установить приложение</button>;
}
