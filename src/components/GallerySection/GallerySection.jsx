import { projects } from '../../data/projects';
import GalleryCard from './GalleryCard';

// Excluir proyectos placeholder (sin src válido)
const validProjects = projects.filter((p) => p.src !== '');

export default function GallerySection() {
  return (
    <section id="projects" className="bg-stone-50 py-20 px-6">
      <div className="max-w-6xl mx-auto">
        <h2 className="font-serif text-4xl md:text-5xl text-center text-stone-800 mb-4">
          Proyectos Realizados
        </h2>
        <p className="text-center text-stone-500 text-lg mb-12 max-w-xl mx-auto">
          Cada pieza cuenta una historia. Explorá algunos de los espacios que transformamos con madera y diseño.
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {validProjects.map((project, index) => (
            <GalleryCard key={index} project={project} />
          ))}
        </div>
      </div>
    </section>
  );
}
