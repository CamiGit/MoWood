import { useInView } from 'react-intersection-observer';
import { contactInfo } from '../data/contact';

// Valida si una URL es apta para embeber en un iframe
const isValidEmbedUrl = (url) => {
  if (!url || typeof url !== 'string') return false;
  try {
    const parsed = new URL(url);
    return parsed.protocol === 'https:' && parsed.hostname.includes('google.com');
  } catch {
    return false;
  }
};

// Íconos SVG inline
const PhoneIcon = () => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    className="w-5 h-5 flex-shrink-0 text-amber-400"
    aria-hidden="true"
  >
    <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07A19.5 19.5 0 0 1 4.69 12a19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 3.6 1.18h3a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L7.91 8.77a16 16 0 0 0 6.29 6.29l.96-.96a2 2 0 0 1 2.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0 1 22 16.92z" />
  </svg>
);

const EmailIcon = () => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    className="w-5 h-5 flex-shrink-0 text-amber-400"
    aria-hidden="true"
  >
    <rect x="2" y="4" width="20" height="16" rx="2" />
    <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
  </svg>
);

const LocationIcon = () => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    className="w-5 h-5 flex-shrink-0 text-amber-400"
    aria-hidden="true"
  >
    <path d="M20 10c0 6-8 12-8 12S4 16 4 10a8 8 0 0 1 16 0z" />
    <circle cx="12" cy="10" r="3" />
  </svg>
);

const ContactSection = () => {
  const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.1 });
  const validMap = isValidEmbedUrl(contactInfo.mapsUrl);

  // Número de teléfono limpio para el href tel:
  const telHref = `tel:${contactInfo.phone.replace(/\s|-/g, '')}`;
  const mailHref = `mailto:${contactInfo.email}`;

  return (
    <section id="contact" className="bg-stone-900 py-20 px-6">
      <div
        ref={ref}
        className="max-w-6xl mx-auto"
        style={{
          opacity: inView ? 1 : 0,
          transform: inView ? 'translateY(0)' : 'translateY(32px)',
          transition: 'opacity 0.7s ease, transform 0.7s ease',
        }}
      >
        {/* Título */}
        <h2 className="font-serif text-4xl md:text-5xl font-bold text-stone-100 text-center mb-16">
          Contacto
        </h2>

        {/* Layout: dos columnas en desktop, una en móvil */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
          {/* Columna izquierda: datos de contacto */}
          <div className="flex flex-col gap-8">
            <p className="font-sans text-stone-400 text-lg leading-relaxed">
              Estamos disponibles para consultas, presupuestos y proyectos a medida. No dudes en
              comunicarte con nosotros.
            </p>

            <ul className="flex flex-col gap-6" aria-label="Información de contacto">
              {/* Teléfono */}
              {contactInfo.phone && (
                <li className="flex items-center gap-4">
                  <PhoneIcon />
                  <a
                    href={telHref}
                    className="font-sans text-stone-100 text-lg hover:text-amber-400 transition-colors duration-200"
                    aria-label={`Llamar al ${contactInfo.phone}`}
                  >
                    {contactInfo.phone}
                  </a>
                </li>
              )}

              {/* Email */}
              {contactInfo.email && (
                <li className="flex items-center gap-4">
                  <EmailIcon />
                  <a
                    href={mailHref}
                    className="font-sans text-stone-100 text-lg hover:text-amber-400 transition-colors duration-200"
                    aria-label={`Enviar email a ${contactInfo.email}`}
                  >
                    {contactInfo.email}
                  </a>
                </li>
              )}

              {/* Dirección */}
              {contactInfo.address && (
                <li className="flex items-start gap-4">
                  <LocationIcon />
                  <span className="font-sans text-stone-100 text-lg leading-snug">
                    {contactInfo.address}
                  </span>
                </li>
              )}
            </ul>
          </div>

          {/* Columna derecha: mapa */}
          <div className="rounded-xl overflow-hidden h-64 lg:h-72 bg-stone-800">
            {validMap ? (
              <iframe
                src={contactInfo.mapsUrl}
                title="Ubicación de Mowood en Google Maps"
                width="100%"
                height="100%"
                style={{ border: 0 }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            ) : (
              <div className="w-full h-full flex items-center justify-center">
                <a
                  href="https://maps.google.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-sans text-amber-400 text-lg underline hover:text-amber-300 transition-colors duration-200"
                >
                  Ver en Google Maps
                </a>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};

export default ContactSection;
