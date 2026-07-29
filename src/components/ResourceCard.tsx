import { Link } from 'react-router-dom';
import { Video, Image, FileText, Download, Eye, ExternalLink } from 'lucide-react';
import type { Resource } from '@/utils/api';

interface Props {
  resources: Resource[];
}

const typeMeta: Record<string, { icon: typeof Video; color: string; label: string }> = {
  video: { icon: Video, color: 'text-[#58a6ff]', label: '视频' },
  image: { icon: Image, color: 'text-[#f0883e]', label: '图片' },
  document: { icon: FileText, color: 'text-[#a5d6ff]', label: '文档' },
};

function formatSize(bytes: number): string {
  if (bytes < 1024) return bytes + ' B';
  if (bytes < 1024 * 1024) return (bytes / 1024).toFixed(1) + ' KB';
  return (bytes / (1024 * 1024)).toFixed(1) + ' MB';
}

export default function ResourceCard({ resource }: { resource: Resource }) {
  const meta = typeMeta[resource.type] || typeMeta.document;
  const Icon = meta.icon;
  const fileUrl = `/uploads/${resource.filename}`;
  const isImage = resource.type === 'image';

  return (
    <div className="card-glow group rounded-lg border border-[#30363d] bg-[#161b22] overflow-hidden">
      {/* 预览区 */}
      <div className="relative h-40 bg-[#0d1117] flex items-center justify-center overflow-hidden">
        {isImage ? (
          <img
            src={fileUrl}
            alt={resource.title}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
            loading="lazy"
          />
        ) : (
          <Icon size={48} className={`${meta.color} opacity-40`} />
        )}
        <div className="absolute inset-0 bg-[#0d1117]/0 group-hover:bg-[#0d1117]/60 transition-colors flex items-center justify-center">
          <Link
            to={resource.type === 'image' ? '#' : fileUrl}
            target={resource.type === 'image' ? undefined : '_blank'}
            className="opacity-0 group-hover:opacity-100 transition-opacity px-3 py-1.5 rounded-md bg-[#2ea44f] text-white text-xs font-medium flex items-center gap-1"
          >
            {isImage ? (
              <>
                <Eye size={14} /> 预览
              </>
            ) : (
              <>
                <ExternalLink size={14} /> 打开
              </>
            )}
          </Link>
        </div>
      </div>

      {/* 信息区 */}
      <div className="p-3">
        <div className="flex items-center gap-1.5 mb-1">
          <Icon size={14} className={meta.color} />
          <span className="text-[10px] uppercase tracking-wider text-[#8b949e]">{meta.label}</span>
        </div>
        <h3 className="text-sm font-medium text-[#c9d1d9] truncate mb-1">{resource.title}</h3>
        <div className="flex items-center justify-between text-xs text-[#8b949e]">
          <span>{formatSize(resource.size)}</span>
          {resource.type === 'document' && (
            <a
              href={fileUrl}
              download={resource.originalName}
              className="flex items-center gap-1 text-[#2ea44f] hover:text-[#3fb950] transition-colors"
            >
              <Download size={12} /> 下载
            </a>
          )}
        </div>
      </div>
    </div>
  );
}
