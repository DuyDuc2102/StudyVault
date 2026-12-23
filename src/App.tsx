import React from 'react';
import { HashRouter, Route, Routes } from 'react-router';
import { Layout } from './components/Layout';
import { ToastProvider } from './components/ui/Toast';
import { I18nProvider } from './i18n';
import { AgentOnboardingPage } from './pages/AgentOnboardingPage';
import { HomePage } from './pages/HomePage';
import { ImportWizardPage } from './pages/ImportWizardPage';
import { ItemRouterPage } from './pages/ItemRouterPage';
import { ManagePage } from './pages/ManagePage';
import { ProgressPage } from './pages/ProgressPage';
import { QuizEditorPage } from './pages/QuizEditorPage';
import { SearchPage } from './pages/SearchPage';
import { SpacePage } from './pages/SpacePage';
import { VaultProvider } from './store/useVaultStore';
import { ThemeProvider } from './theme/ThemeProvider';
import { WallpaperProvider } from './theme/WallpaperProvider';

export const App: React.FC = () => {
  return (
    <ThemeProvider>
      <WallpaperProvider>
        <I18nProvider>
          <ToastProvider>
            <VaultProvider>
              <HashRouter>
                <Layout>
                  <Routes>
                    <Route path="/" element={<HomePage />} />
                    <Route path="/s/:spaceSlug" element={<SpacePage />} />
                    <Route path="/s/:spaceSlug/:itemSlug" element={<ItemRouterPage />} />
                    <Route path="/manage" element={<ManagePage />} />
                    <Route path="/manage/quiz/:itemId" element={<QuizEditorPage />} />
                    <Route path="/import" element={<ImportWizardPage />} />
                    <Route path="/agent" element={<AgentOnboardingPage />} />
                    <Route path="/me" element={<ProgressPage />} />
                    <Route path="/search" element={<SearchPage />} />
                    <Route path="*" element={<HomePage />} />
                  </Routes>
                </Layout>
              </HashRouter>
            </VaultProvider>
          </ToastProvider>
        </I18nProvider>
      </WallpaperProvider>
    </ThemeProvider>
  );
};

export default App;
