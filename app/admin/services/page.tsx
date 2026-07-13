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
import type { Service } from '@/types';

const CATEGORIES = ['NIN', 'BVN', 'Verification', 'Business', 'Telecom', 'Education', 'Communication'];
const ICON_OPTIONS = ['🆔','✏️','🏦','✅','🏢','📱','📺','🎓','💬','🔑','🛡️','📋','🌐','💳','📊'];

const EMPTY_FORM = { name: '', description: '', icon: '🆔', category: 'NIN', price: '', is_active: true };

export default function AdminServicesPage() {
  const [services, setServices] = useState<Service[]>([]);
  const [loading, setLoading] = useState(true);
  const [formOpen, setFormOpen] = useState(false);
  const [editService, setEditService] = useState<Service | null>(null);
  const [deleteModal, setDeleteModal] = useState<{ open: boolean; id: string; name: string }>({ open: false, id: '', name: '' });
  const [saving, setSaving] = useState(false);
  const [form, setForm] = useState<typeof EMPTY_FORM>(EMPTY_FORM);
  const [errors, setErrors] = useState<{ [k: string]: string }>({});

  const load = useCallback(async () => {
    setLoading(true);
    const { data } = await supabase.from('services').select('*').order('created_at', { ascending: false });
    if (data) setServices(data);
    setLoading(false);
  }, []);

  useEffect(() => { load(); }, [load]);

  function openAdd() {
    setEditService(null);
    setForm(EMPTY_FORM);
    setErrors({});
    setFormOpen(true);
  }

  function openEdit(svc: Service) {
    setEditService(svc);
    setForm({
      name: svc.name,
      description: svc.description || '',
      icon: svc.icon || '🆔',
      category: svc.category || 'NIN',
      price: svc.price?.toString() || '',
      is_active: svc.is_active,
    });
    setErrors({});
    setFormOpen(true);
  }

  function validateForm() {
    const e: { [k: string]: string } = {};
    if (!form.name.trim()) e.name = 'Name is required';
    if (!form.description.trim()) e.description = 'Description is required';
    setErrors(e);
    return Object.keys(e).length === 0;
  }

  async function handleSave() {
    if (!validateForm()) return;
    setSaving(true);

    const payload = {
      name: sanitizeInput(form.name),
      description: sanitizeInput(form.description),
      icon: form.icon,
      category: form.category,
      price: form.price ? parseFloat(form.price) : null,
      is_active: form.is_active,
    };

    if (editService) {
      const { error } = await supabase.from('services').update(payload).eq('id', editService.id);
      if (error) toast.error('Failed to update service');
      else { toast.success('Service updated'); await load(); }
    } else {
      const { error } = await supabase.from('services').insert([payload]);
      if (error) toast.error('Failed to create service');
      else { toast.success('Service created'); await load(); }
    }

    setSaving(false);
    setFormOpen(false);
  }

  async function handleDelete() {
    const { error } = await supabase.from('services').delete().eq('id', deleteModal.id);
    if (error) toast.error('Failed to delete service');
    else { toast.success('Service deleted'); setServices((p) => p.filter((s) => s.id !== deleteModal.id)); }
    setDeleteModal({ open: false, id: '', name: '' });
  }

  async function toggleActive(svc: Service) {
    const { error } = await supabase
      .from('services')
      .update({ is_active: !svc.is_active })
      .eq('id', svc.id);
    if (!error) setServices((p) => p.map((s) => s.id === svc.id ? { ...s, is_active: !svc.is_active } : s));
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-white">Services</h1>
          <p className="text-gray-400 text-sm">{services.length} services configured</p>
        </div>
        <div className="flex gap-3">
          <Button variant="ghost" size="sm" onClick={load} icon={<RefreshCw size={16} />}>Refresh</Button>
          <Button variant="primary" size="sm" onClick={openAdd} icon={<Plus size={16} />}>Add Service</Button>
        </div>
      </div>

      {/* Services Grid */}
      {loading ? (
        <div className="flex justify-center py-16">
          <div className="animate-spin w-8 h-8 border-4 border-gray-600 border-t-cyan-500 rounded-full" />
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {services.map((svc) => (
            <Card key={svc.id} className="flex flex-col gap-3">
              {/* Top Row */}
              <div className="flex items-start gap-3">
                <span className="text-3xl flex-shrink-0">{svc.icon}</span>
                <div className="min-w-0 flex-1">
                  <div className="flex items-center gap-2 flex-wrap">
                    <h3 className="text-white font-semibold">{svc.name}</h3>
                    <Badge label={svc.is_active ? 'Active' : 'Inactive'} variant={svc.is_active ? 'active' : 'inactive'} />
                  </div>
                  <p className="text-gray-400 text-xs mt-0.5">{svc.category}</p>
                </div>
              </div>

              <p className="text-gray-300 text-sm line-clamp-2">{svc.description}</p>

              {svc.price && (
                <p className="text-cyan-400 font-semibold text-sm">₦{svc.price.toLocaleString()}</p>
              )}

              {/* Actions */}
              <div className="flex gap-2 pt-2 border-t border-white/10 mt-auto">
                <button
                  onClick={() => toggleActive(svc)}
                  className="p-1.5 rounded-lg hover:bg-white/5 text-gray-400 hover:text-white transition-smooth"
                  title={svc.is_active ? 'Deactivate' : 'Activate'}
                >
                  {svc.is_active ? <ToggleRight size={18} className="text-green-400" /> : <ToggleLeft size={18} />}
                </button>
                <button
                  onClick={() => openEdit(svc)}
                  className="p-1.5 rounded-lg hover:bg-cyan-500/10 text-cyan-400 transition-smooth"
                  title="Edit"
                >
                  <Pencil size={16} />
                </button>
                <button
                  onClick={() => setDeleteModal({ open: true, id: svc.id, name: svc.name })}
                  className="p-1.5 rounded-lg hover:bg-red-500/10 text-red-400 transition-smooth ml-auto"
                  title="Delete"
                >
                  <Trash2 size={16} />
                </button>
              </div>
            </Card>
          ))}
        </div>
      )}

      {/* Add/Edit Modal */}
      <Modal
        isOpen={formOpen}
        onClose={() => setFormOpen(false)}
        title={editService ? 'Edit Service' : 'Add New Service'}
        size="lg"
      >
        <div className="space-y-4">
          {/* Icon Picker */}
          <div>
            <label className="block text-sm font-medium text-gray-300 mb-2">Icon</label>
            <div className="flex flex-wrap gap-2">
              {ICON_OPTIONS.map((ico) => (
                <button
                  key={ico}
                  type="button"
                  onClick={() => setForm((p) => ({ ...p, icon: ico }))}
                  className={`w-10 h-10 rounded-lg flex items-center justify-center text-xl transition-smooth ${
                    form.icon === ico ? 'bg-cyan-500/30 ring-2 ring-cyan-500' : 'bg-dark-800 hover:bg-dark-700'
                  }`}
                >
                  {ico}
                </button>
              ))}
            </div>
          </div>

          <Input
            label="Service Name"
            value={form.name}
            onChange={(e) => setForm((p) => ({ ...p, name: e.target.value }))}
            error={errors.name}
            placeholder="e.g. NIN Enrollment"
            required
          />

          <Textarea
            label="Description"
            value={form.description}
            onChange={(e) => setForm((p) => ({ ...p, description: e.target.value }))}
            error={errors.description}
            placeholder="Brief description of the service"
            rows={3}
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
              label="Price (₦, optional)"
              type="number"
              value={form.price}
              onChange={(e) => setForm((p) => ({ ...p, price: e.target.value }))}
              placeholder="0.00"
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
            <span className="text-sm text-gray-300">Service is active</span>
          </label>

          <div className="flex gap-3 justify-end pt-2">
            <Button variant="ghost" onClick={() => setFormOpen(false)}>Cancel</Button>
            <Button variant="primary" loading={saving} onClick={handleSave}>
              {editService ? 'Update Service' : 'Create Service'}
            </Button>
          </div>
        </div>
      </Modal>

      {/* Delete Modal */}
      <Modal
        isOpen={deleteModal.open}
        onClose={() => setDeleteModal({ open: false, id: '', name: '' })}
        title="Delete Service"
        size="sm"
      >
        <p className="text-gray-300 mb-6">
          Are you sure you want to delete <span className="text-white font-semibold">{deleteModal.name}</span>?
          This will also delete all related orders.
        </p>
        <div className="flex gap-3 justify-end">
          <Button variant="ghost" onClick={() => setDeleteModal({ open: false, id: '', name: '' })}>Cancel</Button>
          <Button variant="danger" onClick={handleDelete}>Delete Service</Button>
        </div>
      </Modal>
    </div>
  );
}
