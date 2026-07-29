import { useEffect } from 'react';
import HeroSection from '@/components/HeroSection';
import PetalAnimation from '@/components/PetalAnimation';
import ResourceCard from '@/components/ResourceCard';
import { useResourceStore } from '@/store/useResourceStore';

export default function Home() {
  const { resources, loading, loadResources } = useResourceStore();

  useEffect(() => {
    loadResources();
  }, [loadResources]);

  return (
    <>
      <PetalAnimation />
      <HeroSection />
      {/* 最新资源 */}
      <section className="py-16 bg-[#0d1117]">
        <div className="container mx-auto px-4">
          <div className="flex items-center gap-3 mb-8">
            <div className="h-px flex-1 bg-[#30363d]" />
            <h2 className="font-mono text-lg text-[#c9d1d9] flex items-center gap-2">
              <span className="text-[#2ea44f]">$</span> ls ./最新资源/
            </h2>
            <div className="h-px flex-1 bg-[#30363d]" />
          </div>
          {loading ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              {[1, 2, 3, 4].map((i) => (
                <div key={i} className="rounded-lg border border-[#30363d] bg-[#161b22] h-48 animate-pulse" />
              ))}
            </div>
          ) : resources.length === 0 ? (
            <p className="text-center text-[#8b949e] py-12 font-mono text-sm">
              <span className="text-[#2ea44f]">empty</span> - 暂无资源，前往
              <a href="/admin" className="text-[#58a6ff] mx-1 hover:underline">管理后台</a>
              上传
            </p>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              {resources.slice(0, 8).map((r) => (
                <ResourceCard key={r.id} resource={r} />
              ))}
            </div>
          )}
        </div>
      </section>
    </>
  );
}
