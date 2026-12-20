import { lazy, Suspense, useEffect, useState } from 'react';
import { AppProviders } from './context/AppProviders';
import { useTheme } from './context/ThemeContext';
import { useNavigation } from './context/NavigationContext';
import { Header } from './components/shell/Header';
import { Sidebar } from './components/shell/Sidebar';
import { SettingsPanel } from './components/shell/SettingsPanel';
import { Dashboard } from './components/shell/Dashboard';
import { ActiveStageBar } from './components/shell/ActiveStageBar';
import { MathPage } from './features/math/MathPage';
import { SandPage } from './features/sand/SandPage';
import { ChemPage } from './features/chem/ChemPage';
import { HydrationPage } from './features/hydration/HydrationPage';
import { BlenderPage } from './features/blender/BlenderPage';
import { LimePage } from './features/lime/LimePage';
import { WellborePage } from './features/wellbore/WellborePage';
import { HpPage } from './features/hp/HpPage';
import { WelcomePage } from './features/welcome/WelcomePage';

const BulletinsPage = lazy(() =>
  import('./features/bulletins/BulletinsPage').then((m) => ({ default: m.BulletinsPage })),
);

function BulletinsHost() {
  const { tab } = useNavigation();
  const [mounted, setMounted] = useState(tab === 'bulletins');

  useEffect(() => {
    if (tab === 'bulletins') setMounted(true);
  }, [tab]);

  if (!mounted) {
    return <div className={`section${tab === 'bulletins' ? ' active' : ''}`} id="s-bulletins" />;
  }

  return (
    <Suspense
      fallback={
        <div className={`section${tab === 'bulletins' ? ' active' : ''}`} id="s-bulletins">
          <div className="tool-empty">Loading field bulletins…</div>
        </div>
      }
    >
      <BulletinsPage />
    </Suspense>
  );
}

function AppShell() {
  return (
    <div className="amped-app-root">
      <Sidebar />
      <SettingsPanel />
      <Header />
      <ActiveStageBar />
      <div className="app-content">
        <Dashboard />
        <MathPage />
        <SandPage />
        <ChemPage />
        <HydrationPage />
        <BlenderPage />
        <LimePage />
        <WellborePage />
        <HpPage />
        <BulletinsHost />
      </div>
    </div>
  );
}

function AppGate() {
  const { needsOnboarding } = useTheme();
  if (needsOnboarding) return <WelcomePage />;
  return <AppShell />;
}

/**
 * Full React app — first-run welcome gate, then shell + calculator sections.
 */
export default function App() {
  return (
    <AppProviders>
      <AppGate />
    </AppProviders>
  );
}
