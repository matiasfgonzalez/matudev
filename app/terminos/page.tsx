import type { Metadata } from 'next';
import Link from 'next/link';
import { LegalPage } from '../components/legal-page';
import { site } from '../lib/site';

export const metadata: Metadata = {
  title: 'Términos y condiciones',
  description: `Condiciones de uso de ${site.brand} y de la herramienta Matutech Uploader.`,
  alternates: { canonical: '/terminos' },
};

export default function TerminosPage() {
  return (
    <LegalPage eyebrow="Legal" title="Términos y condiciones" updated="18 de diciembre de 2026">
      <p>
        Estos términos aplican a este sitio web y a <strong>Matutech Uploader</strong>, la
        herramienta de uso personal con la que {site.legalName} publica videos en su propio canal de
        YouTube.
      </p>

      <h2>Este sitio web</h2>
      <p>
        El contenido del sitio describe productos y servicios de desarrollo de software de{' '}
        {site.brand}. Es informativo: las condiciones de cada trabajo se acuerdan por escrito con
        cada cliente antes de empezar. Las marcas y capturas de cada producto pertenecen a sus
        respectivos dueños.
      </p>

      <h2>Matutech Uploader</h2>
      <ul>
        <li>
          Es una herramienta personal: sólo la usa el dueño del canal para publicar su propio
          contenido. No se ofrece al público ni a terceros.
        </li>
        <li>
          Usa los Servicios de API de YouTube. Quien la usa acepta las{' '}
          <a href="https://www.youtube.com/t/terms">Condiciones del Servicio de YouTube</a> y la{' '}
          <a href="https://policies.google.com/privacy">Política de Privacidad de Google</a>.
        </li>
        <li>
          Los datos que maneja y cómo se borran están explicados en la{' '}
          <Link href="/privacidad">política de privacidad</Link>.
        </li>
        <li>
          Se ofrece tal cual, sin garantías: si YouTube cambia su API, la herramienta puede dejar de
          funcionar hasta que se actualice.
        </li>
      </ul>

      <h2>Contacto</h2>
      <p>
        Por cualquier consulta sobre estos términos, escribí a{' '}
        <a href={`mailto:${site.email}`}>{site.email}</a>.
      </p>
    </LegalPage>
  );
}
