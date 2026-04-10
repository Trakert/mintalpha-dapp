import React from 'react';
import { I18nProvider } from '@/lib/i18n';
import Layout from '@/components/Layout';
import StakingCard from '@/components/StakingCard';
import OrderList from '@/components/OrderList';
import LegalDocs from '@/components/LegalDocs';
import { WagmiProvider, RainbowKitProvider, queryClient, config, darkTheme } from '@/lib/web3';
import { QueryClientProvider } from '@tanstack/react-query';

export default function App() {
  return (
    <WagmiProvider config={config}>
      <QueryClientProvider client={queryClient}>
        <RainbowKitProvider theme={darkTheme({
          accentColor: '#3d7eff',
          borderRadius: 'large',
        })}>
          <I18nProvider>
            <Layout>
              <div className="max-w-4xl mx-auto w-full px-2 md:px-6 space-y-6 md:space-y-12 py-4">
                <div className="grid grid-cols-1 gap-6">
                  <StakingCard />
                  <OrderList />
                  <LegalDocs />
                </div>
                
                <footer className="text-center pt-8 pb-24 opacity-20 transition-opacity hover:opacity-50">
                  <p className="text-[10px] uppercase font-black tracking-[0.2em] text-white">
                    MintAlpha Protocol • Secure Yield Engine
                  </p>
                </footer>
              </div>
            </Layout>
          </I18nProvider>
        </RainbowKitProvider>
      </QueryClientProvider>
    </WagmiProvider>
  );
}
