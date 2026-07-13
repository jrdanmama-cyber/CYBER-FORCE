'use client';

import React, { useEffect, useState, useCallback } from 'react';
import { Plus, Pencil, Trash2, ToggleLeft, ToggleRight, RefreshCw } from 'lucide-react';
import { Card } from '@/app/components/ui/Card';
import { Button } from '@/app/components/ui/Button';
import { Input, Textarea } from '@/app/components/ui/Input';
import { Badge } from '@/app/components/ui/Badge';
import { Modal } from '@/app/components/ui/Modal';
import { supabase } from '@/lib/supabase';
import { sanitizeInput } from '@/lib/utils';
import toast from 'react-hot-toast';
import type { FAQ } from '@/types';

const CATEGORIES = ['General', 'NIN', 'BVN', 'Business', 'Orders', 'Security', 'Payments'];
const EMPTY = { question: '', answer: '', category: 'General', order: 0, is_active: true };

export default function AdminFAQsPage() {
  const [faqs, setFAQs] = useState<FAQ[]>([]);
  const [loading, setLoading] = useState(true);
  const [formOpen, setFormOpen] = useState(false);
  const [editing, setEditing] = useState<FAQ | null>(null);
  const [deleteTarget, setDeleteTarget] = useState<FAQ | null>(null);
  const [saving, setSaving] = useState(false);
  const [form, setForm] = useState(EMPTY);
  const [errors, setErrors] = useState<{ [k: string]: string }>({});

  const load = useCallback(async () => {
    setLoading(true);
    const { data } = await supabase.from('faqs').select('*').order('order', { ascending: true });
    if (data) setFAQs(data as FAQ[]);
    setLoading(false);
  }, []);

  useEffect(() => { load(); }, [load]);

  function openAdd() {
    setEditing(null);
    setForm({ ...EMPTY, order: faqs.length + 1 });
    setErrors({});
    setFormOpen(true);
  }

  function openEdit(faq: FAQ) {
    setEditing(faq);
    setForm({
      question: faq.question,
      answer: faq.answer,
      category: faq.category || 'General',
      order: (faq as any).order || 0,
      is_active: faq.is_active,
    });
    setErrors({});
    setFormOpen(true);
  }

  function validate() {
    const e: { [k: string]: string } = {};
    if (!form.question.trim()) e.question = 'Question is required';
    if (!form.answer.trim()) e.answer = 'Answer is required';
    setErrors(e);
    return Object.keys(e).length === 0;
  }

  async function handleSave() {
    if (!validate()) return;
    setSaving(true);

    const payload = {
      question: sanitizeInput(form.question),
      answer: sanitizeInput(form.answer),
      category: form.category,
      order: Number(form.order),
      is_active: form.is_active,
    };

    if (editing) {
      const { error } = await supabase.from('faqs').update(payload).eq('id', editing.id);
      if (error) toast.error('Failed to update FAQ');
      else { toast.success('FAQ updated'); await load(); }
    } else {
      const { error } = await supabase.from('faqs').insert([payload]);
      if (error) toast.error('Failed to create FAQ');
      else { toast.success('FAQ created'); await load(); }
    }

    setSaving(false);
    setFormOpen(false);
  }

  async function toggleActive(faq: FAQ) {
    const { error } = await supabase.from('faqs').update({ is_active: !faq.is_active }).eq('id', faq.id);
    if (!error) setFAQs((p) => p.map((f) => f.id === faq.id ? { ...f, is_active: !faq.is_active } : f));
  }

  async function handleDelete() {
    if (!deleteTarget) return;
    const { error } = await supabase.from('faqs').delete().eq('id', deleteTarget.id);
    if (error) toast.error('Failed to delete FAQ');
    else { toast.success('FAQ deleted'); setFAQs((p) => p.filter((f) => f.id !== deleteTarget.id)); }
    setDeleteTarget(null);
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-white">FAQs</h1>
          <p className="text-gray-400 text-sm">{faqs.length} questions configured</p>
        </div>
        <div className="flex gap-3">
          <Button variant="ghost" size="sm" onClick={load} icon={<RefreshCw size={16} />}>Refresh</Button>
          <Button variant="primary" size="sm" onClick={openAdd} icon={<Plus size={16} />}>Add FAQ</Button>
        </div>
      </div>

      {loading ? (
        <div className="flex justify-center py-16">
          <div className="animate-spin w-8 h-8 border-4 border-gray-600 border-t-cyan-500 rounded-full" />
        </div>
      ) : (
        <div className="space-y-3">
          {faqs.map((faq) => (
            <Card key={faq.id}>
              <div className="flex items-start justify-between gap-4">
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2 flex-wrap mb-2">
                    <span className="text-xs text-gray-500">#{(faq as any).order}</span>
                    <Badge label={faq.category || 'General'} variant="default" />
                    <Badge label={faq.is_active ? 'Active' : 'Inactive'} variant={faq.is_active ? 'active' : 'inactive'} />
                  </div>
                  <p className="text-white font-semibold mb-1">{faq.question}</p>
                  <p className="text-gray-400 text-sm line-clamp-2">{faq.answer}</p>
                </div>

                <div className="flex items-center gap-1.5 flex-shrink-0">
                  <button
                    onClick={() => toggleActive(faq)}
                    className="p-1.5 rounded-lg hover:bg-white/5 text-gray-400 hover:text-white transition-smooth"
                  >
                    {faq.is_active ? <ToggleRight size={18} className="text-green-400" /> : <ToggleLeft size={18} />}
                  </button>
                  <button
                    onClick={() => openEdit(faq)}
                    className="p-1.5 rounded-lg hover:bg-cyan-500/10 text-cyan-400 transition-smooth"
                  >
                    <Pencil size={16} />
                  </button>
                  <button
                    onClick={() => setDeleteTarget(faq)}
                    className="p-1.5 rounded-lg hover:bg-red-500/10 text-red-400 transition-smooth"
                  >
                    <Trash2 size={16} />
                  </button>
                </div>
              </div>
            </Card>
          ))}
        </div>
      )}

      {/* Form Modal */}
      <Modal
        isOpen={formOpen}
        onClose={() => setFormOpen(false)}
        title={editing ? 'Edit FAQ' : 'Add New FAQ'}
        size="lg"
      >
        <div className="space-y-4">
          <Input
            label="Question"
            value={form.question}
            onChange={(e) => setForm((p) => ({ ...p, question: e.target.value }))}
            error={errors.question}
            placeholder="What is NIN Enrollment?"
            required
          />
          <Textarea
            label="Answer"
            value={form.answer}
            onChange={(e) => setForm((p) => ({ ...p, answer: e.target.value }))}
            error={errors.answer}
            rows={5}
            placeholder="Provide a clear, concise answer…"
            required
          />
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-300 mb-2">Category</label>
              <select
                value={form.category}
                onChange={(e) => setForm((p) => ({ ...p, category: e.target.value }))}
                className="input-primary w-full"
              >
                {CATEGORIES.map((c) => <option key={c} value={c}>{c}</option>)}
              </select>
            </div>
            <Input
              label="Display Order"
              type="number"
              value={form.order.toString()}
              onChange={(e) => setForm((p) => ({ ...p, order: parseInt(e.target.value) || 0 }))}
              min="0"
            />
          </div>
          <label className="flex items-center gap-3 cursor-pointer">
            <input
              type="checkbox"
              checked={form.is_active}
              onChange={(e) => setForm((p) => ({ ...p, is_active: e.target.checked }))}
              className="w-4 h-4 rounded bg-dark-800 border-dark-700 text-cyan-500"
            />
            <span className="text-sm text-gray-300">Show on website</span>
          </label>
          <div className="flex gap-3 justify-end pt-2">
            <Button variant="ghost" onClick={() => setFormOpen(false)}>Cancel</Button>
            <Button variant="primary" loading={saving} onClick={handleSave}>
              {editing ? 'Update FAQ' : 'Create FAQ'}
            </Button>
          </div>
        </div>
      </Modal>

      {/* Delete Modal */}
      <Modal isOpen={!!deleteTarget} onClose={() => setDeleteTarget(null)} title="Delete FAQ" size="sm">
        <p className="text-gray-300 mb-6">
          Are you sure you want to delete this FAQ?
        </p>
        <div className="flex gap-3 justify-end">
          <Button variant="ghost" onClick={() => setDeleteTarget(null)}>Cancel</Button>
          <Button variant="danger" onClick={handleDelete}>Delete</Button>
        </div>
      </Modal>
    </div>
  );
}
