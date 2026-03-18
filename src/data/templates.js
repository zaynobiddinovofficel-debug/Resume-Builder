export const templates = [
  {
    id: 'casual',
    name: 'Casual Template',
    accent: '#2563eb',
    muted: '#e0ebff',
    description: 'Oddiy, yumshoq va o‘qilishi oson ko‘rinish.',
  },
  {
    id: 'modern',
    name: 'Modern Template',
    accent: '#0ea5e9',
    muted: '#dbeafe',
    description: 'Ikki ustunli, kuchli struktura va toza bloklar.',
  },
  {
    id: 'clean',
    name: 'Clean Template',
    accent: '#111827',
    muted: '#e5e7eb',
    description: 'Minimal, tartibli, qora-oq professional ko‘rinish.',
  },
];

export const templateStyles = {
  casual: {
    accent: '#2563eb',
    headerBg: '#eef2ff',
    card: 'rounded-2xl bg-white p-8 shadow-soft ring-1 ring-slate-100 space-y-6',
    nameClass: 'text-3xl font-bold text-slate-900',
    roleClass: 'text-lg font-semibold text-slate-700',
    sectionHeading: 'text-sm font-bold uppercase tracking-[0.25em] text-slate-500',
    sectionSpacing: 'space-y-3',
    listStyle: 'list-disc pl-5 space-y-1 text-slate-700',
    layout: 'single',
  },
  modern: {
    accent: '#0ea5e9',
    headerBg: 'linear-gradient(135deg, #0ea5e9, #2563eb)',
    card: 'rounded-xl bg-white shadow-soft border border-slate-200 overflow-hidden',
    nameClass: 'text-3xl font-bold text-white',
    roleClass: 'text-base font-semibold text-sky-50',
    sectionHeading: 'text-xs font-bold uppercase tracking-[0.28em] text-slate-500',
    sectionSpacing: 'space-y-3',
    listStyle: 'list-disc pl-4 space-y-1 text-slate-700',
    layout: 'split',
  },
  clean: {
    accent: '#111827',
    headerBg: '#ffffff',
    card: 'rounded-xl bg-white p-8 border border-slate-200 space-y-5',
    nameClass: 'text-3xl font-semibold text-slate-900',
    roleClass: 'text-base font-medium text-slate-600',
    sectionHeading: 'text-xs font-semibold uppercase tracking-[0.3em] text-slate-500',
    sectionSpacing: 'space-y-2',
    listStyle: 'list-[square] pl-5 space-y-1 text-slate-800',
    layout: 'single-clean',
  },
};

export const defaultTemplateId = templates[0].id;
