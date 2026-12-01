import { useEffect, useState } from 'react';
import { ConsultationForm } from '../common/ConsultationForm';
import { BottomNav } from './BottomNav';
import { Footer } from './Footer';
import { Header } from './Header';
import { MobileDrawer } from './MobileDrawer';
import { WatermarkBackdrop } from './WatermarkBackdrop';
import { WhatsAppFab } from './WhatsAppFab';

export function PageLayout({ variant, title, logoSrc, watermarkSrc, showBottomNav = false, showFooterDisciplines = false, children }) {
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [consultationOpen, setConsultationOpen] = useState(false);

  useEffect(() => {
    if (!consultationOpen) return undefined;

    const previousOverflow = document.body.style.overflow;
    const closeOnEscape = (event) => {
      if (event.key === 'Escape') setConsultationOpen(false);
    };

    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', closeOnEscape);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', closeOnEscape);
    };
  }, [consultationOpen]);

  return (
    <>
      <WatermarkBackdrop src={watermarkSrc} />
      <Header
        logoSrc={logoSrc}
        onBookClick={() => setConsultationOpen(true)}
        onOpenDrawer={() => setDrawerOpen(true)}
        title={title}
        variant={variant}
      />
      {variant === 'home' && <MobileDrawer isOpen={drawerOpen} onBookClick={() => setConsultationOpen(true)} onClose={() => setDrawerOpen(false)} />}
      {consultationOpen && (
        <div
          className="fixed inset-0 z-[80] flex items-center justify-center overflow-y-auto bg-inverse-surface/60 p-3 pt-20 backdrop-blur-sm md:p-6"
          onMouseDown={(event) => {
            if (event.target === event.currentTarget) setConsultationOpen(false);
          }}
        >
          <div aria-labelledby="consultation-form-heading" aria-modal="true" className="max-h-full w-full max-w-2xl overflow-y-auto rounded-2xl bg-surface-bright shadow-2xl" role="dialog">
            <ConsultationForm modal onClose={() => setConsultationOpen(false)} />
          </div>
        </div>
      )}
      <main className={`relative z-10 flex w-full flex-1 flex-col pt-16 ${showBottomNav ? 'pb-24 md:pb-0' : ''}`}>
        <div className="flex w-full flex-1 flex-col">{children}</div>
        <Footer logoSrc={logoSrc} showDisciplines={showFooterDisciplines} />
      </main>
      <WhatsAppFab hasBottomNav={showBottomNav} />
      {showBottomNav && <BottomNav />}
    </>
  );
}
