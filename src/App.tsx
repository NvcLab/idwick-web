import { useEffect } from 'react';
import { useTranslation } from 'react-i18next';
import { Route, Routes, useLocation } from 'react-router-dom';
import { Layout } from '@/components/Layout';
import { normalizeLanguage, resolveDirection, syncDocumentMetadata } from '@/i18n';
import { ArchitecturePage } from '@/pages/ArchitecturePage';
import { ComparePage } from '@/pages/ComparePage';
import { HomePage } from '@/pages/HomePage';
import { IntegrationsPage } from '@/pages/IntegrationsPage';
import { ModulesPage } from '@/pages/ModulesPage';
import { NotFoundPage } from '@/pages/NotFoundPage';
import { QuickstartPage } from '@/pages/QuickstartPage';
import { RoadmapPage } from '@/pages/RoadmapPage';
import { SecurityPage } from '@/pages/SecurityPage';

export function App() {
  const { i18n } = useTranslation();
  const location = useLocation();

  useEffect(() => {
    const lang = normalizeLanguage(i18n.resolvedLanguage);
    const dir = resolveDirection(location.search);
    syncDocumentMetadata(lang, dir);
  }, [i18n.resolvedLanguage, location.search]);

  return (
    <Layout>
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/integrations" element={<IntegrationsPage />} />
        <Route path="/compare" element={<ComparePage />} />
        <Route path="/security" element={<SecurityPage />} />
        <Route path="/quickstart" element={<QuickstartPage />} />
        <Route path="/modules" element={<ModulesPage />} />
        <Route path="/architecture" element={<ArchitecturePage />} />
        <Route path="/roadmap" element={<RoadmapPage />} />
        <Route path="*" element={<NotFoundPage />} />
      </Routes>
    </Layout>
  );
}

export default App;
