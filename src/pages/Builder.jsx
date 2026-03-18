import { useEffect, useMemo, useRef, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import ResumeForm from '../components/ResumeForm';
import ResumePreview from '../components/ResumePreview';
import { templates, defaultTemplateId } from '../data/templates';
import { defaultForm } from '../data/formFields';
import { FORM_KEY, TEMPLATE_KEY, loadState, saveState } from '../utils/storage';
import { validateForm } from '../utils/validation';

const Builder = () => {
  const navigate = useNavigate();

  const [formData, setFormData] = useState(() => loadState(FORM_KEY, defaultForm));
  const [touched, setTouched] = useState({});
  const [attempted, setAttempted] = useState(false);
  const [errors, setErrors] = useState({});

  const selectedTemplateId = loadState(TEMPLATE_KEY, defaultTemplateId);
  const selectedTemplate = useMemo(
    () => templates.find((tpl) => tpl.id === selectedTemplateId) || templates[0],
    [selectedTemplateId],
  );

  const fieldRefs = useRef(
    Object.keys(defaultForm).reduce((acc, key) => {
      acc[key] = acc[key] || { current: null };
      return acc;
    }, {}),
  ).current;

  useEffect(() => {
    const validation = validateForm(formData);
    setErrors(validation);
    saveState(FORM_KEY, formData);
  }, [formData]);

  const focusFirstError = (validation) => {
    const firstKey = Object.keys(validation)[0];
    if (firstKey && fieldRefs[firstKey]?.current) {
      fieldRefs[firstKey].current.focus();
    }
  };

  const handleChange = (name, value) => {
    setTouched((prev) => ({ ...prev, [name]: true }));
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleBlur = (name) => {
    setTouched((prev) => ({ ...prev, [name]: true }));
  };

  const handlePreview = () => {
    const validation = validateForm(formData);
    setErrors(validation);
    setAttempted(true);
    if (Object.keys(validation).length) {
      focusFirstError(validation);
      return;
    }
    navigate('/preview');
  };

  const isValid = Object.keys(errors).length === 0;

  return (
    <main className="section space-y-6">
      <div className="flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
        <div>
          <p className="text-xs uppercase tracking-wide text-blue-700">Builder</p>
          <h1 className="text-3xl font-bold text-ink">Ma’lumotlarni to‘ldiring</h1>
          <p className="text-sm text-slate-600">
            Tanlangan template: <span className="font-semibold text-ink">{selectedTemplate.name}</span>. Ma’lumotlar localStorage’da saqlanadi.
          </p>
        </div>
        <div className="flex gap-3">
          <Link to="/templates" className="btn btn-ghost">
            Template almashtirish
          </Link>
          <button type="button" onClick={handlePreview} className="btn btn-primary">
            Saqlash va Preview
          </button>
        </div>
      </div>

      <div className="grid gap-6 lg:grid-cols-2 lg:items-start">
        <ResumeForm
          formData={formData}
          onChange={handleChange}
          onBlur={handleBlur}
          errors={errors}
          touched={touched}
          attempted={attempted}
          fieldRefs={fieldRefs}
        />
        <div className="card w-full space-y-4 p-5 self-start overflow-visible">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-xs uppercase tracking-wide text-slate-500">Preview</p>
              <h3 className="text-xl font-bold text-ink">Real vaqt rejimidagi ko‘rinish</h3>
            </div>
            <span className="rounded-full bg-slate-100 px-3 py-1 text-xs font-semibold text-slate-700">
              A4 format
            </span>
          </div>
          <ResumePreview data={formData} template={selectedTemplate} />
          {attempted && !isValid && (
            <p className="text-sm text-red-600">
              Majburiy maydonlarni to‘ldiring. Birinchi xato maydonga fokus beriladi.
            </p>
          )}
        </div>
      </div>
    </main>
  );
};

export default Builder;
