import { Link } from 'react-router-dom';
import { Video, Image, FileText, ArrowRight, Terminal } from 'lucide-react';

export default function HeroSection() {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* 背景图叠加层 */}
      <div
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{
          backgroundImage: `url('https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=dark%20futuristic%20technology%20background%20with%20code%20matrix%20style%2C%20dark%20green%20and%20blue%20hues%2C%20circuit%20board%20patterns%2C%20cyberpunk%20aesthetic&image_size=landscape_16_9')`,
        }}
      />
      <div className="absolute inset-0 bg-[#0d1117]/80 backdrop-blur-[2px]" />

      {/* 内容 */}
      <div className="relative z-20 container mx-auto px-4 text-center py-20">
        {/* 终端装饰 */}
        <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-[#30363d] bg-[#161b22]/80 mb-8">
          <Terminal size={14} className="text-[#2ea44f]" />
          <code className="font-mono text-xs text-[#8b949e]">
            <span className="text-[#2ea44f]">git</span> clone https://knowledge.learning
          </code>
        </div>

        <h1 className="font-mono text-3xl sm:text-5xl md:text-6xl font-bold text-[#c9d1d9] mb-6">
          <span className="text-[#2ea44f]">{'>'}</span>{' '}
          <span className="terminal-cursor">知识学习 Learning</span>
        </h1>

        <p className="max-w-2xl mx-auto text-base sm:text-lg text-[#8b949e] font-sans mb-10 leading-relaxed">
          探索知识的无限可能。分享教学视频、图片与文档，
          <br className="hidden sm:block" />
          用科技的方式记录成长的每一步。
        </p>

        {/* 导航卡片 */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 max-w-2xl mx-auto mb-12">
          {[
            { to: '/videos', label: '教学视频', icon: Video, desc: '视频教程' },
            { to: '/images', label: '图片集锦', icon: Image, desc: '知识图库' },
            { to: '/documents', label: '文档资料', icon: FileText, desc: '文档下载' },
          ].map(({ to, label, icon: Icon, desc }) => (
            <Link
              key={to}
              to={to}
              className="card-glow group flex items-center gap-3 p-4 rounded-lg border border-[#30363d] bg-[#161b22]/60 hover:bg-[#161b22] transition-all"
            >
              <div className="w-10 h-10 rounded-lg bg-[#2ea44f]/10 border border-[#2ea44f]/30 flex items-center justify-center flex-shrink-0">
                <Icon size={20} className="text-[#2ea44f]" />
              </div>
              <div className="text-left flex-1">
                <div className="text-sm font-medium text-[#c9d1d9]">{label}</div>
                <div className="text-xs text-[#8b949e]">{desc}</div>
              </div>
              <ArrowRight size={14} className="text-[#8b949e] group-hover:text-[#2ea44f] transition-colors" />
            </Link>
          ))}
        </div>

        {/* GitHub风格代码块装饰 */}
        <div className="max-w-lg mx-auto rounded-lg border border-[#30363d] bg-[#161b22] overflow-hidden text-left">
          <div className="flex items-center gap-2 px-4 py-2 border-b border-[#30363d] bg-[#0d1117]">
            <span className="w-3 h-3 rounded-full bg-[#f85149]" />
            <span className="w-3 h-3 rounded-full bg-[#d29922]" />
            <span className="w-3 h-3 rounded-full bg-[#2ea44f]" />
            <span className="ml-2 text-xs text-[#8b949e] font-mono">README.md</span>
          </div>
          <pre className="p-4 text-xs sm:text-sm font-mono text-[#c9d1d9] overflow-x-auto leading-relaxed">
            <code>
              <span className="text-[#8b949e]"># 知识学习 Learning</span>
              {'\n'}
              <span className="text-[#f0883e]">echo</span>{' '}
              <span className="text-[#a5d6ff]">"学无止境，进一寸有一寸的欢喜"</span>
              {'\n\n'}
              <span className="text-[#8b949e]">## 资源分类</span>
              {'\n'}
              <span className="text-[#2ea44f]">+</span> ? 教学视频{' '}
              <span className="text-[#8b949e]">// 在线视频教程</span>
              {'\n'}
              <span className="text-[#2ea44f]">+</span> ?? 图片集锦{' '}
              <span className="text-[#8b949e]">// 知识图库浏览</span>
              {'\n'}
              <span className="text-[#2ea44f]">+</span> ? 文档资料{' '}
              <span className="text-[#8b949e]">// 文档资料下载</span>
              {'\n\n'}
              <span className="text-[#8b949e]">## 快速导航</span>
              {'\n'}
              <span className="text-[#58a6ff]">/videos</span>{' '}
              <span className="text-[#8b949e]">→ 浏览视频</span>
              {'\n'}
              <span className="text-[#58a6ff]">/images</span>{' '}
              <span className="text-[#8b949e]">→ 浏览图片</span>
              {'\n'}
              <span className="text-[#58a6ff]">/documents</span>{' '}
              <span className="text-[#8b949e]">→ 浏览文档</span>
              {'\n'}
              <span className="text-[#58a6ff]">/admin</span>{' '}
              <span className="text-[#8b949e]">→ 管理后台</span>
            </code>
          </pre>
        </div>
      </div>
    </section>
  );
}
