'use client';

import React, { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { CheckCircle, ChevronDown } from 'lucide-react';
import { Card } from '@/app/components/ui/Card';
import { Button } from '@/app/components/ui/Button';
import { Textarea } from '@/app/components/ui/Input';
import { supabase } from '@/lib/supabase';
import { classNames } from '@/lib/utils';
import toast from 'react-hot-toast';
import type { Service } from '@/types';

export default function RequestServicePage() {
  const router = useRouter();
  const [services, setServices] = useState<Service[]>([]);
  const [selected, setSelected] = useState<Service | null>(null);
  const [description, setDescription] = useState('');
  const [descError, setDescError] = useState('');
  const [step, setStep] = useState<1 | 2 | 3>(1);
  const [submitting, setSubmitting] = useState(false);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState('all');

  useEffect(() => {
    supabase.from('services').select('*').eq('is_active', true).order('category').then(({ data }) => {
      if (data) setServices(data);
      setLoading(false);
    });
  }, []);

  const categories = ['all', ...Array.from(new Set(services.map((s) => s.category).filter(Boolean)))];
  const filtered = filter === 'all' ? services : services.filter((s) => s.category === filter);

  async function handleSubmit() {
    if (!description.trim() || description.trim().length < 20) {
      setDescError('Please provide more detail (at least 20 characters).');
      return;
    }
    const { data: authData } = await supabase.auth.getUser();
    if (!authData.user) { toast.error('Please login first.'); router.push('/login'); return; }

    setSubmitting(true);
    const { error } = await supabase.from('orders').insert([{
      user_id: authData.user.id,
      service_id: selected!.id,
      description: description.trim(),
      status: 'pending',
    }]);

    if (error) {
      toast.error('Failed to submit. Please try again.');
    } else {
      setStep(3);
      toast.success('Request submitted successfully!');
    }
    setSubmitting(false);
  }

  if (loading) return (
    <div className="flex items-center justify-center h-64">
      <div className="animate-spin w-8 h-8 border-4 border-gray-600 border-t-cyan-500 rounded-full" />
    </div>
  );

  if (step === 3) return (
    <div className="max-w-lg mx-auto text-center py-10 space-y-6">
      <div className="inline-flex p-5 rounded-full bg-green-500/20">
        <CheckCircle size={56} className="text-green-400" />
      </div>
      <div>
        <h2 className="text-3xl font-bold text-white mb-2">Request Submitted!</h2>
        <p className="text-gray-400">
          Your request for <span className="text-cyan-400 font-semibold">{selected?.name}</span> has been received.
          Our team will contact you soon via WhatsApp or email.
        </p>
      </div>
      <div className="glass rounded-2xl p-5 text-left space-y-2">
        <p className="text-gray-400 text-sm"><span className="text-white font-medium">Service:</span> {selected?.name}</p>
        <p className="text-gray-400 text-sm"><span className="text-white font-medium">Status:</span> <span className="text-yellow-400">Pending Review</span></p>
        <p className="text-gray-400 text-sm">
          <span className="text-white font-medium">WhatsApp:</span>{' '}
          <a href="https://wa.me/2349165262509" target="_blank" rel="noreferrer" className="text-cyan-400 hover:underline">09165262509</a>
        </p>
      </div>
      <div className="flex gap-3 justify-center">
        <Button variant="secondary" onClick={() => { setStep(1); setSelected(null); setDescription(''); }}>
          New Request
        </Button>
        <Button variant="primary" onClick={() => router.push('/dashboard/orders')}>
          Track Order
        </Button>
      </div>
    </div>
  );

  return (
    <div className="max-w-3xl space-y-6">
      {/* Step indicator */}
      <div className="flex items-center gap-3 mb-2">
        {[{ n: 1, label: 'Pick Service' }, { n: 2, label: 'Details' }].map(({ n, label }, i) => (
          <React.Fragment key={n}>
            <div className="flex items-center gap-2">
              <div className={classNames('w-7 h-7 rounded-full flex items-center justify-center text-sm font-bold transition-smooth',
                step >= n ? 'bg-cyan-500 text-white' : 'bg-dark-700 text-gray-500')}>
                {n}
              </div>
              <span className={classNames('text-sm hidden sm:block', step >= n ? 'text-white' : 'text-gray-500')}>{label}</span>
            </div>
            {i === 0 && <div className={classNames('flex-1 h-px', step > 1 ? 'bg-cyan-500' : 'bg-dark-700')} />}
          </React.Fragment>
        ))}
      </div>

      {step === 1 && (
        <div className="space-y-5">
          <div>
            <h1 className="text-2xl font-bold text-white">Select a Service</h1>
            <p className="text-gray-400 text-sm">Choose the service you need help with.</p>
          </div>
          <div className="flex gap-2 flex-wrap">
            {categories.map((cat) => (
              <button key={cat} onClick={() => setFilter(cat)}
                className={`px-3 py-1.5 rounded-lg text-xs font-medium capitalize transition-smooth ${
                  filter === cat ? 'bg-cyan-500 text-white' : 'bg-dark-800 text-gray-400 hover:text-white'}`}>
                {cat}
              </button>
            ))}
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {filtered.map((svc) => (
              <button key={svc.id} onClick={() => { setSelected(svc); setStep(2); window.scrollTo({ top: 0, behavior: 'smooth' }); }}
                className="glass p-4 rounded-xl text-left hover:border-cyan-500/50 hover:shadow-glow transition-smooth group">
                <div className="flex items-start gap-3">
                  <span className="text-3xl">{svc.icon}</span>
                  <div className="flex-1 min-w-0">
                    <p className="text-white font-semibold group-hover:text-cyan-400 transition-smooth">{svc.name}</p>
                    <p className="text-gray-400 text-xs mt-0.5 line-clamp-2">{svc.description}</p>
                    {svc.price && <p className="text-cyan-400 text-xs font-semibold mt-1">N{svc.price.toLocaleString()}</p>}
                  </div>
                  <ChevronDown size={16} className="text-gray-600 group-hover:text-cyan-400 -rotate-90 flex-shrink-0 mt-1" />
                </div>
              </button>
            ))}
          </div>
        </div>
      )}

      {step === 2 && selected && (
        <div className="space-y-5">
          <button onClick={() => setStep(1)} className="text-sm text-gray-400 hover:text-cyan-400 transition-smooth">
            Back to services
          </button>
          <div>
            <h1 className="text-2xl font-bold text-white">Describe Your Request</h1>
            <p className="text-gray-400 text-sm">Provide details so we can process your request accurately.</p>
          </div>
          <div className="glass rounded-xl p-4 flex items-center gap-4 border border-cyan-500/30">
            <span className="text-4xl">{selected.icon}</span>
            <div>
              <p className="text-white font-semibold">{selected.name}</p>
              <p className="text-gray-400 text-sm">{selected.description}</p>
            </div>
          </div>
          {(selected.category === 'NIN' || selected.category === 'BVN') && (
            <Card className="text-sm space-y-1.5">
              <p className="text-cyan-400 font-semibold mb-2">What to include in your request:</p>
              {selected.category === 'NIN' && <>
                <p className="text-gray-400">• Full legal name as on your ID</p>
                <p className="text-gray-400">• Date of birth (DD/MM/YYYY)</p>
                <p className="text-gray-400">• Phone number linked to NIN</p>
                <p className="text-gray-400">• For corrections: existing NIN + what to fix</p>
              </>}
              {selected.category === 'BVN' && <>
                <p className="text-gray-400">• Full name as on your bank account</p>
                <p className="text-gray-400">• Bank name and account number</p>
                <p className="text-gray-400">• Phone number linked to BVN</p>
              </>}
            </Card>
          )}
          <Textarea
            label="Request Details"
            value={description}
            onChange={(e) => { setDescription(e.target.value); setDescError(''); }}
            error={descError}
            rows={6}
            placeholder={`Describe your request clearly.\n\nExample: "I need NIN enrollment. Name: Amina Mohammed, DOB: 15/03/1990, Phone: 08012345678."`}
            required
          />
          <div className="flex gap-3">
            <Button variant="secondary" onClick={() => setStep(1)} className="flex-1">Back</Button>
            <Button variant="primary" onClick={handleSubmit} loading={submitting} className="flex-1">
              Submit Request
            </Button>
          </div>
          <p className="text-gray-500 text-xs text-center">
            We will contact you via WhatsApp (09165262509) or email after review.
          </p>
        </div>
      )}
    </div>
  );
}
