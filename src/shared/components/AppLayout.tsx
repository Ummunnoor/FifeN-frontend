import { Outlet } from 'react-router-dom';
import { AppHeader } from '@/shared/components/AppHeader';
import { AppFooter } from '@/shared/components/AppFooter';
import { TermsAcceptanceGate } from '@/features/auth/TermsAcceptanceGate';

/** Shell for all public/authenticated pages: sticky header + routed content. */
export function AppLayout() {
  return (
    <div className="flex min-h-screen flex-col bg-slate-50">
      <AppHeader />
      <div className="flex-1">
        <Outlet />
      </div>
      <AppFooter />
      <TermsAcceptanceGate />
    </div>
  );
}
