'use client';

import React, { useEffect, useState, useCallback } from 'react';
import { RefreshCw, CheckCircle, XCircle, Star, Trash2 } from 'lucide-react';
import { Card } from '@/app/components/ui/Card';
import { Button } from '@/app/components/ui/Button';
import { Badge } from '@/app/components/ui/Badge';
import { Modal } from '@/app/components/ui/Modal';
import { supabase } from '@/lib/supabase';
import { formatDateTime } from '@/lib/utils';
import toast from 'react-hot-toast';
import type { Testimonial } from '@/types';

export default function AdminTestimonialsPage() {
  const [testimonials, setTestimonials] = useState<Testimonial[]>([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState<'all' | 'pending' | 'approved'>('all');
  const [deleteTarget, setDeleteTarget] = useState<Testimonial | null>(null);

  const load = useCallback(async () => {
    setLoading(true);
    let q = supabase.from('testimonials').select('*').order('created_at', { ascending: false });
    if (filter === 'approved') q = q.eq('is_approved', true);
    if (filter === 'pending') q = q.eq('is_approved', false);
    const { data } = await q;
    if (data) setTestimonials(data as Testimonial[]);
    setLoading(false);
  }, [filter]);

  useEffect(() => { load(); }, [load]);

  async function toggleApproval(t: Testimonial) {
    const { error } = await supabase
      .from('testimonials')
      .update({ is_approved: !t.is_approved })
      .eq('id', t.id);

    if (error) {
      toast.error('Failed to update testimonial');
    } else {
      toast.success(t.is_approved ? 'Testimonial hidden' : 'Testimonial approved');
      setTestimonials((p) => p.map((r) => r.id === t.id ? { ...r, is_approved: !t.is_approved } : r));
    }
  }

  async function handleDelete() {
    if (!deleteTarget) return;
    const { error } = await supabase.from('testimonials').delete().eq('id', deleteTarget.id);
    if (error) toast.error('Failed to delete');
    else {
      toast.success('Testimonial deleted');
      setTestimonials((p) => p.filter((t) => t.id !== deleteTarget.id));
    }
    setDeleteTarget(null);
  }

  const pendingCount = testimonials.filter((t) => !t.is_approved).length;

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-white">Testimonials</h1>
          <p className="text-gray-400 text-sm">
            {testimonials.length} total
            {pendingCount > 0 && <span className="ml-2 text-yellow-400">{pendingCount} pending approval</span>}
          </p>
        </div>
        <Button variant="ghost" size="sm" onClick={load} icon={<RefreshCw size={16} />}>Refresh</Button>
      </div>

      {/* Filter Tabs */}
      <div className="flex gap-2">
        {(['all', 'pending', 'approved'] as const).map((f) => (
          <button
            key={f}
            onClick={() => setFilter(f)}
            className={`px-4 py-2 rounded-lg text-sm font-medium capitalize transition-smooth ${
              filter === f ? 'bg-cyan-500 text-white' : 'bg-dark-800 text-gray-400 hover:text-white'
            }`}
          >
            {f}
          </button>
        ))}
      </div>

      {loading ? (
        <div className="flex justify-center py-16">
          <div className="animate-spin w-8 h-8 border-4 border-gray-600 border-t-cyan-500 rounded-full" />
        </div>
      ) : testimonials.length === 0 ? (
        <Card className="text-center py-12">
          <Star size={40} className="mx-auto text-gray-600 mb-4" />
          <p className="text-gray-400">No testimonials found</p>
        </Card>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {testimonials.map((t) => (
            <Card key={t.id} className={!t.is_approved ? 'border-yellow-500/30' : ''}>
              {/* Stars */}
              <div className="flex gap-0.5 mb-3">
                {[...Array(5)].map((_, i) => (
                  <Star
                    key={i}
                    size={14}
                    className={i < t.rating ? 'fill-yellow-400 text-yellow-400' : 'text-gray-600'}
                  />
                ))}
              </div>

              <p className="text-gray-300 text-sm italic mb-4 line-clamp-3">&quot;{t.message}&quot;</p>

              <div className="border-t border-white/10 pt-3">
                <p className="text-white font-semibold text-sm">{t.user_name}</p>
                <p className="text-gray-500 text-xs mb-1">{t.user_email}</p>
                <p className="text-gray-600 text-xs">{formatDateTime(t.created_at)}</p>
              </div>

              <div className="flex gap-2 mt-4 pt-3 border-t border-white/10">
                <Badge
                  label={t.is_approved ? 'Approved' : 'Pending'}
                  variant={t.is_approved ? 'approved' : 'pending'}
                />
                <div className="flex gap-1.5 ml-auto">
                  <button
                    onClick={() => toggleApproval(t)}
                    className={`p-1.5 rounded-lg transition-smooth ${
                      t.is_approved
                        ? 'hover:bg-orange-500/10 text-orange-400'
                        : 'hover:bg-green-500/10 text-green-400'
                    }`}
                    title={t.is_approved ? 'Hide' : 'Approve'}
                  >
                    {t.is_approved ? <XCircle size={16} /> : <CheckCircle size={16} />}
                  </button>
                  <button
                    onClick={() => setDeleteTarget(t)}
                    className="p-1.5 rounded-lg hover:bg-red-500/10 text-red-400 transition-smooth"
                    title="Delete"
                  >
                    <Trash2 size={16} />
                  </button>
                </div>
              </div>
            </Card>
          ))}
        </div>
      )}

      {/* Delete Modal */}
      <Modal isOpen={!!deleteTarget} onClose={() => setDeleteTarget(null)} title="Delete Testimonial" size="sm">
        <p className="text-gray-300 mb-6">Delete this testimonial from {deleteTarget?.user_name}? This cannot be undone.</p>
        <div className="flex gap-3 justify-end">
          <Button variant="ghost" onClick={() => setDeleteTarget(null)}>Cancel</Button>
          <Button variant="danger" onClick={handleDelete}>Delete</Button>
        </div>
      </Modal>
    </div>
  );
}
