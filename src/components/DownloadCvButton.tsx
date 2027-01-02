import { useEffect, useRef, useState } from 'react';
import { Check, FileDown, Loader2 } from 'lucide-react';
import type { Lang, PortfolioData } from '../types/portfolio';
import { useLanguage } from '../context/LanguageContext';
import { uiCopy } from '../utils/i18n';

interface DownloadCvButtonProps {
  data: PortfolioData;
  variant?: 'primary' | 'secondary';
}

export function DownloadCvButton({ data, variant = 'secondary' }: DownloadCvButtonProps) {
  const { lang } = useLanguage();
  const copy = uiCopy[lang];
  const [status, setStatus] = useState<'idle' | 'generating' | 'done' | 'error'>('idle');
  const [generatingLang, setGeneratingLang] = useState<Lang>(lang);
  const [errorKey, setErrorKey] = useState<'cvError' | 'cvOfflineError'>('cvError');
  const timerRef = useRef<number | null>(null);
  const isMountedRef = useRef(true);

  useEffect(() => {
    isMountedRef.current = true;
    return () => {
      isMountedRef.current = false;
      if (timerRef.current !== null) {
        window.clearTimeout(timerRef.current);
      }
    };
  }, []);

  const handleDownload = async () => {
    if (status === 'generating') return;
    if (timerRef.current !== null) {
      window.clearTimeout(timerRef.current);
      timerRef.current = null;
    }
    const targetLang = lang;
    setGeneratingLang(targetLang);
    setStatus('generating');
    try {
      const [{ pdf }, { HarvardCvDocument }] = await Promise.all([
        import('@react-pdf/renderer'),
        import('../pdf/HarvardCvDocument'),
      ]);
      const blob = await pdf(<HarvardCvDocument data={data} lang={targetLang} />).toBlob();
      if (!isMountedRef.current) return;
      const url = URL.createObjectURL(blob);
      const anchor = document.createElement('a');
      anchor.href = url;
      anchor.download = `Muhamad_Ramadhan_Kamal_CV_${targetLang.toUpperCase()}.pdf`;
      document.body.appendChild(anchor);
      anchor.click();
      anchor.remove();
      window.setTimeout(() => URL.revokeObjectURL(url), 10000);
      setStatus('done');
      timerRef.current = window.setTimeout(() => {
        if (!isMountedRef.current) return;
        setStatus('idle');
        timerRef.current = null;
      }, 2200);
    } catch {
      if (!isMountedRef.current) return;
      const offline = typeof navigator !== 'undefined' && navigator.onLine === false;
      setErrorKey(offline ? 'cvOfflineError' : 'cvError');
      setStatus('error');
    }
  };

  const cls = [
    'btn',
    variant === 'primary' ? 'btn-primary' : 'btn-secondary',
    status === 'done' ? 'btn-confirmed' : '',
  ]
    .filter(Boolean)
    .join(' ');

  return (
    <span className="cv-btn-wrap">
      <button
        type="button"
        className={cls}
        onClick={handleDownload}
        disabled={status === 'generating'}
        aria-busy={status === 'generating'}
      >
        {status === 'generating' ? (
          <Loader2 size={16} strokeWidth={2} className="spin" aria-hidden="true" />
        ) : status === 'done' ? (
          <Check size={16} strokeWidth={2} className="icon-pop" aria-hidden="true" />
        ) : (
          <FileDown size={16} strokeWidth={2} aria-hidden="true" />
        )}
        {status === 'generating'
          ? copy.generatingCvFor.replace('{lang}', generatingLang.toUpperCase())
          : status === 'done'
            ? copy.cvDownloaded
            : status === 'error'
              ? copy.retryCv
              : copy.downloadCv}
      </button>
      <span className="sr-only" role="status" aria-live="polite">
        {status === 'done' ? copy.cvDownloadedAnnounce : ''}
      </span>
      {status === 'error' ? (
        <span className="cv-error" role="alert">
          {copy[errorKey]}
        </span>
      ) : null}
    </span>
  );
}
