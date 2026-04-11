import React, { createContext, useContext, useState, ReactNode } from 'react';

type Language = 'en' | 'es' | 'pt';

interface Translations {
  [key: string]: {
    [key in Language]: string;
  };
}

const translations: Translations = {
  // Navigation
  home: { en: 'Home', es: 'Inicio', pt: 'Início' },
  pool: { en: 'Pool', es: 'Pool', pt: 'Pool' },
  profile: { en: 'Profile', es: 'Perfil', pt: 'Perfil' },
  orders: { en: 'My Orders', es: 'Mis Pedidos', pt: 'Meus Pedidos' },
  
  // Staking
  balance: { en: 'Balance', es: 'Saldo', pt: 'Saldo' },
  withdraw: { en: 'Withdraw', es: 'Retirar', pt: 'Retirar' },
  transfer: { en: 'Deposit', es: 'Depositar', pt: 'Depositar' },
  deposit_now: { en: 'Deposit Now', es: 'Depositar Ahora', pt: 'Depositar Agora' },
  stake: { en: 'Run Now', es: 'Correr Ahora', pt: 'Correr Agora' },
  duration: { en: 'Duration', es: 'Duración', pt: 'Duração' },
  days: { en: 'Days', es: 'Días', pt: 'Dias' },
  roi: { en: 'Daily ROI', es: 'ROI Diario', pt: 'ROI Diário' },
  total_staked: { en: 'Total Staked', es: 'Total Invertido', pt: 'Total Investido' },
  
  // Orders
  active_orders: { en: 'Active Orders', es: 'Pedidos Activos', pt: 'Pedidos Ativos' },
  no_orders: { en: 'No active orders found.', es: 'No se encontraron pedidos activos.', pt: 'Nenhum pedido ativo encontrado.' },
  claim_reward: { en: 'Claim Reward', es: 'Cobrar Ganancia', pt: 'Coletar Lucro' },
  withdraw_principal: { en: 'Withdraw Principal', es: 'Retirar Capital', pt: 'Retirar Capital' },
  unlocks_in: { en: 'Unlocks in', es: 'Desbloqueo en', pt: 'Desbloqueia em' },
  
  // Legal
  legal_notice: { en: 'Legal Notice', es: 'Aviso Legal', pt: 'Aviso Legal' },
  terms: { en: 'Terms of Service', es: 'Condiciones del Servicio', pt: 'Termos de Serviço' },
  privacy: { en: 'Privacy Policy', es: 'Política de Privacidad', pt: 'Política de Privacidade' },
};

interface I18nContextType {
  lang: Language;
  setLang: (lang: Language) => void;
  t: (key: string) => string;
}

const I18nContext = createContext<I18nContextType | undefined>(undefined);

export function I18nProvider({ children }: { children: ReactNode }) {
  const [lang, setLang] = useState<Language>('es');

  const t = (key: string) => {
    return translations[key]?.[lang] || key;
  };

  return (
    <I18nContext.Provider value={{ lang, setLang, t }}>
      {children}
    </I18nContext.Provider>
  );
}

export function useI18n() {
  const context = useContext(I18nContext);
  if (!context) {
    throw new Error('useI18n must be used within an I18nProvider');
  }
  return context;
}
