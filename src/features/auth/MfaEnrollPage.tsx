import { useState, type FormEvent } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { ShieldCheckIcon } from '@heroicons/react/24/outline';
import { QRCodeSVG } from 'qrcode.react';
import { PageHeader } from '@/shared/components/PageHeader';
import { Card } from '@/shared/components/Card';
import { Button } from '@/shared/components/Button';
import { Input } from '@/shared/components/Input';
import { useApi, useMutation } from '@/shared/hooks/useApi';
import { LoadingState, ErrorState } from '@/shared/components/StateViews';
import { AuthService } from '@/features/auth/AuthService';

/**
 * TOTP enrollment. The authenticator URI is rendered locally so the seed never leaves the device.
 * After activation the admin signs in again so their token carries the `amr=mfa` claim.
 */
export function MfaEnrollPage() {
  const navigate = useNavigate();
  const location = useLocation();
  const setupToken = (location.state as { setupToken?: string } | null)?.setupToken;
  const email = (location.state as { email?: string } | null)?.email;
  const [code, setCode] = useState('');
  const [done, setDone] = useState(false);

  const { data, error, isLoading, reload } = useApi(
    () => setupToken ? AuthService.enrollMfa(setupToken) : Promise.reject(new Error('Missing setup token')),
    [setupToken],
  );
  const verify = useMutation(AuthService.verifyMfa);

  const secret = data ? new URL(data.otpAuthUri).searchParams.get('secret') : null;

  async function handleVerify(event: FormEvent) {
    event.preventDefault();
    if (!/^\d{6}$/.test(code.trim())) return;
    try {
      await verify.run(code.trim(), setupToken);
      setDone(true);
    } catch {
      // The mutation exposes the normalized error in the form.
    }
  }

  return (
    <div className="mx-auto max-w-lg px-4 py-8 sm:px-6 lg:px-8">
      <PageHeader title="Set up two-factor authentication" description="Add Verification to your authenticator app." />

      {!setupToken ? (
        <Card className="mt-6 p-6 text-sm text-slate-700" role="alert">
          Enrollment session is missing or expired. Sign in again to request a new setup token.
          <Button className="mt-4" onClick={() => navigate('/login')}>Return to sign in</Button>
        </Card>
      ) : isLoading ? (
        <LoadingState />
      ) : error ? (
        <ErrorState error={error} onRetry={reload} />
      ) : done ? (
        <Card className="flex flex-col items-center gap-4 p-8 text-center">
          <ShieldCheckIcon className="h-10 w-10 text-accent-600" />
          <div>
            <h2 className="text-lg font-semibold text-slate-900">Two-factor authentication is on</h2>
            <p className="mt-1 text-sm text-slate-600">
              Your authenticator is ready. Sign in again to complete admin access.
            </p>
          </div>
          <Button onClick={() => navigate('/login', { state: { email } })}>Sign in again</Button>
        </Card>
      ) : (
        <Card className="space-y-5 p-6">
          <ol className="list-decimal space-y-2 pl-5 text-sm text-slate-600">
            <li>Open your authenticator app (Google Authenticator, Authy, 1Password…).</li>
            <li>Add a new account and enter the setup key below.</li>
            <li>Enter the 6-digit code it generates to confirm.</li>
          </ol>

          {data?.otpAuthUri && (
            <div className="flex flex-col items-center gap-3 rounded-xl bg-slate-50 p-4 text-center">
              <p className="text-sm font-medium text-slate-700">Scan this QR code with your authenticator</p>
              <div className="rounded-lg bg-white p-3" aria-label="Authenticator setup QR code">
                <QRCodeSVG value={data.otpAuthUri} size={208} level="M" includeMargin />
              </div>
              {secret && <>
              <p className="text-xs uppercase tracking-wide text-slate-500">Setup key</p>
              <p className="mt-1 break-all font-mono text-sm font-medium text-slate-900">{secret}</p>
              </>}
            </div>
          )}

          <form onSubmit={handleVerify} className="space-y-4">
            <Input
              label="Authenticator code"
              inputMode="numeric"
              autoComplete="one-time-code"
              maxLength={6}
              placeholder="123456"
              value={code}
              onChange={(e) => setCode(e.target.value.replace(/\D/g, ''))}
              error={verify.error?.detail}
            />
            {verify.error && !verify.error.fieldError('code') && (
              <p role="alert" className="text-sm text-red-600">{verify.error.detail}</p>
            )}
            <Button type="submit" fullWidth isLoading={verify.isLoading}>
              Activate
            </Button>
          </form>
        </Card>
      )}
    </div>
  );
}
