import { useEffect, useMemo, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import Loading from '../components/Loading';
import ResumePreview from '../components/ResumePreview';
import PrintLayout from '../components/PrintLayout';
import { FORM_KEY, TEMPLATE_KEY, loadState } from '../utils/storage';
import { validateForm } from '../utils/validation';
import { defaultForm } from '../data/formFields';
import { templates, defaultTemplateId } from '../data/templates';

const Preview = () => {
  const navigate = useNavigate();
  const [isLoading, setIsLoading] = useState(true);
  const [isPrinting, setIsPrinting] = useState(false);
  const formData = loadState(FORM_KEY, defaultForm);
  const selectedTemplateId = loadState(TEMPLATE_KEY, defaultTemplateId);

  const selectedTemplate = useMemo(
    () => templates.find((tpl) => tpl.id === selectedTemplateId) || templates[0],
    [selectedTemplateId],
  );

  const errors = validateForm(formData);
  const isValid = Object.keys(errors).length === 0;

  useEffect(() => {
    const timer = setTimeout(() => setIsLoading(false), 500);
    return () => clearTimeout(timer);
  }, []);

  const handlePrint = () => {
    if (!isValid) return;
    setIsPrinting(true);
    setTimeout(() => {
      // Puppeteer frontendda ishlamaydi; u Node.js backend muhitida server tarafida PDF yaratadi.
      // Frontend-only loyihada brauzerning window.print() funksiyasi orqali PDF/print qilamiz.
      window.print();
      setIsPrinting(false);
    }, 250);
  };

  if (isLoading) {
    return (
      <div className="section">
        <Loading text="Preview tayyorlanmoqda..." />
      </div>
    );
  }

  return (
    <PrintLayout>
      <div className="no-print mb-4 flex w-full max-w-3xl items-center justify-between px-2">
        <div>
          <p className="text-xs uppercase tracking-wide text-slate-500">Preview / Print</p>
          <h1 className="text-2xl font-bold text-ink">Yakuniy ko‘rinish</h1>
          {!isValid && (
            <p className="text-sm text-red-600">Majburiy maydonlarni to‘ldirish kerak. Builder sahifasiga qayting.</p>
          )}
        </div>
        <div className="flex gap-2">
          <button
            type="button"
            onClick={handlePrint}
            disabled={!isValid || isPrinting}
            className={`btn btn-primary ${(!isValid || isPrinting) ? 'opacity-60 cursor-not-allowed' : ''}`}
          >
            {isPrinting ? 'Print tayyorlanmoqda...' : 'Print / PDF'}
          </button>
          <Link to="/builder" className="btn btn-ghost">
            Tahrirlash
          </Link>
        </div>
      </div>

      {!isValid ? (
        <div className="no-print card w-full max-w-3xl p-4 text-sm text-slate-700">
          <p>Preview bloklandi. Builder sahifasiga qaytib qizil maydonlarni to‘ldiring.</p>
        </div>
      ) : null}

      <ResumePreview data={formData} template={selectedTemplate} />

      <p className="no-print mt-4 w-full max-w-3xl text-center text-sm text-slate-600">
        Print tugmasini bosib, brauzer oynasidan “Save as PDF” ni tanlang. Qo‘shimcha kutubxona talab qilinmaydi.
      </p>
    </PrintLayout>
  );
};

export default Preview;
