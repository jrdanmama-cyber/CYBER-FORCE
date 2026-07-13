'use client';

import React, { useEffect, useState } from 'react';
import { Search, Trash2, Ban, CheckCircle, RefreshCw } from 'lucide-react';
import { Card } from '@/app/components/ui/Card';
import { Button } from '@/app/components/ui/Button';
import { Badge } from '@/app/components/ui/Badge';
import { Modal } from '@/app/components/ui/Modal';
import { supabase } from '@/lib/supabase';
import { formatDateTime, getInitials } from '@/lib/utils';
import toast from 'react-hot-toast';

interface UserRow {
  id: string;
  email: string;
  full_name: string;
  phone_number: string;
  is_verified: boolean;
  created_at: string;
  suspended?: boolean;
}

export default function AdminUsersPage() {
  const [users, setUsers] = useState<UserRow[]>([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [deleteModal, setDeleteModal] = useState<{ open: boolean; userId: string; name: string }>({ open: false, userId: '', name: '' });
  const [actionLoading, setActionLoading] = useState<string | null>(null);

  useEffect(() => { loadUsers(); }, []);

  async function loadUsers() {
    setLoading(true);
    const { data, error } = await supabase
      .from('users')
      .select('*')
      .order('created_at', { ascending: false });

    if (!error && data) setUsers(data);
    setLoading(false);
  }

  async function handleDelete() {
    if (!deleteModal.userId) return;
    try {
      setActionLoading(deleteModal.userId);
      const { error } = await supabase.from('users').delete().eq('id', deleteModal.userId);
      if (error) {
        toast.error('Failed to delete user');
      } else {
        toast.success('User deleted successfully');
        setUsers((prev) => prev.filter((u) => u.id !== deleteModal.userId));
      }
    } finally {
      setActionLoading(null);
      setDeleteModal({ open: false, userId: '', name: '' });
    }
  }

  async function handleSuspend(userId: string, isSuspended: boolean) {
    try {
      setActionLoading(userId);
      // We use is_verified = false as "suspended" flag (you can add a dedicated column)
      const { error } = await supabase
        .from('users')
        .update({ is_verified: isSuspended }) // toggle: unsuspend = set verified back
        .eq('id', userId);

      if (error) {
        toast.error('Failed to update user');
      } else {
        toast.success(isSuspended ? 'User unsuspended' : 'User suspended');
        setUsers((prev) =>
          prev.map((u) => (u.id === userId ? { ...u, is_verified: isSuspended } : u))
        );
      }
    } finally {
      setActionLoading(null);
    }
  }

  const filtered = users.filter(
    (u) =>
      u.full_name?.toLowerCase().includes(search.toLowerCase()) ||
      u.email?.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-white">Users</h1>
          <p className="text-gray-400 text-sm">{users.length} total registered users</p>
        </div>
        <Button variant="ghost" size="sm" onClick={loadUsers} icon={<RefreshCw size={16} />}>
          Refresh
        </Button>
      </div>

      {/* Search */}
      <Card>
        <div className="relative">
          <Search size={18} className="absolute left-3 top-3.5 text-gray-500" />
          <input
            type="text"
            placeholder="Search by name or email…"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="input-primary pl-10 w-full"
          />
        </div>
      </Card>

      {/* Table */}
      <Card>
        {loading ? (
          <div className="flex items-center justify-center py-16">
            <div className="animate-spin w-8 h-8 border-4 border-gray-600 border-t-cyan-500 rounded-full" />
          </div>
        ) : filtered.length === 0 ? (
          <p className="text-gray-400 text-center py-12">No users found</p>
        ) : (
          <div className="overflow-x-auto -mx-6 px-6">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-white/10 text-left">
                  <th className="pb-3 text-gray-400 font-medium">User</th>
                  <th className="pb-3 text-gray-400 font-medium hidden md:table-cell">Phone</th>
                  <th className="pb-3 text-gray-400 font-medium hidden lg:table-cell">Joined</th>
                  <th className="pb-3 text-gray-400 font-medium">Status</th>
                  <th className="pb-3 text-gray-400 font-medium text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/5">
                {filtered.map((user) => (
                  <tr key={user.id} className="hover:bg-white/5 transition-smooth">
                    <td className="py-3 pr-4">
                      <div className="flex items-center gap-3">
                        <div className="w-8 h-8 rounded-full bg-gradient-to-br from-cyan-400 to-cyan-600 flex items-center justify-center flex-shrink-0">
                          <span className="text-white text-xs font-bold">
                            {getInitials(user.full_name || user.email)}
                          </span>
                        </div>
                        <div className="min-w-0">
                          <p className="text-white font-medium truncate">{user.full_name || '—'}</p>
                          <p className="text-gray-500 text-xs truncate">{user.email}</p>
                        </div>
                      </div>
                    </td>
                    <td className="py-3 pr-4 hidden md:table-cell text-gray-300">
                      {user.phone_number || '—'}
                    </td>
                    <td className="py-3 pr-4 hidden lg:table-cell text-gray-400">
                      {formatDateTime(user.created_at)}
                    </td>
                    <td className="py-3 pr-4">
                      <Badge
                        label={user.is_verified ? 'Active' : 'Suspended'}
                        variant={user.is_verified ? 'active' : 'suspended'}
                      />
                    </td>
                    <td className="py-3">
                      <div className="flex items-center justify-end gap-2">
                        <button
                          onClick={() => handleSuspend(user.id, !user.is_verified)}
                          disabled={!!actionLoading}
                          title={user.is_verified ? 'Suspend' : 'Unsuspend'}
                          className="p-1.5 rounded-lg hover:bg-orange-500/10 text-orange-400 transition-smooth disabled:opacity-40"
                        >
                          {user.is_verified ? <Ban size={16} /> : <CheckCircle size={16} />}
                        </button>
                        <button
                          onClick={() =>
                            setDeleteModal({ open: true, userId: user.id, name: user.full_name || user.email })
                          }
                          disabled={!!actionLoading}
                          title="Delete user"
                          className="p-1.5 rounded-lg hover:bg-red-500/10 text-red-400 transition-smooth disabled:opacity-40"
                        >
                          <Trash2 size={16} />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </Card>

      {/* Delete Confirmation Modal */}
      <Modal
        isOpen={deleteModal.open}
        onClose={() => setDeleteModal({ open: false, userId: '', name: '' })}
        title="Delete User"
        size="sm"
      >
        <p className="text-gray-300 mb-6">
          Are you sure you want to permanently delete{' '}
          <span className="text-white font-semibold">{deleteModal.name}</span>? This action cannot be undone.
        </p>
        <div className="flex gap-3 justify-end">
          <Button variant="ghost" onClick={() => setDeleteModal({ open: false, userId: '', name: '' })}>
            Cancel
          </Button>
          <Button
            variant="danger"
            loading={actionLoading === deleteModal.userId}
            onClick={handleDelete}
          >
            Delete User
          </Button>
        </div>
      </Modal>
    </div>
  );
}
