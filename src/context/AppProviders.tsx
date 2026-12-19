import type { ReactNode } from 'react';
import { ThemeProvider } from './ThemeContext';
import { FavoritesProvider } from './FavoritesContext';
import { NavigationProvider } from './NavigationContext';
import { CalcStateProvider } from './CalcStateContext';
import { ToolUiProvider } from './ToolUiContext';

export function AppProviders({ children }: { children: ReactNode }) {
  return (
    <ThemeProvider>
      <FavoritesProvider>
        <ToolUiProvider>
          <NavigationProvider>
            <CalcStateProvider>{children}</CalcStateProvider>
          </NavigationProvider>
        </ToolUiProvider>
      </FavoritesProvider>
    </ThemeProvider>
  );
}
