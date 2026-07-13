'use client';

import React, { useState, useEffect } from 'react';
import { Star, ChevronLeft, ChevronRight } from 'lucide-react';
import { Card } from '@/app/components/ui/Card';
import { getInitials } from '@/lib/utils';
import type { Testimonial } from '@/types';

interface Props {
  testimonials: Testimonial[];
}

export function TestimonialsCarousel({ testimonials }: Props) {
  const [idx, setIdx] = useState(0);
  const total = testimonials.length;

  // Auto-advance every 5 s
  useEffect(() => {
    if (total <= 1) return;
    const timer = setInterval(() => setIdx((i) => (i + 1) % total), 5000);
    return () => clearInterval(timer);
  }, [total]);

  if (total === 0) return null;

  const prev = () => setIdx((i) => (i - 1 + total) % total);
  const next = () => setIdx((i) => (i + 1) % total);

  // Show 3 on desktop, 1 on mobile
  const visible = testimonials.slice(idx, idx + 3).concat(
    testimonials.slice(0, Math.max(0, idx + 3 - total))
  );

  return (
    <section className="section">
      <div className="container-main">
        <div className="text-center mb-12">
          <h2 className="text-4xl md:text-5xl font-bold mb-4">What Our Clients Say</h2>
          <p className="text-gray-400 text-lg max-w-2xl mx-auto">
            Real experiences from real customers
          </p>
        </div>

        <div className="relative">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {visible.map((t, i) => (
              <Card key={`${t.id}-${i}`} className="flex flex-col">
                {/* Stars */}
                <div className="flex gap-1 mb-4">
                  {[...Array(5)].map((_, si) => (
                    <Star
                      key={si}
                      size={16}
                      className={si < t.rating ? 'fill-yellow-400 text-yellow-400' : 'text-gray-600'}
                    />
                  ))}
                </div>

                <p className="text-gray-300 italic flex-grow mb-4 text-sm leading-relaxed">
                  &quot;{t.message}&quot;
                </p>

                <div className="flex items-center gap-3 pt-4 border-t border-white/10">
                  <div className="w-9 h-9 rounded-full bg-gradient-to-br from-cyan-400 to-cyan-600 flex items-center justify-center flex-shrink-0">
                    <span className="text-white text-xs font-bold">{getInitials(t.user_name)}</span>
                  </div>
                  <div>
                    <p className="text-white font-semibold text-sm">{t.user_name}</p>
                    <p className="text-gray-500 text-xs">{t.user_email}</p>
                  </div>
                </div>
              </Card>
            ))}
          </div>

          {/* Navigation */}
          {total > 3 && (
            <div className="flex justify-center gap-3 mt-8">
              <button
                onClick={prev}
                className="p-2 rounded-full bg-dark-800 border border-white/10 text-gray-400 hover:text-white hover:border-cyan-500/50 transition-smooth"
              >
                <ChevronLeft size={20} />
              </button>

              {/* Dots */}
              <div className="flex items-center gap-2">
                {testimonials.map((_, i) => (
                  <button
                    key={i}
                    onClick={() => setIdx(i)}
                    className={`w-2 h-2 rounded-full transition-smooth ${
                      i === idx % total ? 'bg-cyan-500 w-4' : 'bg-dark-600'
                    }`}
                  />
                ))}
              </div>

              <button
                onClick={next}
                className="p-2 rounded-full bg-dark-800 border border-white/10 text-gray-400 hover:text-white hover:border-cyan-500/50 transition-smooth"
              >
                <ChevronRight size={20} />
              </button>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
