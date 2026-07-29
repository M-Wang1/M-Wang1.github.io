import { useEffect, useState } from 'react';
import { fetchResources, getFileUrl, type Resource } from '@/utils/api';
import ImageLightbox from '@/components/ImageLightbox';

export default function Images() {
  const [images, setImages] = useState<Resource[]>([]);
  const [loading, setLoading] = useState(true);
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  useEffect(() => {
    fetchResources('image')
      .then(setImages)
      .finally(() => setLoading(false));
  }, []);

  const openLightbox = (index: number) => setLightboxIndex(index);
  const closeLightbox = () => setLightboxIndex(null);
  const goPrev = () => setLightboxIndex((prev) => (prev === null || prev <= 0 ? (images.length - 1) : prev - 1));
  const goNext = () => setLightboxIndex((prev) => (prev === null || prev >= images.length - 1 ? 0 : prev + 1));

  return (
    <div className="min-h-screen pt-20 pb-12 px-4 bg-[#0d1117]">
      <div className="container mx-auto">
        <h1 className="font-mono text-2xl text-[#c9d1d9] mb-2">
          <span className="text-[#2ea44f]">&gt;</span> ./图片集锦
        </h1>
        <p className="text-sm text-[#8b949e] mb-8 font-mono">
          {images.length} images found
        </p>

        {loading ? (
          <div className="columns-1 sm:columns-2 lg:columns-3 xl:columns-4 gap-4 space-y-4">
            {[1, 2, 3, 4, 5, 6].map((i) => (
              <div key={i} className="rounded-lg border border-[#30363d] bg-[#161b22] h-48 animate-pulse break-inside-avoid" />
            ))}
          </div>
        ) : images.length === 0 ? (
          <p className="text-center text-[#8b949e] py-20 font-mono">
            <span className="text-[#f85149]">404</span>: 暂无图片资源
          </p>
        ) : (
          <div className="columns-1 sm:columns-2 lg:columns-3 xl:columns-4 gap-4 space-y-4">
            {images.map((img, i) => (
              <div
                key={img.id}
                className="card-glow rounded-lg border border-[#30363d] bg-[#161b22] overflow-hidden cursor-pointer break-inside-avoid group"
                onClick={() => openLightbox(i)}
              >
                <img
                  src={getFileUrl(img.filename)}
                  alt={img.title}
                  className="w-full object-cover group-hover:scale-105 transition-transform duration-500"
                  loading="lazy"
                />
                <div className="p-2">
                  <p className="text-xs text-[#8b949e] truncate">{img.title}</p>
                </div>
              </div>
            ))}
          </div>
        )}

        {lightboxIndex !== null && (
          <ImageLightbox
            images={images.map((img) => ({ src: getFileUrl(img.filename), title: img.title }))}
            currentIndex={lightboxIndex}
            onClose={closeLightbox}
            onPrev={goPrev}
            onNext={goNext}
          />
        )}
      </div>
    </div>
  );
}
