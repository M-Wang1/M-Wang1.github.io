import { useEffect, useState } from 'react';
import { FileText, Download, ExternalLink } from 'lucide-react';
import { fetchResources, getFileUrl, type Resource } from '@/utils/api';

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
  });
}

export default function Documents() {
  const [docs, setDocs] = useState<Resource[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchResources('document')
      .then(setDocs)
      .finally(() => setLoading(false));
  }, []);

  return (
    <div className="min-h-screen pt-20 pb-12 px-4 bg-[#0d1117]">
      <div className="container mx-auto">
        <h1 className="font-mono text-2xl text-[#c9d1d9] mb-2">
          <span className="text-[#2ea44f]">&gt;</span> ./文档资料
        </h1>
        <p className="text-sm text-[#8b949e] mb-8 font-mono">
          {docs.length} documents found
        </p>

        {loading ? (
          <div className="space-y-2">
            {[1, 2, 3, 4].map((i) => (
              <div key={i} className="rounded-lg border border-[#30363d] bg-[#161b22] h-14 animate-pulse" />
            ))}
          </div>
        ) : docs.length === 0 ? (
          <p className="text-center text-[#8b949e] py-20 font-mono">
            <span className="text-[#f85149]">404</span>: 暂无文档资源
          </p>
        ) : (
          <div className="rounded-lg border border-[#30363d] overflow-hidden">
            {/* 桌面表头 */}
            <div className="hidden md:grid grid-cols-[1fr_100px_120px_100px] gap-4 px-4 py-2.5 bg-[#161b22] border-b border-[#30363d] text-xs font-mono text-[#8b949e]">
              <span>文件名</span>
              <span>大小</span>
              <span>上传时间</span>
              <span>操作</span>
            </div>
            {docs.map((doc) => (
              <div
                key={doc.id}
                className="grid grid-cols-1 md:grid-cols-[1fr_100px_120px_100px] gap-2 md:gap-4 px-4 py-3 border-b border-[#30363d]/50 last:border-0 hover:bg-[#161b22]/50 transition-colors items-center"
              >
                <div className="flex items-center gap-2.5 min-w-0">
                  <FileText size={18} className="text-[#58a6ff] flex-shrink-0" />
                  <span className="text-sm text-[#c9d1d9] truncate">{doc.title}</span>
                </div>
                <span className="text-xs text-[#8b949e] md:text-left">{formatSize(doc.size)}</span>
                <span className="text-xs text-[#8b949e] md:text-left">{formatDate(doc.createdAt)}</span>
                <div className="flex items-center gap-2">
                  <a
                    href={getFileUrl(doc.filename)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-1 text-xs text-[#58a6ff] hover:text-[#79b8ff] transition-colors"
                  >
                    <ExternalLink size={13} /> 预览
                  </a>
                  <a
                    href={getFileUrl(doc.filename)}
                    download={doc.originalName}
                    className="flex items-center gap-1 text-xs text-[#2ea44f] hover:text-[#3fb950] transition-colors"
                  >
                    <Download size={13} /> 下载
                  </a>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
