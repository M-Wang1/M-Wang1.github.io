import { useEffect, useState } from 'react';
import { Play, X } from 'lucide-react';
import { fetchResources, getFileUrl, type Resource } from '@/utils/api';

export default function Videos() {
  const [videos, setVideos] = useState<Resource[]>([]);
  const [loading, setLoading] = useState(true);
  const [playing, setPlaying] = useState<Resource | null>(null);

  useEffect(() => {
    fetchResources('video')
      .then(setVideos)
      .finally(() => setLoading(false));
  }, []);

  return (
    <div className="min-h-screen pt-20 pb-12 px-4 bg-[#0d1117]">
      <div className="container mx-auto">
        {/* 标题 */}
        <h1 className="font-mono text-2xl text-[#c9d1d9] mb-2">
          <span className="text-[#2ea44f]">&gt;</span> ./教学视频
        </h1>
        <p className="text-sm text-[#8b949e] mb-8 font-mono">
          {videos.length} videos found
        </p>

        {loading ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {[1, 2, 3].map((i) => (
              <div key={i} className="rounded-lg border border-[#30363d] bg-[#161b22] h-56 animate-pulse" />
            ))}
          </div>
        ) : videos.length === 0 ? (
          <p className="text-center text-[#8b949e] py-20 font-mono">
            <span className="text-[#f85149]">404</span>: 暂无视频资源
          </p>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {videos.map((v) => (
              <div
                key={v.id}
                className="card-glow rounded-lg border border-[#30363d] bg-[#161b22] overflow-hidden cursor-pointer"
                onClick={() => setPlaying(v)}
              >
                <div className="relative h-44 bg-[#0d1117] flex items-center justify-center group">
                  <div className="w-14 h-14 rounded-full bg-[#2ea44f]/20 border-2 border-[#2ea44f]/50 flex items-center justify-center group-hover:bg-[#2ea44f]/40 transition-colors">
                    <Play size={24} className="text-[#2ea44f] ml-1" />
                  </div>
                </div>
                <div className="p-3">
                  <h3 className="text-sm font-medium text-[#c9d1d9] truncate">{v.title}</h3>
                  <p className="text-xs text-[#8b949e] mt-1">
                    {(v.size / 1024 / 1024).toFixed(1)} MB
                  </p>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* 视频播放弹窗 */}
        {playing && (
          <div
            className="lightbox-overlay fixed inset-0 z-[100] bg-[#0d1117]/95 flex items-center justify-center p-4"
            onClick={() => setPlaying(null)}
          >
            <button
              className="absolute top-4 right-4 p-2 text-white/70 hover:text-white rounded-full bg-[#161b22]/80 border border-[#30363d]"
              onClick={() => setPlaying(null)}
            >
              <X size={20} />
            </button>
            <div className="max-w-4xl w-full" onClick={(e) => e.stopPropagation()}>
              <h3 className="text-sm font-medium text-[#c9d1d9] mb-3">{playing.title}</h3>
              <video
                src={getFileUrl(playing.filename)}
                controls
                autoPlay
                className="w-full rounded-lg"
              />
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
