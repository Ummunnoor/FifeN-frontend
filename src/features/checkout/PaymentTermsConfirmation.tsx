import { useState } from 'react';
import { api } from '@/shared/lib/api';
import { Button } from '@/shared/components/Button';

/** Buyer consent gate that records acceptance before requesting payment instructions. */
export function PaymentTermsConfirmation({ interactionId, onConfirmed }: { interactionId: string; onConfirmed: () => void | Promise<void> }) {
  const [open, setOpen] = useState(false);
  const [checked, setChecked] = useState(false);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState('');

  async function confirm() {
    if (!checked || busy) return;
    setBusy(true);
    setError('');
    try {
      await api.post('/terms/payment-acceptance', { interactionId, accepted: true });
      await onConfirmed();
      setOpen(false);
      setChecked(false);
    } catch {
      setError('We could not save your agreement or load payment instructions. Please try again.');
    } finally {
      setBusy(false);
    }
  }

  return <>
    <Button type="button" variant="secondary" size="sm" onClick={() => setOpen(true)}>Proceed to pay</Button>
    {open && <div className="fixed inset-0 z-[100] flex items-center justify-center overflow-y-auto bg-slate-950/70 p-4" role="dialog" aria-modal="true" aria-labelledby="payment-terms-heading">
      <div className="my-auto w-full max-w-lg rounded-2xl bg-white p-6 shadow-xl sm:p-8">
        <h2 id="payment-terms-heading" className="text-xl font-bold">Before you pay</h2>
        <p className="mt-3 text-sm leading-6 text-slate-700">Owambe Market receives your payment and holds the Seller’s proceeds until delivery is confirmed and the return window closes. We then disburse the proceeds under the Terms and Conditions. By proceeding you confirm that:</p>
        <ul className="mt-3 list-disc space-y-2 pl-5 text-sm text-slate-700"><li>You will pay only into the official Owambe Market Designated Account.</li><li>You will not pay the Seller, rider, or anyone else directly.</li><li>You accept the Returns and Refunds policy.</li></ul>
        <label className="mt-5 flex cursor-pointer items-start gap-3 rounded-xl border p-4 text-sm leading-6"><input className="mt-1 h-5 w-5 shrink-0 accent-emerald-700" type="checkbox" checked={checked} onChange={(event) => setChecked(event.target.checked)} /><span>I agree to the <a className="font-semibold text-emerald-800 underline" href="/terms" target="_blank" rel="noreferrer">Terms and Conditions</a> and understand that payment must be made only to the official account.</span></label>
        {error && <p role="alert" className="mt-3 text-sm text-red-700">{error}</p>}
        <div className="mt-5 flex flex-col-reverse gap-3 sm:flex-row sm:justify-end"><Button type="button" variant="secondary" onClick={() => setOpen(false)}>Cancel</Button><Button type="button" disabled={!checked || busy} isLoading={busy} onClick={confirm}>Continue to payment</Button></div>
      </div>
    </div>}
  </>;
}
