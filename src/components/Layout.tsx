import React, { useState } from 'react';
import { 
  Home, 
  Layers, 
  User, 
  Globe, 
  Menu, 
  X, 
  Wallet, 
  ShieldCheck, 
  Clock,
  AlertCircle
} from 'lucide-react';
import { ConnectButton } from '@rainbow-me/rainbowkit';
import { motion, AnimatePresence } from 'motion/react';
import { useI18n } from '@/lib/i18n';

interface LayoutProps {
  children: React.ReactNode;
}

export default function Layout({ children }: LayoutProps) {
  const { lang, setLang, t } = useI18n();
  const [isLangOpen, setIsLangOpen] = useState(false);

  const languages = [
    { code: 'en', name: 'English', flag: '🇺🇸' },
    { code: 'es', name: 'Español', flag: '🇪🇸' },
    { code: 'pt', name: 'Português', flag: '🇧🇷' },
  ];

  return (
    <div className="flex flex-col min-h-screen relative bg-background">
      {/* Network Warning Banner */}
      <div className="bg-accent/10 border-b border-accent/20 py-2 px-4 flex items-center justify-center gap-2 text-[10px] md:text-xs font-bold text-accent uppercase tracking-widest text-center z-[100]">
        <AlertCircle size={14} />
        {lang === 'es' ? 'Importante: Depósitos solo en USDT (Red BEP20 / BSC)' : 
         lang === 'pt' ? 'Importante: Depósitos apenas em USDT (Rede BEP20 / BSC)' :
         'Important: Deposits only in USDT (BEP20 / BSC Network)'}
      </div>

      <div className="flex-grow flex flex-col max-w-5xl mx-auto w-full relative">
        {/* Top Header */}
        <header className="sticky top-0 z-50 glass-card-bright rounded-t-none rounded-b-3xl px-6 py-4 flex items-center justify-between mt-2 mx-4 shadow-xl">
          <div className="flex items-center gap-2">
            <div className="w-10 h-10 bg-accent rounded-xl flex items-center justify-center shadow-lg shadow-accent/20">
              <ShieldCheck className="text-white" size={24} />
            </div>
            <div>
              <h1 className="text-lg font-black tracking-tight leading-none text-white">MintAlpha</h1>
              <p className="text-[10px] text-accent font-bold uppercase tracking-widest">Protocol</p>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <button 
              onClick={(e) => {
                e.preventDefault();
                setIsLangOpen(!isLangOpen);
              }}
              className="w-10 h-10 bg-white/5 rounded-xl flex items-center justify-center hover:bg-white/10 transition-all cursor-pointer z-50"
            >
              <Globe size={20} className="text-zinc-400" />
            </button>
            
            <div className="z-50">
              <ConnectButton.Custom>
                {({ account, chain, openConnectModal, mounted }) => {
                  const ready = mounted;
                  const connected = ready && account && chain;
                  return (
                    <div {...(!ready && { 'aria-hidden': true, style: { opacity: 0, pointerEvents: 'none', userSelect: 'none' } })}>
                      {connected ? (
                        <button onClick={openConnectModal} className="w-10 h-10 bg-white/5 rounded-xl flex items-center justify-center hover:bg-white/10 transition-all border border-accent/20 cursor-pointer">
                          <Wallet size={20} className="text-accent" />
                        </button>
                      ) : (
                        <button onClick={openConnectModal} className="bg-accent hover:bg-accent/90 text-white rounded-xl px-4 py-2.5 text-xs font-bold transition-all shadow-lg shadow-accent/20 cursor-pointer">
                          {t('balance')}
                        </button>
                      )}
                    </div>
                  );
                }}
              </ConnectButton.Custom>
            </div>
          </div>
        </header>

        {/* Language Modal */}
        <AnimatePresence>
          {isLangOpen && (
            <motion.div 
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className="absolute top-24 left-6 right-6 z-[60] glass-card-bright p-4 space-y-2"
            >
              {languages.map((l) => (
                <button
                  key={l.code}
                  onClick={() => {
                    setLang(l.code as any);
                    setIsLangOpen(false);
                  }}
                  className={`w-full flex items-center justify-between px-4 py-3 rounded-xl transition-all cursor-pointer ${lang === l.code ? 'bg-accent/10 text-accent' : 'hover:bg-white/5 text-zinc-400'}`}
                >
                  <span className="font-medium text-sm">{l.name}</span>
                  <span className="text-xl">{l.flag}</span>
                </button>
              ))}
            </motion.div>
          )}
        </AnimatePresence>

        {/* Main Content */}
        <main className="flex-grow px-4 pb-32 overflow-y-auto">
          {children}
        </main>

        {/* Bottom Navigation */}
        <nav className="fixed bottom-6 left-6 right-6 z-[40] glass-card-bright rounded-3xl p-2 flex justify-between max-w-sm mx-auto shadow-2xl">
          <button className="flex flex-col items-center gap-1 flex-1 py-2 text-accent cursor-pointer">
            <Home size={22} />
            <span className="text-[10px] font-bold uppercase tracking-tighter">{t('home')}</span>
          </button>
          <button className="flex flex-col items-center gap-1 flex-1 py-2 text-zinc-500 hover:text-white transition-all cursor-pointer text-center">
            <Layers size={22} className="mx-auto" />
            <span className="text-[10px] font-bold uppercase tracking-tighter">{t('pool')}</span>
          </button>
          <button className="flex flex-col items-center gap-1 flex-1 py-2 text-zinc-500 hover:text-white transition-all cursor-pointer text-center">
            <Clock size={22} className="mx-auto" />
            <span className="text-[10px] font-bold uppercase tracking-tighter">{t('orders')}</span>
          </button>
          <button className="flex flex-col items-center gap-1 flex-1 py-2 text-zinc-500 hover:text-white transition-all cursor-pointer text-center">
            <User size={22} className="mx-auto" />
            <span className="text-[10px] font-bold uppercase tracking-tighter">{t('profile')}</span>
          </button>
        </nav>
      </div>
    </div>
  );
}
