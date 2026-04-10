import React, { useState } from 'react';
import { useI18n } from '@/lib/i18n';
import { motion, AnimatePresence } from 'motion/react';
import { X, ChevronRight, FileText, Shield, Scale } from 'lucide-react';

export default function LegalDocs() {
  const { t } = useI18n();
  const [activeDoc, setActiveDoc] = useState<string | null>(null);

  const docs = [
    { 
      id: 'legal', 
      title: t('legal_notice'), 
      icon: Scale,
      content: 'MintAlpha is a decentralized protocol. Use at your own risk. Digital assets are highly volatile and involve significant risk of loss. This platform does not provide financial advice.'
    },
    { 
      id: 'terms', 
      title: t('terms'), 
      icon: FileText,
      content: 'By using MintAlpha, you agree to the terms of service. You represent that you are of legal age and are not located in a prohibited jurisdiction. Fees and ROI calculations are subject to smart contract logic.'
    },
    { 
      id: 'privacy', 
      title: t('privacy'), 
      icon: Shield,
      content: 'We do not collect personal data. Your interactions are recorded on the public blockchain. We use browser cookies only for language preferences and basic UI state.'
    }
  ];

  return (
    <div className="space-y-2 px-2">
      {docs.map((doc) => (
        <button
          key={doc.id}
          onClick={() => setActiveDoc(doc.id)}
          className="w-full flex items-center justify-between p-4 glass-card hover:bg-white/5 transition-all text-sm group"
        >
          <div className="flex items-center gap-3">
            <doc.icon size={18} className="text-zinc-500 group-hover:text-accent transition-colors" />
            <span className="font-bold text-zinc-400 group-hover:text-white transition-colors">{doc.title}</span>
          </div>
          <ChevronRight size={16} className="text-zinc-700" />
        </button>
      ))}

      <AnimatePresence>
        {activeDoc && (
          <div className="fixed inset-0 z-[100] flex items-center justify-center p-6 bg-background/80 backdrop-blur-sm">
            <motion.div 
              initial={{ y: 50, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              exit={{ y: 50, opacity: 0 }}
              className="glass-card-bright w-full max-w-sm p-8 space-y-6"
            >
              <div className="flex items-center justify-between">
                <h3 className="text-xl font-bold">{docs.find(d => d.id === activeDoc)?.title}</h3>
                <button onClick={() => setActiveDoc(null)} className="text-zinc-500 hover:text-white">
                  <X size={24} />
                </button>
              </div>

              <div className="text-zinc-400 text-sm leading-relaxed space-y-4">
                <p>{docs.find(d => d.id === activeDoc)?.content}</p>
                <p>Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.</p>
              </div>

              <button 
                onClick={() => setActiveDoc(null)}
                className="w-full btn-secondary py-3"
              >
                Close
              </button>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}
