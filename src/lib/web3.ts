import '@rainbow-me/rainbowkit/styles.css';
import {
  getDefaultWallets,
  RainbowKitProvider,
  darkTheme,
} from '@rainbow-me/rainbowkit';
import { createConfig, http, WagmiProvider } from 'wagmi';
import { bsc } from 'wagmi/chains';
import {
  QueryClientProvider,
  QueryClient,
} from "@tanstack/react-query";

const projectId = 'bb67491d90469b8377755a9010aa974b';

// Usamos getDefaultWallets que es más estable y ligero para el compilador
const { wallets } = getDefaultWallets({
  appName: 'MintAlpha',
  projectId,
});

export const config = createConfig({
  connectors: wallets[0].wallets.map(w => w({})), // Simplificación para el compilador
  chains: [bsc],
  transports: {
    [bsc.id]: http('https://bsc-dataseed.binance.org'),
  },
});

export const queryClient = new QueryClient();

export { RainbowKitProvider, WagmiProvider, darkTheme };
