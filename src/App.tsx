import { useEffect } from 'react';
import { useTranslation } from 'react-i18next';
import { Route, Routes, useLocation } from 'react-router-dom';
import { Layout } from '@/components/Layout';
import { normalizeLanguage, resolveDirection, syncDocumentMetadata } from '@/i18n';
import { ArchitecturePage } from '@/pages/ArchitecturePage';
import { HomePage } from '@/pages/HomePage';
import { ModulesPage } from '@/pages/ModulesPage';
import { NotFoundPage } from '@/pages/NotFoundPage';
import { QuickstartPage } from '@/pages/QuickstartPage';
import { RoadmapPage } from '@/pages/RoadmapPage';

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
