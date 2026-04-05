import { useState } from 'react';

export default function GalleryCard({ project }) {
  const { src, alt, title } = project;
  const [hasError, setHasError] = useState(false);

  return (
    <div className="group relative overflow-hidden rounded-lg aspect-square">
      {hasError ? (
        <div className="w-full h-full bg-stone-200 flex items-center justify-center">
          <span className="text-stone-500 text-sm text-center px-4">Imagen no disponible</span>
        </div>
      ) : (
        <img
          src={src}
          alt={alt}
          loading="lazy"
          onError={() => setHasError(true)}
          className="object-cover w-full h-full"
        />
      )}

      {/* Overlay con título visible en hover */}
      <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end p-4">
        <p className="text-white font-serif text-lg">{title}</p>
      </div>
    </div>
  );
}
