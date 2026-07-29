import { useState, useEffect } from 'react';
import { X, ChevronLeft, ChevronRight, Download } from 'lucide-react';

interface Props {
  images: { src: string; title: string }[];
  currentIndex: number;
  onClose: () => void;
  onPrev: () => void;
  onNext: () => void;
}

export default function ImageLightbox({ images, currentIndex, onClose, onPrev, onNext }: Props) {
  const current = images[currentIndex];

  useEffect(() => {
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowLeft') onPrev();
      if (e.key === 'ArrowRight') onNext();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [onClose, onPrev, onNext]);

  if (!current) return null;

  return (
    <div
      className="lightbox-overlay fixed inset-0 z-[100] bg-[#0d1117]/95 flex items-center justify-center"
      onClick={onClose}
    >
      {/* 关闭按钮 */}
      <button
        className="absolute top-4 right-4 p-2 text-white/70 hover:text-white rounded-full bg-[#161b22]/80 border border-[#30363d]"
        onClick={onClose}
      >
        <X size={20} />
      </button>

      {/* 图片计数 */}
      <div className="absolute top-4 left-4 px-3 py-1.5 rounded-md bg-[#161b22]/80 border border-[#30363d] text-sm text-white">
        {currentIndex + 1} / {images.length}
      </div>

      {/* 下载按钮 */}
      <a
        href={current.src}
        download={current.title}
        className="absolute top-4 right-16 p-2 text-white/70 hover:text-white rounded-full bg-[#161b22]/80 border border-[#30363d]"
      >
        <Download size={20} />
      </a>

      {/* 上一个 */}
      <button
        className="absolute left-4 p-3 text-white/70 hover:text-white rounded-full bg-[#161b22]/80 border border-[#30363d]"
        onClick={(e) => { e.stopPropagation(); onPrev(); }}
      >
        <ChevronLeft size={24} />
      </button>

      {/* 图片 */}
      <img
        src={current.src}
        alt={current.title}
        className="max-w-[90vw] max-h-[85vh] object-contain rounded-lg"
        onClick={(e) => e.stopPropagation()}
      />

      {/* 下一个 */}
      <button
        className="absolute right-4 p-3 text-white/70 hover:text-white rounded-full bg-[#161b22]/80 border border-[#30363d]"
        onClick={(e) => { e.stopPropagation(); onNext(); }}
      >
        <ChevronRight size={24} />
      </button>
    </div>
  );
}
