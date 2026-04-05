import { useInView } from 'react-intersection-observer';

const WORKSHOP_IMAGE_URL =
  'https://images.unsplash.com/photo-1504148455328-c376907d081c?w=900&q=80';

const values = [
  {
    icon: '🪵',
    title: 'Artesanía',
    description: 'Cada pieza es trabajada a mano con técnicas tradicionales transmitidas de generación en generación.',
  },
  {
    icon: '🌿',
    title: 'Sostenibilidad',
    description: 'Utilizamos maderas de origen responsable y procesos que minimizan el impacto ambiental.',
  },
  {
    icon: '✦',
    title: 'Diseño Atemporal',
    description: 'Creamos muebles que trascienden las tendencias, pensados para durar décadas con elegancia.',
  },
];

const AboutSection = () => {
  const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.15 });

  return (
    <section id="about" className="bg-stone-50 py-20 px-6">
      <div
        ref={ref}
        className="max-w-6xl mx-auto"
        style={{
          opacity: inView ? 1 : 0,
          transform: inView ? 'translateY(0)' : 'translateY(32px)',
          transition: 'opacity 0.7s ease, transform 0.7s ease',
        }}
      >
        {/* Section heading */}
        <h2 className="font-serif text-4xl md:text-5xl font-bold text-stone-800 text-center mb-16">
          Sobre Mowood
        </h2>

        {/* Two-column layout: image left on mobile stacks, text right */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Image */}
          <div className="order-1 lg:order-1">
            <img
              src={WORKSHOP_IMAGE_URL}
              alt="Taller de carpintería Mowood — artesanos trabajando la madera"
              className="w-full h-72 lg:h-96 object-cover rounded-2xl shadow-lg"
            />
          </div>

          {/* Text + values */}
          <div className="order-2 lg:order-2 flex flex-col gap-8">
            <p className="font-sans text-stone-600 text-lg leading-relaxed">
              Mowood nació de la pasión por la madera y el oficio artesanal. Somos un taller
              familiar dedicado a crear muebles únicos que combinan la calidez de los materiales
              naturales con un diseño contemporáneo. Cada proyecto es una colaboración con el
              cliente, desde el boceto inicial hasta la pieza terminada.
            </p>

            {/* Values */}
            <ul className="flex flex-col gap-6" aria-label="Valores de Mowood">
              {values.map(({ icon, title, description }) => (
                <li key={title} className="flex items-start gap-4">
                  <span
                    className="text-3xl leading-none mt-0.5 flex-shrink-0"
                    aria-hidden="true"
                  >
                    {icon}
                  </span>
                  <div>
                    <h3 className="font-serif text-xl font-semibold text-stone-800 mb-1">
                      {title}
                    </h3>
                    <p className="font-sans text-stone-500 text-base leading-relaxed">
                      {description}
                    </p>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;
