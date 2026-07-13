'use client';

import React, { useEffect, useState, useCallback } from 'react';
import { RefreshCw, Mail, Reply } from 'lucide-react';
import { Card } from '@/app/components/ui/Card';
import { Button } from '@/app/components/ui/Button';
import { Badge } from '@/app/components/ui/Badge';
import { Modal } from '@/app/components/ui/Modal';
import { Textarea } from '@/app/components/ui/Input';
import { supabase } from '@/lib/supabase';
import { formatDateTime } from '@/lib/utils';
import toast from 'react-hot-toast';

interface Message {
  id: string;
  name: string;
  email: string;
  subject: string;
  message: string;
  status: 'new' | 'read' | 'responded';
  response?: string;
  created_at: string;
}

const STATUS_TABS = ['all', 'new', 'read', 'responded'];

export default function AdminMessagesPage() {
  const [messages, setMessages] = useState<Message[]>([]);
  const [loading, setLoading] = useState(true);
  const [statusFilter, setStatusFilter] = useState('all');
  const [selected, setSelected] = useState<Message | null>(null);
  const [response, setResponse] = useState('');
  const [saving, setSaving] = useState(false);

  const load = useCallback(async () => {
    setLoading(true);
    let query = supabase
      .from('contact_messages')
      .select('*')
      .order('created_at', { ascending: false });
    if (statusFilter !== 'all') query = query.eq('status', statusFilter);
    const { data } = await query;
    if (data) setMessages(data as Message[]);
    setLoading(false);
  }, [statusFilter]);

  useEffect(() => { load(); }, [load]);

  async function markRead(msg: Message) {
    if (msg.status !== 'new') return;
    await supabase.from('contact_messages').update({ status: 'read' }).eq('id', msg.id);
    setMessages((p) => p.map((m) => m.id === msg.id ? { ...m, status: 'read' } : m));
  }

  async function openMessage(msg: Message) {
    await markRead(msg);
    setSelected(msg);
    setResponse(msg.response || '');
  }

  async function handleRespond() {
    if (!selected || !response.trim()) return;
    setSaving(true);
    const { error } = await supabase
      .from('contact_messages')
      .update({ status: 'responded', response })
      .eq('id', selected.id);

    if (error) {
      toast.error('Failed to save response');
    } else {
      toast.success('Response saved');
      setMessages((p) =>
        p.map((m) => m.id === selected.id ? { ...m, status: 'responded', response } : m)
      );
      setSelected(null);
    }
    setSaving(false);
  }

  const newCount = messages.filter((m) => m.status === 'new').length;

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-white">Messages</h1>
          <p className="text-gray-400 text-sm">
            {messages.length} total messages
            {newCount > 0 && <span className="ml-2 text-cyan-400">{newCount} new</span>}
          </p>
        </div>
        <Button variant="ghost" size="sm" onClick={load} icon={<RefreshCw size={16} />}>Refresh</Button>
      </div>

      {/* Status Filter */}
      <div className="flex gap-2 flex-wrap">
        {STATUS_TABS.map((s) => (
          <button
            key={s}
            onClick={() => setStatusFilter(s)}
            className={`px-4 py-2 rounded-lg text-sm font-medium capitalize transition-smooth ${
              statusFilter === s
                ? 'bg-cyan-500 text-white'
                : 'bg-dark-800 text-gray-400 hover:text-white'
            }`}
          >
            {s}
          </button>
        ))}
      </div>

      {/* Messages List */}
      {loading ? (
        <div className="flex justify-center py-16">
          <div className="animate-spin w-8 h-8 border-4 border-gray-600 border-t-cyan-500 rounded-full" />
        </div>
      ) : messages.length === 0 ? (
        <Card className="text-center py-12">
          <Mail size={40} className="mx-auto text-gray-600 mb-4" />
          <p className="text-gray-400">No messages found</p>
        </Card>
      ) : (
        <div className="space-y-3">
          {messages.map((msg) => (
            <Card
              key={msg.id}
              className={`hover:border-cyan-500/50 cursor-pointer transition-smooth ${
                msg.status === 'new' ? 'border-cyan-500/30' : ''
              }`}
              onClick={() => openMessage(msg)}
            >
              <div className="flex items-start justify-between gap-4">
                <div className="min-w-0 flex-1">
                  <div className="flex items-center gap-2 mb-1 flex-wrap">
                    <p className="text-white font-semibold">{msg.name}</p>
                    {msg.status === 'new' && (
                      <span className="w-2 h-2 bg-cyan-400 rounded-full" />
                    )}
                    <Badge label={msg.status} variant={msg.status as any} />
                  </div>
                  <p className="text-gray-400 text-sm">{msg.email}</p>
                  <p className="text-gray-300 text-sm mt-1 font-medium">{msg.subject}</p>
                  <p className="text-gray-500 text-xs mt-1 line-clamp-2">{msg.message}</p>
                </div>
                <p className="text-gray-500 text-xs flex-shrink-0">{formatDateTime(msg.created_at)}</p>
              </div>
            </Card>
          ))}
        </div>
      )}

      {/* Message Detail Modal */}
      <Modal
        isOpen={!!selected}
        onClose={() => setSelected(null)}
        title="Message Detail"
        size="lg"
      >
        {selected && (
          <div className="space-y-5">
            <div className="grid grid-cols-2 gap-4">
              <div>
                <p className="text-gray-400 text-xs">From</p>
                <p className="text-white font-semibold">{selected.name}</p>
                <p className="text-cyan-400 text-sm">{selected.email}</p>
              </div>
              <div>
                <p className="text-gray-400 text-xs">Received</p>
                <p className="text-white text-sm">{formatDateTime(selected.created_at)}</p>
              </div>
            </div>

            <div>
              <p className="text-gray-400 text-xs mb-1">Subject</p>
              <p className="text-white font-semibold">{selected.subject}</p>
            </div>

            <div>
              <p className="text-gray-400 text-xs mb-1">Message</p>
              <div className="p-4 bg-dark-800/50 rounded-xl text-gray-300 text-sm whitespace-pre-wrap">
                {selected.message}
              </div>
            </div>

            <Textarea
              label="Your Response (optional)"
              value={response}
              onChange={(e) => setResponse(e.target.value)}
              rows={4}
              placeholder="Type your response here…"
            />

            <div className="flex gap-3 justify-end">
              <Button variant="ghost" onClick={() => setSelected(null)}>Close</Button>
              <Button
                variant="primary"
                loading={saving}
                onClick={handleRespond}
                icon={<Reply size={16} />}
              >
                Save Response
              </Button>
            </div>
          </div>
        )}
      </Modal>
    </div>
  );
}
