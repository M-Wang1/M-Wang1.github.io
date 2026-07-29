import { Router, type Request, type Response } from 'express';
import multer from 'multer';
import path from 'path';
import fs from 'fs';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const UPLOADS_DIR = path.resolve(__dirname, '../../uploads');
const DATA_DIR = path.resolve(__dirname, '../../api/data');
const DATA_FILE = path.join(DATA_DIR, 'resources.json');

// 确保目录存在
if (!fs.existsSync(UPLOADS_DIR)) fs.mkdirSync(UPLOADS_DIR, { recursive: true });
if (!fs.existsSync(DATA_DIR)) fs.mkdirSync(DATA_DIR, { recursive: true });
if (!fs.existsSync(DATA_FILE)) fs.writeFileSync(DATA_FILE, '[]', 'utf-8');

interface Resource {
  id: string;
  filename: string;
  originalName: string;
  type: 'video' | 'image' | 'document';
  title: string;
  size: number;
  createdAt: string;
}

function readResources(): Resource[] {
  const raw = fs.readFileSync(DATA_FILE, 'utf-8');
  return JSON.parse(raw);
}

function writeResources(resources: Resource[]): void {
  fs.writeFileSync(DATA_FILE, JSON.stringify(resources, null, 2), 'utf-8');
}

// multer 配置
const storage = multer.diskStorage({
  destination: (_req, _file, cb) => cb(null, UPLOADS_DIR),
  filename: (_req, file, cb) => {
    const uniqueSuffix = Date.now() + '-' + Math.round(Math.random() * 1e9);
    const ext = path.extname(file.originalname);
    cb(null, uniqueSuffix + ext);
  },
});

const upload = multer({
  storage,
  limits: { fileSize: 500 * 1024 * 1024 }, // 500MB
});

const router = Router();

// 获取资源列表
router.get('/', (req: Request, res: Response) => {
  const type = req.query.type as string | undefined;
  let resources = readResources();
  if (type && ['video', 'image', 'document'].includes(type)) {
    resources = resources.filter((r) => r.type === type);
  }
  // 按创建时间降序
  resources.sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());
  res.json({ success: true, resources });
});

// 上传资源
router.post('/', upload.single('file'), (req: Request, res: Response) => {
  if (!req.file) {
    res.status(400).json({ success: false, error: '未选择文件' });
    return;
  }
  const { type, title } = req.body;
  if (!type || !['video', 'image', 'document'].includes(type)) {
    res.status(400).json({ success: false, error: '无效的资源类型' });
    return;
  }
  const resource: Resource = {
    id: Date.now().toString(36) + Math.random().toString(36).slice(2, 7),
    filename: req.file.filename,
    originalName: req.file.originalname,
    type,
    title: title || req.file.originalname,
    size: req.file.size,
    createdAt: new Date().toISOString(),
  };
  const resources = readResources();
  resources.push(resource);
  writeResources(resources);
  res.status(201).json({ success: true, resource });
});

// 删除资源
router.delete('/:id', (req: Request, res: Response) => {
  const resources = readResources();
  const index = resources.findIndex((r) => r.id === req.params.id);
  if (index === -1) {
    res.status(404).json({ success: false, error: '资源不存在' });
    return;
  }
  const resource = resources[index];
  // 删除文件
  const filePath = path.join(UPLOADS_DIR, resource.filename);
  if (fs.existsSync(filePath)) fs.unlinkSync(filePath);
  resources.splice(index, 1);
  writeResources(resources);
  res.json({ success: true });
});

export default router;
