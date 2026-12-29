'use client';

import { ChakraProvider } from '@chakra-ui/react';
import { system } from 'lib/styles/theme';
import type { ReactNode } from 'react';

import { ColorModeProvider } from './color-mode';
import { EmotionRegistry } from './emotion-registry';

export const Provider = ({ children }: { children: ReactNode }) => {
  return (
    <EmotionRegistry>
      <ChakraProvider value={system}>
        <ColorModeProvider>{children}</ColorModeProvider>
      </ChakraProvider>
    </EmotionRegistry>
  );
};
