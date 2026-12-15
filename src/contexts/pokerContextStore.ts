import { createContext } from 'react';
import type { PokerContextProps } from './types';

// Keep context identity independent of the provider's hot-reloaded module.
export const PokerContext = createContext<PokerContextProps | undefined>(undefined);