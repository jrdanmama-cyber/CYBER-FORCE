'use client';

import React, { useEffect, useRef, useState } from 'react';

interface CounterProps {
  end: number;
  duration?: number;
  prefix?: string;
  suffix?: string;
  label: string;
}

function Counter({ end, duration = 2000, prefix = '', suffix = '', label }: CounterProps) {
  const [count, setCount] = useState(0);
  const ref = useRef<HTMLDivElement>(null);
  const started = useRef(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !started.current) {
          started.current = true;
          const startTime = performance.now();

          const animate = (currentTime: number) => {
            const elapsed = currentTime - startTime;
            const progress = Math.min(elapsed / duration, 1);
            const eased = 1 - Math.pow(1 - progress, 3); // ease-out cubic
            setCount(Math.round(eased * end));
            if (progress < 1) requestAnimationFrame(animate);
          };

          requestAnimationFrame(animate);
        }
      },
      { threshold: 0.5 }
    );

    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, [end, duration]);

  return (
    <div ref={ref} className="text-center">
      <p className="text-4xl md:text-5xl font-bold gradient-text">
        {prefix}{count.toLocaleString()}{suffix}
      </p>
      <p className="text-gray-400 text-sm mt-2">{label}</p>
    </div>
  );
}

export function StatsSection() {
  return (
    <section className="section bg-dark-900/30 border-y border-white/10">
      <div className="container-main">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
          <Counter end={10000} suffix="+"  label="Satisfied Customers" />
          <Counter end={99}    suffix="%"  label="Success Rate" />
          <Counter end={10}    prefix=""  suffix="+" label="Services Offered" />
          <Counter end={5}     suffix="★" label="Average Rating" />
        </div>
      </div>
    </section>
  );
}
