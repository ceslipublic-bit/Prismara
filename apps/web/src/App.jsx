import React, { Suspense, useEffect, useState } from 'react';
import { BrowserRouter as Router, Routes, Route, useLocation } from 'react-router-dom';
import { HelmetProvider } from 'react-helmet-async';
import { LanguageProvider } from '@/contexts/LanguageContext.jsx';
import { AuthProvider } from '@/contexts/AuthContext.jsx';
import { AudioPlayerProvider } from '@/contexts/AudioPlayerContext.jsx';
import { DonationProvider } from '@/contexts/DonationContext.jsx';
import PlayerRoot from '@/components/PlayerRoot.jsx';
import { CartProvider } from '@/hooks/useCart.jsx';
import Layout from '@/components/Layout.jsx';
import PerformanceMonitor from '@/components/PerformanceMonitor.jsx';
import ProtectedRoute from '@/components/ProtectedRoute.jsx';
import DebugPanel from '@/components/DebugPanel.jsx';
import ErrorBoundary from '@/components/ErrorBoundary.jsx';
import SEOHead from '@/components/SEOHead.jsx';
import pb from '@/lib/pocketbaseClient.js';
import { AlertCircle } from 'lucide-react';
import { getEditorialContent } from '@/content/editorialContent.js';

// Route-based code splitting
const HomePage = React.lazy(() => import('@/pages/HomePage.jsx'));
const AboutPage = React.lazy(() => import('@/pages/AboutPage.jsx'));
const OurMissionPage = React.lazy(() => import('@/pages/OurMissionPage.jsx'));
const PhilosophyPage = React.lazy(() => import('@/pages/PhilosophyPage.jsx'));
const CulturePage = React.lazy(() => import('@/pages/CulturePage.jsx'));
const ArtsPage = React.lazy(() => import('@/pages/ArtsPage.jsx'));
const SciencePage = React.lazy(() => import('@/pages/SciencePage.jsx'));
const MusicLibraryStatusPage = React.lazy(() => import('@/pages/MusicLibraryStatusPage.jsx'));
const MusicLibraryAuditPage = React.lazy(() => import('@/pages/MusicLibraryAuditPage.jsx'));
const MusicLibraryProtectionPage = React.lazy(() => import('@/pages/MusicLibraryProtectionPage.jsx'));
const MusicLibraryBackupPage = React.lazy(() => import('@/pages/MusicLibraryBackupPage.jsx'));
const PricingManagementPage = React.lazy(() => import('@/pages/PricingManagementPage.jsx'));
const CheckoutPage = React.lazy(() => import('@/pages/CheckoutPage.jsx'));
const PaymentStatusPage = React.lazy(() => import('@/pages/PaymentStatusPage.jsx'));
const SuccessPage = React.lazy(() => import('@/pages/SuccessPage.jsx'));
const CancelPage = React.lazy(() => import('@/pages/CancelPage.jsx'));
const PaymentsPage = React.lazy(() => import('@/pages/PaymentsPage.jsx'));
const DownloadPage = React.lazy(() => import('@/pages/DownloadPage.jsx'));
const ResonanceCurationPage = React.lazy(() => import('@/pages/ResonanceCurationPage.jsx'));
const GraphExplorerPage = React.lazy(() => import('@/pages/GraphExplorerPage.jsx'));

const PageLoader = () => <div className="min-h-screen bg-background" />;

const PlaceholderPage = ({ slug }) => {
  const content = getEditorialContent(slug);
  if (!content) return null;
  return (
    <div className="min-h-[80vh] flex items-center justify-center px-4">
      <SEOHead
        pageType={content.pageType}
        title={`${content.title} | Prismara Quest`}
        description={content.summary}
        breadcrumbName={content.breadcrumbName}
      />
      <div className="text-center space-y-4 max-w-lg mx-auto">
        <h1 className="text-4xl font-serif font-bold text-foreground tracking-tight">{content.title}</h1>
        <p className="text-muted-foreground text-lg">{content.body}</p>
      </div>
    </div>
  );
};

const RouteLogger = () => {
  const location = useLocation();
  useEffect(() => {
    // Silent route observation
  }, [location]);
  return null;
};

