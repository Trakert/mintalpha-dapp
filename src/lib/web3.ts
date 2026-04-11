import '@rainbow-me/rainbowkit/styles.css';
import {
  getDefaultConfig,
  RainbowKitProvider,
  darkTheme,
} from '@rainbow-me/rainbowkit';
import { http, WagmiProvider } from 'wagmi';
import { bsc } from 'wagmi/chains';
import {
  QueryClientProvider,
  QueryClient,
} from "@tanstack/react-query";

const projectId = 'bb67491d90469b8377755a9010aa974b';

export const config = getDefaultConfig({
  appName: 'MintAlpha',
  projectId: projectId,
  chains: [bsc],
  transports: {
    [bsc.id]: http('https://bsc-dataseed.binance.org'),
  },
});

export const queryClient = new QueryClient();

export { RainbowKitProvider, WagmiProvider, darkTheme };
