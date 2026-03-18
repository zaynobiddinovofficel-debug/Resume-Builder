import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import TemplateCard from '../components/TemplateCard';
import Loading from '../components/Loading';
import { templates, defaultTemplateId } from '../data/templates';
import { loadState, saveState, TEMPLATE_KEY } from '../utils/storage';

const Templates = () => {
  const navigate = useNavigate();
  const [selected, setSelected] = useState(() => loadState(TEMPLATE_KEY, defaultTemplateId));
  const [isLoading, setIsLoading] = useState(false);

  useEffect(() => {
    saveState(TEMPLATE_KEY, selected);
  }, [selected]);

  const handleSelect = (templateId) => {
    setIsLoading(true);
    setSelected(templateId);
    saveState(TEMPLATE_KEY, templateId);
    // Loading imitates template tayyorlash
    setTimeout(() => {
      setIsLoading(false);
      navigate('/builder');
    }, 650);
  };

  return (
    <main className="section space-y-6">
      <div className="flex flex-col gap-2">
        <p className="text-xs uppercase tracking-wide text-blue-700">Shablon tanlash</p>
        <h1 className="text-3xl font-bold text-ink">Sizga yoqqan ko‘rinishni tanlang</h1>
        <p className="text-sm text-slate-600">
          Har bir template professional ko‘rinishga ega. Tanlaganingiz saqlanadi, keyin builder sahifasiga o‘tasiz.
        </p>
      </div>

      {isLoading ? (
        <Loading text="Resume tayyorlanmoqda..." />
      ) : (
        <div className="grid gap-5 md:grid-cols-3">
          {templates.map((tpl) => (
            <TemplateCard
              key={tpl.id}
              template={tpl}
              isSelected={selected === tpl.id}
              onSelect={handleSelect}
            />
          ))}
        </div>
      )}
    </main>
  );
};

export default Templates;
