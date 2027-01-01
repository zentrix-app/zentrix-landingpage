'use client';

import { createContext, useContext, useState, useCallback, useEffect } from 'react';
import { InfoModal, type InfoModalContentKey } from '@/components/ui/InfoModal';

const NORMALIZED_SLUG_MAP: Record<string, InfoModalContentKey> = {
  aboutus: 'modal.infoModal.aboutUs',
  about: 'modal.infoModal.aboutUs',
  privacypolicy: 'modal.infoModal.privacyPolicy',
  privacy: 'modal.infoModal.privacyPolicy',
  riskwarning: 'modal.infoModal.riskWarning',
  risk: 'modal.infoModal.riskWarning',
};

// Map Modal Content Key to SEO-friendly URL slug
const SLUG_MAP: Record<InfoModalContentKey, string> = {
  'modal.infoModal.aboutUs': 'about-us',
  'modal.infoModal.privacyPolicy': 'privacy-policy',
  'modal.infoModal.riskWarning': 'risk-warning',
};

interface ModalContextValue {
  openInfoModal: (contentKey: InfoModalContentKey) => void;
  closeInfoModal: () => void;
  isInfoModalOpen: boolean;
  infoModalContentKey: InfoModalContentKey;
}

const ModalContext = createContext<ModalContextValue | null>(null);

export function ModalProvider({ children }: { children: React.ReactNode }) {
  const [isInfoOpen, setIsInfoOpen] = useState(false);
  const [infoContentKey, setInfoContentKey] =
    useState<InfoModalContentKey>('modal.infoModal.aboutUs');

  const openInfoModal = useCallback((contentKey: InfoModalContentKey) => {
    setIsInfoOpen(true);
    setInfoContentKey(contentKey);

    // Update URL slug in ?ref= without scrolling the browser
    if (typeof window !== 'undefined') {
      const slug = SLUG_MAP[contentKey];
      if (slug) {
        const url = new URL(window.location.href);
        if (url.searchParams.get('ref') !== slug) {
          url.searchParams.set('ref', slug);
          window.history.pushState(null, '', url.pathname + url.search);
        }
      }
    }
  }, []);

  const closeInfoModal = useCallback(() => {
    setIsInfoOpen(false);

    // Clear ?ref from URL
    if (typeof window !== 'undefined') {
      const url = new URL(window.location.href);
      if (url.searchParams.has('ref')) {
        url.searchParams.delete('ref');
        const newUrl = url.search ? url.pathname + url.search : url.pathname;
        window.history.pushState(null, '', newUrl);
      }
    }
  }, []);

  // Listen for query changes to auto-open matching modals
  useEffect(() => {
    if (typeof window === 'undefined') return;

    const handleUrlChange = () => {
      const urlParams = new URLSearchParams(window.location.search);
      const slug = urlParams.get('ref');
      const targetKey = slug
        ? NORMALIZED_SLUG_MAP[slug.toLowerCase().replace(/[-_]/g, '')]
        : undefined;

      if (targetKey) {
        setIsInfoOpen(true);
        setInfoContentKey(targetKey);
      } else {
        // Only close if it's currently open to avoid unnecessary re-renders
        setIsInfoOpen((prev) => {
          if (prev) return false;
          return prev;
        });
      }
    };

    // Run check on mount
    handleUrlChange();

    window.addEventListener('popstate', handleUrlChange);

    return () => {
      window.removeEventListener('popstate', handleUrlChange);
    };
  }, []);

  return (
    <ModalContext.Provider
      value={{
        openInfoModal,
        closeInfoModal,
        isInfoModalOpen: isInfoOpen,
        infoModalContentKey: infoContentKey,
      }}
    >
      {children}
      <InfoModal
        isOpen={isInfoOpen}
        onClose={closeInfoModal}
        activeContentKey={infoContentKey}
        onSelectContentKey={openInfoModal}
      />
    </ModalContext.Provider>
  );
}

export function useInfoModal() {
  const context = useContext(ModalContext);
  if (!context) {
    throw new Error('useInfoModal must be used within ModalProvider');
  }
  return {
    openInfoModal: context.openInfoModal,
    closeInfoModal: context.closeInfoModal,
    isInfoModalOpen: context.isInfoModalOpen,
    infoModalContentKey: context.infoModalContentKey,
  };
}
