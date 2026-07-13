'use client';

import React, { useEffect, useState, useCallback } from 'react';
import { Plus, Pencil, Trash2, ToggleLeft, ToggleRight, RefreshCw, Megaphone } from 'lucide-react';
import { Card } from '@/app/components/ui/Card';
import { Button } from '@/app/components/ui/Button';
import { Input, Textarea } from '@/app/components/ui/Input';
import { Badge } from '@/app/components/ui/Badge';
import { Modal } from '@/app/components/ui/Modal';
import { supabase } from '@/lib/supabase';
import { formatDateTime, sanitizeInput } from '@/lib/utils';
import toast from 'react-hot-toast';
import type { Announcement } from '@/types';

const EMPTY = { title: '', content: '', is_active: true };

export default function AdminAnnouncementsPage() {
  const [items, setItems] = useState<Announcement[]>([]);
  const [loading, setLoading] = useState(true);
  const [formOpen, setFormOpen] = useState(false);
  const [editing, setEditing] = useState<Announcement | null>(null);
  const [deleteTarget, setDeleteTarget] = useState<Announcement | null>(null);
  const [saving, setSaving] = useState(false);
  const [form, setForm] = useState(EMPTY);
  const [errors, setErrors] = useState<{ [k: string]: string }>({});

  const load = useCallback(async () => {
    setLoading(true);
    const { data } = await supabase.from('announcements').select('*').order('created_at', { ascending: false });
    if (data) setItems(data as Announcement[]);
    setLoading(false);
  }, []);

  useEffect(() => { load(); }, [load]);

  function openAdd() {
    setEditing(null); setForm(EMPTY); setErrors({}); setFormOpen(true);
  }

  function openEdit(a: Announcement) {
    setEditing(a);
    setForm({ title: a.title, content: a.content, is_active: a.is_active });
    setErrors({});
    setFormOpen(true);
  }

  function validate() {
    const e: { [k: string]: string } = {};
    if (!form.title.trim()) e.title = 'Title is required';
    if (!form.content.trim()) e.content = 'Content is required';
    setErrors(e);
    return Object.keys(e).length === 0;
  }

  async function handleSave() {
    if (!validate()) return;
    setSaving(true);
    const payload = { title: sanitizeInput(form.title), content: sanitizeInput(form.content), is_active: form.is_active };

    if (editing) {
      const { error } = await supabase.from('announcements').update(payload).eq('id', editing.id);
      if (error) toast.error('Failed to update'); else { toast.success('Updated'); await load(); }
    } else {
      const { error } = await supabase.from('announcements').insert([payload]);
      if (error) toast.error('Failed to create'); else { toast.success('Created'); await load(); }
    }

    setSaving(false); setFormOpen(false);
  }

  async function toggleActive(a: Announcement) {
    const { error } = await supabase.from('announcements').update({ is_active: !a.is_active }).eq('id', a.id);
    if (!error) setItems((p) => p.map((x) => x.id === a.id ? { ...x, is_active: !a.is_active } : x));
  }

  async function handleDelete() {
    if (!deleteTarget) return;
    const { error } = await supabase.from('announcements').delete().eq('id', deleteTarget.id);
    if (error) toast.error('Failed to delete');
    else { toast.success('Deleted'); setItems((p) => p.filter((a) => a.id !== deleteTarget.id)); }
    setDeleteTarget(null);
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-white">Announcements</h1>
          <p className="text-gray-400 text-sm">{items.length} announcements</p>
        </div>
        <div className="flex gap-3">
          <Button variant="ghost" size="sm" onClick={load} icon={<RefreshCw size={16} />}>Refresh</Button>
          <Button variant="primary" size="sm" onClick={openAdd} icon={<Plus size={16} />}>New Announcement</Button>
        </div>
      </div>

      {loading ? (
        <div className="flex justify-center py-16">
          <div className="animate-spin w-8 h-8 border-4 border-gray-600 border-t-cyan-500 rounded-full" />
        </div>
      ) : items.length === 0 ? (
        <Card className="text-center py-12">
          <Megaphone size={40} className="mx-auto text-gray-600 mb-4" />
          <p className="text-gray-400 mb-4">No announcements yet</p>
          <Button variant="primary" onClick={openAdd} icon={<Plus size={16} />}>Create First Announcement</Button>
        </Card>
      ) : (
        <div className="space-y-4">
          {items.map((a) => (
            <Card key={a.id}>
              <div className="flex items-start justify-between gap-4">
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2 mb-2 flex-wrap">
                    <h3 className="text-white font-semibold">{a.title}</h3>
                    <Badge label={a.is_active ? 'Active' : 'Inactive'} variant={a.is_active ? 'active' : 'inactive'} />
                  </div>
                  <p className="text-gray-400 text-sm line-clamp-2">{a.content}</p>
                  <p className="text-gray-600 text-xs mt-2">{formatDateTime(a.created_at)}</p>
                </div>
                <div className="flex items-center gap-1.5 flex-shrink-0">
                  <button onClick={() => toggleActive(a)} className="p-1.5 rounded-lg hover:bg-white/5 text-gray-400 transition-smooth">
                    {a.is_active ? <ToggleRight size={18} className="text-green-400" /> : <ToggleLeft size={18} />}
                  </button>
                  <button onClick={() => openEdit(a)} className="p-1.5 rounded-lg hover:bg-cyan-500/10 text-cyan-400 transition-smooth">
                    <Pencil size={16} />
                  </button>
                  <button onClick={() => setDeleteTarget(a)} className="p-1.5 rounded-lg hover:bg-red-500/10 text-red-400 transition-smooth">
                    <Trash2 size={16} />
                  </button>
                </div>
              </div>
            </Card>
          ))}
        </div>
      )}

      {/* Form Modal */}
      <Modal isOpen={formOpen} onClose={() => setFormOpen(false)} title={editing ? 'Edit Announcement' : 'New Announcement'} size="lg">
        <div className="space-y-4">
          <Input label="Title" value={form.title} onChange={(e) => setForm((p) => ({ ...p, title: e.target.value }))} error={errors.title} placeholder="Announcement title" required />
          <Textarea label="Content" value={form.content} onChange={(e) => setForm((p) => ({ ...p, content: e.target.value }))} error={errors.content} rows={5} placeholder="Announcement content…" required />
          <label className="flex items-center gap-3 cursor-pointer">
            <input type="checkbox" checked={form.is_active} onChange={(e) => setForm((p) => ({ ...p, is_active: e.target.checked }))} className="w-4 h-4 rounded bg-dark-800 border-dark-700 text-cyan-500" />
            <span className="text-sm text-gray-300">Show on website</span>
          </label>
          <div className="flex gap-3 justify-end pt-2">
            <Button variant="ghost" onClick={() => setFormOpen(false)}>Cancel</Button>
            <Button variant="primary" loading={saving} onClick={handleSave}>{editing ? 'Update' : 'Publish'}</Button>
          </div>
        </div>
      </Modal>

      {/* Delete Modal */}
      <Modal isOpen={!!deleteTarget} onClose={() => setDeleteTarget(null)} title="Delete Announcement" size="sm">
        <p className="text-gray-300 mb-6">Delete &quot;{deleteTarget?.title}&quot;? This cannot be undone.</p>
        <div className="flex gap-3 justify-end">
          <Button variant="ghost" onClick={() => setDeleteTarget(null)}>Cancel</Button>
          <Button variant="danger" onClick={handleDelete}>Delete</Button>
        </div>
      </Modal>
    </div>
  );
}
