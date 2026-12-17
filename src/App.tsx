import React from 'react';
import { AppProvider, useApp } from './context/AppContext';
import { FloatingChrome } from './components/AppShell';
import { GlobalModals } from './components/GlobalModals';
import { HomePage } from './pages/HomePage';
import { DiscoverPage } from './pages/DiscoverPage';
import { InfluencerProfilePage } from './pages/InfluencerProfilePage';
import {
  ComparePage,
  LocalizePage,
  ShortlistPage,
  SimilarPage,
} from './pages/DiscoveryToolsPages';
import { CampaignDetailPage, CampaignsPage } from './pages/CampaignsPage';
import { CreateCampaignPage, SubmittedPage } from './pages/CreateCampaignPage';
import { CampaignReportPage, ReportsHubPage } from './pages/ReportsPage';
import { ForgotPage, LoginPage, SignupPage } from './pages/AuthPages';
import { OnboardingPage } from './pages/OnboardingPage';
import {
  BranchesPage,
  HelpPage,
  NotificationsPage,
  PackagePage,
  ScannerPage,
  SettingsPage,
} from './pages/WorkspacePages';

const RouteView: React.FC = () => {
  const { routeKey, parts } = useApp();

  switch (routeKey) {
    case 'login':
      return <LoginPage />;
    case 'forgot':
      return <ForgotPage />;
    case 'signup':
      return <SignupPage />;
    case 'onboarding':
      return <OnboardingPage />;
    case 'account':
      return <HomePage />;
    case 'influencers':
      return <DiscoverPage />;
    case 'influencer':
      return <InfluencerProfilePage idParam={parts[1]} tabParam={parts[2]} />;
    case 'similar':
      return <SimilarPage idParam={parts[1]} />;
    case 'compare':
      return <ComparePage />;
    case 'localize':
      return <LocalizePage branchId={parts[1]} />;
    case 'shortlist':
      return <ShortlistPage listId={parts[1]} />;
    case 'campaigns':
      return <CampaignsPage />;
    case 'campaign':
      return <CampaignDetailPage idParam={parts[1]} tabParam={parts[2]} />;
    case 'create':
      return <CreateCampaignPage stepParam={parts[1]} />;
    case 'submitted':
      return <SubmittedPage />;
    case 'reports':
      return <ReportsHubPage />;
    case 'report':
      return <CampaignReportPage campId={parts[1]} />;
    case 'share':
      return <CampaignReportPage campId={parts[1]} publicMode />;
    case 'branches':
      return <BranchesPage />;
    case 'scanner':
      return <ScannerPage />;
    case 'billing':
      return <PackagePage />;
    case 'settings':
      return <SettingsPage tabParam={parts[1]} />;
    case 'notifications':
      return <NotificationsPage />;
    case 'help':
      return <HelpPage />;
    default:
      return <HomePage />;
  }
};

export default function App() {
  return (
    <AppProvider>
      <RouteView />
      <GlobalModals />
      <FloatingChrome />
    </AppProvider>
  );
}
