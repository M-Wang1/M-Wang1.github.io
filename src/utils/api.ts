export interface Resource {
  id: string;
  filename: string;
  originalName: string;
  type: 'video' | 'image' | 'document';
  title: string;
  size: number;
  createdAt: string;
}

const BASE = '';

export async function fetchResources(type?: 'video' | 'image' | 'document'): Promise<Resource[]> {
  const params = type ? `?type=${type}` : '';
  const res = await fetch(`${BASE}/api/resources${params}`);
  const data = await res.json();
  if (!data.success) throw new Error(data.error || '获取资源失败');
  return data.resources;
}

export async function uploadResource(
  file: File,
  type: 'video' | 'image' | 'document',
  title: string
): Promise<Resource> {
  const formData = new FormData();
  formData.append('file', file);
  formData.append('type', type);
  formData.append('title', title);
  const res = await fetch(`${BASE}/api/resources`, {
    method: 'POST',
    body: formData,
  });
  const data = await res.json();
  if (!data.success) throw new Error(data.error || '上传失败');
  return data.resource;
}

export async function deleteResource(id: string): Promise<void> {
  const res = await fetch(`${BASE}/api/resources/${id}`, { method: 'DELETE' });
  const data = await res.json();
  if (!data.success) throw new Error(data.error || '删除失败');
}

export function getFileUrl(filename: string): string {
  return `${BASE}/uploads/${filename}`;
}
