import { Link } from 'react-router-dom';
import { PageHeader } from '@/shared/components/PageHeader';
import { Card } from '@/shared/components/Card';

/** Account settings entry point for legal documents and consent information. */
export function SettingsPage() {
  return <main className="mx-auto max-w-3xl px-4 py-8 sm:px-6"><PageHeader title="Settings" description="Manage your account information." /><Card className="mt-6 p-5"><h2 className="font-semibold text-slate-900">Terms and Conditions</h2><p className="mt-1 text-sm text-slate-600">Read the current rules for using Owambe Market.</p><Link to="/terms" className="mt-3 inline-block font-semibold text-emerald-800 underline">Read Terms and Conditions</Link></Card></main>;
}
