import { useEffect, useState } from 'react';
import { Trash2, FolderOpen } from 'lucide-react';
import UploadZone from '@/components/UploadZone';
import { fetchResources, uploadResource, deleteResource, getFileUrl, type Resource } from '@/utils/api';

function formatSize(bytes: number): string {
  if (bytes < 1024) return bytes + ' B';
  if (bytes < 1024 * 1024) return (bytes / 1024).toFixed(1) + ' KB';
  return (bytes / (1024 * 1024)).toFixed(1) + ' MB';
}

function formatDate(iso: string): string {
  return new Date(iso).toLocaleDateString('zh-CN', {
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
    hour: '2-digit',
    minute: '2-digit',
  });
}

const typeLabels: Record<string, { color: string; label: string }> = {
  video: { color: 'text-[#58a6ff]', label: '视频' },
  image: { color: 'text-[#f0883e]', label: '图片' },
  document: { color: 'text-[#a5d6ff]', label: '文档' },
};

export default function Admin() {
  const [resources, setResources] = useState<Resource[]>([]);
  const [loading, setLoading] = useState(true);
  const [tab, setTab] = useState<'upload' | 'manage'>('upload');

  const loadAll = () => {
    setLoading(true);
    fetchResources()
      .then(setResources)
      .finally(() => setLoading(false));
  };

  useEffect(() => {
    loadAll();
  }, []);

  const handleUpload = async (file: File, type: 'video' | 'image' | 'document', title: string) => {
    await uploadResource(file, type, title);
    loadAll();
  };

  const handleDelete = async (id: string) => {
    try {
      await deleteResource(id);
      setResources((prev) => prev.filter((r) => r.id !== id));
    } catch (err: unknown) {
      const msg = err instanceof Error ? err.message : '删除失败';
      alert(msg);
    }
  };

  return (
    <div className="min-h-screen pt-20 pb-12 px-4 bg-[#0d1117]">
      <div className="container mx-auto max-w-4xl">
        <h1 className="font-mono text-2xl text-[#c9d1d9] mb-2">
          <span className="text-[#2ea44f]">&gt;</span> ./管理后台
        </h1>
        <p className="text-sm text-[#8b949e] mb-6 font-mono">
          manage your resources
        </p>

        {/* Tab 切换 */}
        <div className="flex gap-2 mb-6">
          {[
            { key: 'upload', label: '上传资源' },
            { key: 'manage', label: '资源管理' },
          ].map(({ key, label }) => (
            <button
              key={key}
              onClick={() => setTab(key as 'upload' | 'manage')}
              className={`px-4 py-1.5 rounded-md text-sm border transition-all ${
                tab === key
                  ? 'border-[#2ea44f] bg-[#2ea44f]/10 text-[#2ea44f]'
                  : 'border-[#30363d] bg-[#161b22] text-[#8b949e] hover:text-[#c9d1d9]'
              }`}
            >
              {label}
            </button>
          ))}
        </div>

        {tab === 'upload' ? (
          <div className="rounded-lg border border-[#30363d] bg-[#161b22] p-6">
            <UploadZone onUpload={handleUpload} />
          </div>
        ) : (
          <div className="rounded-lg border border-[#30363d] overflow-hidden">
            {loading ? (
              <div className="space-y-2 p-4">
                {[1, 2, 3].map((i) => (
                  <div key={i} className="rounded border border-[#30363d] bg-[#161b22] h-12 animate-pulse" />
                ))}
              </div>
            ) : resources.length === 0 ? (
              <div className="p-12 text-center">
                <FolderOpen size={40} className="mx-auto mb-3 text-[#8b949e]" />
                <p className="text-sm text-[#8b949e] font-mono">暂无资源，前往上传</p>
              </div>
            ) : (
              <div>
                {/* 表头 */}
                <div className="hidden md:grid grid-cols-[1fr_80px_100px_140px_60px] gap-3 px-4 py-2.5 bg-[#161b22] border-b border-[#30363d] text-xs font-mono text-[#8b949e]">
                  <span>名称</span>
                  <span>类型</span>
                  <span>大小</span>
                  <span>上传时间</span>
                  <span>操作</span>
                </div>
                {resources.map((r) => (
                  <div
                    key={r.id}
                    className="grid grid-cols-1 md:grid-cols-[1fr_80px_100px_140px_60px] gap-2 md:gap-3 px-4 py-2.5 border-b border-[#30363d]/50 last:border-0 hover:bg-[#161b22]/50 transition-colors items-center"
                  >
                    <span className="text-sm text-[#c9d1d9] truncate">{r.title}</span>
                    <span className={`text-xs ${typeLabels[r.type]?.color || 'text-[#8b949e]'}`}>
                      {typeLabels[r.type]?.label || r.type}
                    </span>
                    <span className="text-xs text-[#8b949e]">{formatSize(r.size)}</span>
                    <span className="text-xs text-[#8b949e]">{formatDate(r.createdAt)}</span>
                    <div className="flex items-center gap-1">
                      {r.type === 'image' && (
                        <a
                          href={getFileUrl(r.filename)}
                          target="_blank"
                          className="p-1 text-[#8b949e] hover:text-[#58a6ff] transition-colors"
                          title="预览"
                        >
                          <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><circle cx="12" cy="12" r="3"/><path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/></svg>
                        </a>
                      )}
                      <button
                        onClick={() => handleDelete(r.id)}
                        className="p-1 text-[#8b949e] hover:text-[#f85149] transition-colors"
                        title="删除"
                      >
                        <Trash2 size={15} />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