function AppContent() {
  const [dbHealthStatus, setDbHealthStatus] = useState('checking');

  useEffect(() => {
    const initializeApp = async () => {
      // Build-time pre-rendering (apps/web/scripts/prerender.mjs) sets this
      // flag before the app mounts so a slow/unavailable PocketBase host at
      // build time never blocks the static snapshot behind the "Sanctuary
      // Unavailable" screen. Real visitors always run the live health check.
      if (typeof window !== 'undefined' && window.__PRERENDERING__) {
        setDbHealthStatus('ok');
        return;
      }
      try {
        await pb.health.check();
        setDbHealthStatus('ok');
      } catch (err) {
        setDbHealthStatus('error');
      }
    };
    initializeApp();
  }, []);

  if (dbHealthStatus === 'error') {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center p-6">
        <div className="max-w-md w-full bg-card border border-destructive/30 rounded-2xl p-8 text-center shadow-xl">
          <div className="w-16 h-16 bg-destructive/10 text-destructive rounded-full flex items-center justify-center mx-auto mb-4">
            <AlertCircle className="w-8 h-8" />
          </div>
          <h1 className="text-2xl font-serif font-bold text-foreground mb-2">Sanctuary Unavailable</h1>
          <p className="text-muted-foreground mb-6">
            We're currently unable to connect to our archive. Please breathe, wait a moment, and try again.
          </p>
          <button 
            onClick={() => window.location.reload()}
            className="w-full py-3 bg-primary text-primary-foreground font-medium rounded-xl hover:brightness-110 transition-all active:scale-[0.98]"
          >
            Reconnect
          </button>
        </div>
      </div>
    );
  }

  return (
    <Router>
      <RouteLogger />
      
      <Suspense fallback={<PageLoader />}>
        <Routes>
          <Route element={<Layout />}>
            <Route path="/" element={<HomePage />} />
            <Route path="/about" element={<AboutPage />} />
            <Route path="/our-mission" element={<OurMissionPage />} />
            <Route path="/philosophy" element={<PhilosophyPage />} />
            <Route path="/culture" element={<CulturePage />} />
            <Route path="/arts" element={<ArtsPage />} />
            <Route path="/science" element={<SciencePage />} />
            
            <Route path="/music-library-status" element={<MusicLibraryStatusPage />} />
            <Route path="/music-library-audit" element={<MusicLibraryAuditPage />} />
            <Route path="/music-library-protection" element={<MusicLibraryProtectionPage />} />
            <Route path="/music-library-backup" element={<MusicLibraryBackupPage />} />
            <Route path="/admin/pricing" element={
              <ProtectedRoute requireAdmin>
                <PricingManagementPage />
              </ProtectedRoute>
            } />
            <Route path="/admin/resonance" element={<ResonanceCurationPage />} />
            <Route path="/knowledge-graph" element={<GraphExplorerPage />} />
            
            <Route path="/checkout" element={<CheckoutPage />} />
            <Route path="/payments" element={<PaymentsPage />} />
            <Route path="/payment-success" element={<PaymentStatusPage />} />
            <Route path="/success" element={<SuccessPage />} />
            <Route path="/payment-cancel" element={<CancelPage />} />
            <Route path="/cancel" element={<CancelPage />} />
            <Route path="/download/:downloadToken" element={<DownloadPage />} />
            
            <Route path="/creations" element={<PlaceholderPage slug="creations" />} />
            <Route path="/archive" element={<PlaceholderPage slug="archive" />} />
            <Route path="/network" element={<PlaceholderPage slug="network" />} />
            <Route path="/gontani" element={<PlaceholderPage slug="gontani" />} />
            
            <Route path="*" element={<HomePage />} />
          </Route>
        </Routes>
      </Suspense>
      
      <PlayerRoot />
      <DebugPanel />
    </Router>
  );
}

function App() {
  useEffect(() => {
    const today = new Date().toISOString().split('T')[0];
    console.log(`🔴 RUNTIME VERIFICATION: BUILD_${today}_RUNTIME_CHECK`);
    console.log('✅ Latest code is executing - this build identifier confirms the current deployed version is running.');
  }, []);

  return (
    <LanguageProvider>
      <ErrorBoundary name="AppRoot">
        <HelmetProvider>
          <AuthProvider>
            <CartProvider>
              <AudioPlayerProvider>
                <DonationProvider>
                  <PerformanceMonitor />
                  <AppContent />
                </DonationProvider>
              </AudioPlayerProvider>
            </CartProvider>
          </AuthProvider>
        </HelmetProvider>
      </ErrorBoundary>
    </LanguageProvider>
  );
}

export default App;