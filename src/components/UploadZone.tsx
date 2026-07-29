import { useState, useRef, useCallback } from 'react';
import { Upload, X, Video, Image, FileText, File } from 'lucide-react';

interface Props {
  onUpload: (file: File, type: 'video' | 'image' | 'document', title: string) => Promise<void>;
}

const TYPE_OPTIONS = [
  { value: 'video' as const, label: '视频', icon: Video, accept: 'video/*' },
  { value: 'image' as const, label: '图片', icon: Image, accept: 'image/*' },
  { value: 'document' as const, label: '文档', icon: FileText, accept: '.pdf,.doc,.docx,.ppt,.pptx,.xls,.xlsx,.txt,.md,.zip' },
];

export default function UploadZone({ onUpload }: Props) {
  const [selectedType, setSelectedType] = useState<'video' | 'image' | 'document'>('video');
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [title, setTitle] = useState('');
  const [uploading, setUploading] = useState(false);
  const [dragOver, setDragOver] = useState(false);
  const fileRef = useRef<HTMLInputElement>(null);

  const typeConfig = TYPE_OPTIONS.find((t) => t.value === selectedType)!;

  const handleDrop = useCallback(
    (e: React.DragEvent) => {
      e.preventDefault();
      setDragOver(false);
      const file = e.dataTransfer.files[0];
      if (file) {
        setSelectedFile(file);
        setTitle(file.name);
      }
    },
    []
  );

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      setSelectedFile(file);
      setTitle(file.name);
    }
  };

  const handleUpload = async () => {
    if (!selectedFile) return;
    setUploading(true);
    try {
      await onUpload(selectedFile, selectedType, title || selectedFile.name);
      setSelectedFile(null);
      setTitle('');
    } catch (err: unknown) {
      const msg = err instanceof Error ? err.message : '上传失败';
      alert(msg);
    } finally {
      setUploading(false);
    }
  };

  const cancelFile = () => {
    setSelectedFile(null);
    setTitle('');
    if (fileRef.current) fileRef.current.value = '';
  };

  return (
    <div className="space-y-4">
      {/* 类型选择 */}
      <div className="flex gap-2">
        {TYPE_OPTIONS.map(({ value, label, icon: Icon }) => (
          <button
            key={value}
            onClick={() => { setSelectedType(value); setSelectedFile(null); setTitle(''); }}
            className={`flex items-center gap-1.5 px-3 py-1.5 rounded-md text-sm border transition-all ${
              selectedType === value
                ? 'border-[#2ea44f] bg-[#2ea44f]/10 text-[#2ea44f]'
                : 'border-[#30363d] bg-[#161b22] text-[#8b949e] hover:text-[#c9d1d9]'
            }`}
          >
            <Icon size={15} />
            {label}
          </button>
        ))}
      </div>

      {/* 拖拽区域 */}
      <div
        className={`drop-zone border-2 border-dashed rounded-lg p-8 text-center transition-all cursor-pointer ${
          dragOver ? 'drag-over' : 'border-[#30363d] hover:border-[#58a6ff]'
        } ${selectedFile ? 'border-[#2ea44f] bg-[#2ea44f]/5' : 'bg-[#0d1117]'}`}
        onDragOver={(e) => { e.preventDefault(); setDragOver(true); }}
        onDragLeave={() => setDragOver(false)}
        onDrop={handleDrop}
        onClick={() => !selectedFile && fileRef.current?.click()}
      >
        <input
          ref={fileRef}
          type="file"
          className="hidden"
          accept={typeConfig.accept}
          onChange={handleFileChange}
        />

        {selectedFile ? (
          <div className="flex items-center gap-3 justify-center">
            <File size={24} className="text-[#2ea44f]" />
            <div className="text-left">
              <div className="text-sm text-[#c9d1d9] truncate max-w-[300px]">{selectedFile.name}</div>
              <div className="text-xs text-[#8b949e]">
                {(selectedFile.size / 1024 / 1024).toFixed(2)} MB
              </div>
            </div>
            <button
              onClick={(e) => { e.stopPropagation(); cancelFile(); }}
              className="p-1 text-[#8b949e] hover:text-[#f85149] transition-colors"
            >
              <X size={18} />
            </button>
          </div>
        ) : (
          <div>
            <Upload size={36} className="mx-auto mb-3 text-[#8b949e]" />
            <p className="text-sm text-[#8b949e]">
              拖拽文件到此处，或<span className="text-[#58a6ff]">点击选择</span>
            </p>
            <p className="text-xs text-[#484f58] mt-1">
              支持 {typeConfig.label}格式，最大 500MB
            </p>
          </div>
        )}
      </div>

      {/* 标题输入 */}
      {selectedFile && (
        <div className="space-y-3">
          <input
            type="text"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            placeholder="输入资源标题（可选，默认使用文件名）"
            className="w-full px-3 py-2 rounded-md border border-[#30363d] bg-[#0d1117] text-sm text-[#c9d1d9] placeholder-[#484f58] focus:outline-none focus:border-[#58a6ff]"
          />
          <button
            onClick={handleUpload}
            disabled={uploading}
            className="w-full py-2 rounded-md bg-[#2ea44f] text-white text-sm font-medium hover:bg-[#2c974b] disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
          >
            {uploading ? '上传中...' : '上传资源'}
          </button>
        </div>
      )}
    </div>
  );
}
