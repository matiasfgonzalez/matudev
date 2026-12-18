import Link from 'next/link';
import { Logomark, Wordmark } from './brand';
import { site } from '../lib/site';

/**
 * Marco de las páginas legales (privacidad y términos): texto largo, una
 * columna angosta para leer cómodo y un camino de vuelta al inicio.
 */
export function LegalPage({
  eyebrow,
  title,
  updated,
  children,
}: Readonly<{
  eyebrow: string;
  title: string;
  updated: string;
  children: React.ReactNode;
}>) {
  return (
    <main className="relative" style={{ zIndex: 1 }}>
      <div className="shell" style={{ paddingBlock: '2rem 5rem', maxWidth: '46rem' }}>
        <div>
          <Link href="/" className="inline-flex items-center gap-2.5" aria-label={`Volver a ${site.brand}`}>
            <Logomark size={30} />
            <Wordmark />
          </Link>
        </div>

        <div style={{ marginTop: '3rem' }}>
          <p className="eyebrow">{eyebrow}</p>
        </div>
        <h1 className="title-lg" style={{ marginTop: '0.75rem' }}>
          {title}
        </h1>
        <p className="mono" style={{ marginTop: '0.75rem', fontSize: '0.8125rem', color: 'var(--fg-dim)' }}>
          Última actualización: {updated}
        </p>

        <div className="legal-body" style={{ marginTop: '2.5rem' }}>
          {children}
        </div>

        <p style={{ marginTop: '3.5rem' }}>
          <Link href="/" className="btn btn--ghost btn--sm">
            Volver al inicio
          </Link>
        </p>
      </div>
    </main>
  );
}
