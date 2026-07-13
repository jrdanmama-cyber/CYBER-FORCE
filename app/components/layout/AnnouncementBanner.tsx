'use client';

import React, { useEffect, useState } from 'react';
import { X, Megaphone } from 'lucide-react';
import { supabase } from '@/lib/supabase';
import type { Announcement } from '@/types';

export function AnnouncementBanner() {
  const [announcements, setAnnouncements] = useState<Announcement[]>([]);
  const [currentIdx, setCurrentIdx] = useState(0);
  const [dismissed, setDismissed] = useState(false);

  useEffect(() => {
    supabase
      .from('announcements')
      .select('*')
      .eq('is_active', true)
      .order('created_at', { ascending: false })
      .limit(3)
      .then(({ data }) => {
        if (data && data.length > 0) setAnnouncements(data as Announcement[]);
      });
  }, []);

  // Rotate announcements every 6 seconds
  useEffect(() => {
    if (announcements.length <= 1) return;
    const timer = setInterval(
      () => setCurrentIdx((i) => (i + 1) % announcements.length),
      6000
    );
    return () => clearInterval(timer);
  }, [announcements.length]);

  if (dismissed || announcements.length === 0) return null;

  const current = announcements[currentIdx];

  return (
    <div className="bg-gradient-to-r from-cyan-500/20 to-cyan-600/10 border-b border-cyan-500/30 py-2 px-4">
      <div className="container-main flex items-center justify-between gap-4">
        <div className="flex items-center gap-2 text-sm text-gray-200 flex-1 min-w-0">
          <Megaphone size={14} className="text-cyan-400 flex-shrink-0" />
          <p className="truncate">
            <span className="text-cyan-400 font-semibold mr-2">{current.title}:</span>
            {current.content}
          </p>
          {announcements.length > 1 && (
            <span className="text-gray-500 flex-shrink-0 text-xs">
              {currentIdx + 1}/{announcements.length}
            </span>
          )}
        </div>
        <button
          onClick={() => setDismissed(true)}
          className="text-gray-400 hover:text-white transition-smooth flex-shrink-0"
          aria-label="Dismiss"
        >
          <X size={16} />
        </button>
      </div>
    </div>
  );
}
