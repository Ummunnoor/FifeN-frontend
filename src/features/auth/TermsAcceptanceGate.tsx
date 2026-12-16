import { useState, type FormEvent } from 'react';
import { api } from '@/shared/lib/api';
import { useAuthStore } from '@/shared/stores/authStore';
import { Button } from '@/shared/components/Button';

/** Blocks app access until the authenticated account has accepted the active terms version. */
export function TermsAcceptanceGate() {
  const required = useAuthStore((s) => s.termsAcceptanceRequired);
  const accepted = useAuthStore((s) => s.setTermsAccepted);
  const [checked, setChecked] = useState(false);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState('');

  if (!required) return null;

  async function submit(event: FormEvent) {
    event.preventDefault();
    if (!checked || busy) return;
    setBusy(true);
    setError('');
    try {
      await api.post('/terms/accept', { accepted: true });
      accepted();
    } catch {
      setError('We could not save your agreement. Please try again.');
    } finally {
      setBusy(false);
    }
  }

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center overflow-y-auto bg-slate-950/70 p-4" role="dialog" aria-modal="true" aria-labelledby="terms-heading">
      <form onSubmit={submit} className="my-auto w-full max-w-lg rounded-2xl bg-white p-6 shadow-xl sm:p-8">
        <h1 id="terms-heading" className="text-2xl font-bold text-slate-900">Please read and accept our Terms</h1>
        <p className="mt-3 text-sm leading-6 text-slate-600">You need to agree before you can use Owambe Market.</p>
        <a className="mt-4 inline-block font-semibold text-accent-700 underline" href="/terms" target="_blank" rel="noreferrer">Read the full Terms and Conditions</a>
        <label className="mt-6 flex cursor-pointer items-start gap-3 rounded-xl border border-slate-200 p-4 text-sm leading-6 text-slate-800">
          <input className="mt-1 h-5 w-5 shrink-0 accent-emerald-700" type="checkbox" checked={checked} onChange={(e) => setChecked(e.target.checked)} />
          <span>I have read and agree to the Owambe Market Terms and Conditions</span>
        </label>
        {error && <p role="alert" className="mt-3 text-sm text-red-700">{error}</p>}
        <Button type="submit" fullWidth size="lg" isLoading={busy} disabled={!checked || busy} className="mt-5">Agree and continue</Button>
      </form>
    </div>
  );
}
