import type { Metadata } from 'next';
import { LegalPage } from '../components/legal-page';
import { links, site } from '../lib/site';

export const metadata: Metadata = {
  title: 'Política de privacidad',
  description: `Qué datos usan ${site.brand} y la herramienta Matutech Uploader, para qué y cómo se borran.`,
  alternates: { canonical: '/privacidad' },
};

export default function PrivacidadPage() {
  return (
    <LegalPage eyebrow="Legal" title="Política de privacidad" updated="18 de diciembre de 2026">
      <p>
        Esta política cubre dos cosas: este sitio web y <strong>Matutech Uploader</strong>, la
        herramienta con la que {site.legalName} publica videos en su propio canal de YouTube (
        <a href={links.youtube}>@Matutech-yt</a>). Responsable: {site.legalName}, {site.location}.
        Contacto: <a href={`mailto:${site.email}`}>{site.email}</a>.
      </p>

      <h2>Este sitio web</h2>
      <p>
        El sitio no usa cookies, no tiene analíticas ni publicidad y no guarda datos de quien lo
        visita. Lo único que se guarda es la preferencia de tema claro u oscuro, en el propio
        navegador (<code>localStorage</code>), y no se envía a ningún lado. Si nos escribís por
        WhatsApp o por correo, usamos esos datos sólo para responderte.
      </p>

      <h2>Matutech Uploader</h2>
      <p>
        Matutech Uploader es una herramienta de uso personal: no es una app pública ni se ofrece a
        terceros. Usa los Servicios de API de YouTube para que el dueño del canal suba sus propios
        videos y los ordene en listas de reproducción.
      </p>
      <h3>Qué datos usa</h3>
      <ul>
        <li>
          Los permisos que da el dueño del canal al autorizarla con su Cuenta de Google: subir
          videos y administrar el canal de YouTube (título, descripción, etiquetas, privacidad,
          miniaturas y listas de reproducción).
        </li>
        <li>
          Datos básicos del canal autorizado (nombre, identificador y cantidad de videos), sólo para
          confirmar que se publica en el canal correcto.
        </li>
      </ul>
      <h3>Dónde se guardan y con quién se comparten</h3>
      <p>
        El token de acceso se guarda únicamente en la computadora del dueño del canal. No se envía a
        servidores propios ni de terceros, no se vende ni se comparte, y no se usa para publicidad.
        Los datos viajan sólo entre esa computadora y Google.
      </p>
      <h3>Cómo revocar el acceso y borrar los datos</h3>
      <p>
        El acceso se puede revocar en cualquier momento desde la{' '}
        <a href="https://myaccount.google.com/permissions">
          configuración de seguridad de tu Cuenta de Google
        </a>
        . Al revocarlo, el token deja de funcionar y se borra de la computadora donde estaba
        guardado. También podés pedir el borrado escribiendo a{' '}
        <a href={`mailto:${site.email}`}>{site.email}</a>.
      </p>
      <h3>Servicios de Google</h3>
      <p>
        Matutech Uploader usa los Servicios de API de YouTube. Al usarla también aplican las{' '}
        <a href="https://www.youtube.com/t/terms">Condiciones del Servicio de YouTube</a> y la{' '}
        <a href="https://policies.google.com/privacy">Política de Privacidad de Google</a>. El uso
        de los datos recibidos de las APIs de Google cumple con la{' '}
        <a href="https://developers.google.com/terms/api-services-user-data-policy">
          Política de Datos del Usuario de los Servicios de las APIs de Google
        </a>
        , incluidos los requisitos de uso limitado.
      </p>

      <h2>Cambios</h2>
      <p>
        Si esta política cambia, se actualiza en esta página con la fecha de arriba.
      </p>
    </LegalPage>
  );
}
