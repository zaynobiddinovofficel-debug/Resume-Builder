import { templateStyles } from '../data/templates';

const TemplateCard = ({ template, isSelected, onSelect }) => {
  return (
    <div className="card flex flex-col gap-4 p-4 shadow-soft">
      <MiniPreview templateId={template.id} />
      <div className="flex flex-col gap-2">
        <div className="flex items-center justify-between">
          <h3 className="text-lg font-bold text-ink">{template.name}</h3>
          {isSelected ? (
            <span className="rounded-full bg-green-100 px-3 py-1 text-xs font-semibold text-green-700">
              Tanlangan
            </span>
          ) : null}
        </div>
        <p className="text-sm text-slate-600 leading-6">{template.description}</p>
      </div>
      <button
        onClick={() => onSelect(template.id)}
        className="btn btn-primary w-full"
        type="button"
        aria-label={`${template.name} tanlash`}
      >
        {isSelected ? 'Qayta tanlash' : 'Tanlash'}
      </button>
    </div>
  );
};

export default TemplateCard;

const MiniPreview = ({ templateId }) => {
  const style = templateStyles[templateId];

  if (templateId === 'modern') {
    return (
      <div className="overflow-hidden rounded-lg border border-slate-200 shadow-sm">
        <div className="h-12 bg-gradient-to-r from-sky-500 to-blue-600 px-3 py-2 text-xs font-semibold text-white">
          Modern Header
        </div>
        <div className="grid grid-cols-[1fr_1.3fr] gap-2 p-3">
          <div className="space-y-2 text-[10px] text-slate-600">
            <div className="h-2 w-24 rounded bg-slate-200" />
            <div className="h-2 w-20 rounded bg-slate-200" />
            <div className="h-2 w-16 rounded bg-slate-200" />
            <div className="h-2 w-14 rounded bg-slate-200" />
          </div>
          <div className="space-y-2 text-[10px] text-slate-600">
            <div className="h-2 w-28 rounded bg-slate-200" />
            <div className="h-2 w-32 rounded bg-slate-200" />
            <div className="h-2 w-24 rounded bg-slate-200" />
          </div>
        </div>
      </div>
    );
  }

  if (templateId === 'clean') {
    return (
      <div className="rounded-lg border border-slate-200 bg-white p-3 shadow-sm">
        <div className="mb-2 h-3 w-24 rounded bg-slate-800" />
        <div className="mb-3 h-2 w-14 rounded bg-slate-400" />
        <div className="space-y-2 text-[10px] text-slate-700">
          <div className="h-px w-full bg-slate-200" />
          <div className="h-2 w-5/6 rounded bg-slate-200" />
          <div className="h-px w-full bg-slate-200" />
          <div className="h-2 w-2/3 rounded bg-slate-200" />
        </div>
      </div>
    );
  }

  // casual default
  return (
    <div className="rounded-lg bg-white p-3 shadow-soft ring-1 ring-slate-100">
      <div className="rounded-md bg-blue-50 p-2 text-[10px] font-semibold text-blue-700">Casual Header</div>
      <div className="mt-2 grid grid-cols-2 gap-2 text-[10px] text-slate-700">
        <div className="h-2 rounded bg-slate-200" />
        <div className="h-2 rounded bg-slate-200" />
        <div className="col-span-2 h-2 rounded bg-slate-200" />
      </div>
      <div className="mt-2 h-2 w-16 rounded bg-slate-200" />
    </div>
  );
};
