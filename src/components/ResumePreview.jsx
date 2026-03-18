import { templateStyles } from '../data/templates';

const Placeholder = ({ value, placeholder }) => {
  const display = value?.trim() ? value : placeholder;
  const isPlaceholder = !value?.trim();
  return (
    <span className={isPlaceholder ? 'text-slate-400 italic' : 'text-slate-800'}>
      {display}
    </span>
  );
};

const bulletList = (value) => {
  if (!value?.trim()) return ['—'];
  return value
    .split(',')
    .map((item) => item.trim())
    .filter(Boolean);
};

const InfoRow = ({ label, value, placeholder, tone = 'dark' }) => {
  const baseText = tone === 'light' ? 'text-slate-100' : 'text-slate-700';
  const baseLabel = tone === 'light' ? 'text-white' : 'text-slate-800';
  return (
    <p className={`flex gap-1 text-sm ${baseText}`}>
      <span className={`font-semibold ${baseLabel}`}>{label}</span>
      <Placeholder value={value} placeholder={placeholder} />
    </p>
  );
};

const Section = ({ title, accent, className = '', children }) => (
  <section className={className}>
    <h2
      className="text-lg font-bold uppercase tracking-wide"
      style={{ color: accent }}
    >
      {title}
    </h2>
    {children}
  </section>
);

const CasualLayout = ({ data, style }) => (
  <div className={`print-sheet mx-auto w-full max-w-3xl ${style.card}`}>
    <div className="rounded-xl border border-blue-50 bg-[var(--header-bg)] p-5" style={{ '--header-bg': style.headerBg }}>
      <h1 className={style.nameClass}>
        <Placeholder value={`${data.firstName} ${data.lastName}`.trim()} placeholder="Ism Familiya" />
      </h1>
      <p className={style.roleClass}>
        <Placeholder value={data.role} placeholder="Kasb / Lavozim" />
      </p>
    </div>

    <div className="grid gap-3 text-sm text-slate-700 md:grid-cols-2">
      <InfoRow label="Telefon:" value={data.phone} placeholder="+998 90 000 00 00" />
      <InfoRow label="Email:" value={data.email} placeholder="example@email.com" />
      <InfoRow label="Manzil:" value={data.address} placeholder="Shahar, davlat" />
      <InfoRow label="LinkedIn:" value={data.linkedin} placeholder="linkedin.com/in/username" />
      <InfoRow label="GitHub:" value={data.github} placeholder="github.com/username" />
      <InfoRow label="Portfolio:" value={data.portfolio} placeholder="portfolio.com" />
    </div>

    <Section title="O‘zim haqimda" accent={style.accent} className={style.sectionSpacing}>
      <p className="leading-6 text-slate-700">
        <Placeholder value={data.about} placeholder="Qisqa bio. Maqsadlar, kuchli tomonlar va motivatsiya haqida yozing." />
      </p>
    </Section>

    <Section title="Ta’lim" accent={style.accent} className={style.sectionSpacing}>
      <p className="leading-6 text-slate-700">
        <Placeholder value={data.education} placeholder="O‘qish joyi, mutaxassislik, sana va yutuqlar." />
      </p>
    </Section>

    <Section title="Tajriba" accent={style.accent} className={style.sectionSpacing}>
      <p className="leading-6 text-slate-700">
        <Placeholder value={data.experience} placeholder="Ish joylari, vazifalar, loyihalar va natijalar." />
      </p>
    </Section>

    <div className="grid gap-4 md:grid-cols-2">
      <div className="space-y-2">
        <h3 className={style.sectionHeading}>Ko‘nikmalar</h3>
        <ul className={style.listStyle}>
          {bulletList(data.skills).map((item, idx) => (
            <li key={idx}>{item || '—'}</li>
          ))}
        </ul>
      </div>
      <div className="space-y-2">
        <h3 className={style.sectionHeading}>Tillar</h3>
        <ul className={style.listStyle}>
          {bulletList(data.languages).map((item, idx) => (
            <li key={idx}>{item || '—'}</li>
          ))}
        </ul>
      </div>
    </div>
  </div>
);

const ModernLayout = ({ data, style }) => (
  <div className={`print-sheet mx-auto w-full max-w-3xl ${style.card}`}>
    <div
      className="px-8 py-6"
      style={{ background: style.headerBg }}
    >
      <h1 className={style.nameClass}>
        <Placeholder value={`${data.firstName} ${data.lastName}`.trim()} placeholder="Ism Familiya" />
      </h1>
      <p className={`${style.roleClass} mt-1`}>
        <Placeholder value={data.role} placeholder="Kasb / Lavozim" />
      </p>
      <div className="mt-4 grid gap-2 text-sm text-sky-50 md:grid-cols-3">
        <InfoRow label="Telefon:" value={data.phone} placeholder="+998 90 000 00 00" tone="light" />
        <InfoRow label="Email:" value={data.email} placeholder="email@example.com" tone="light" />
        <InfoRow label="Manzil:" value={data.address} placeholder="Shahar, davlat" tone="light" />
      </div>
    </div>

    <div className="grid gap-6 px-8 py-6 md:grid-cols-[1fr_1.4fr]">
      <div className="space-y-5">
        <div className="space-y-2">
          <h3 className={style.sectionHeading}>Kontakt</h3>
          <div className="space-y-1 text-sm text-slate-700">
            <InfoRow label="LinkedIn:" value={data.linkedin} placeholder="linkedin.com/in/username" />
            <InfoRow label="GitHub:" value={data.github} placeholder="github.com/username" />
            <InfoRow label="Portfolio:" value={data.portfolio} placeholder="portfolio.com" />
          </div>
        </div>

        <div className="space-y-2">
          <h3 className={style.sectionHeading}>O‘zim haqimda</h3>
          <p className="text-sm leading-6 text-slate-700">
            <Placeholder value={data.about} placeholder="Qisqa bio va maqsadlar." />
          </p>
        </div>

        <div className="space-y-2">
          <h3 className={style.sectionHeading}>Ko‘nikmalar</h3>
          <ul className={style.listStyle}>
            {bulletList(data.skills).map((item, idx) => (
              <li key={idx}>{item || '—'}</li>
            ))}
          </ul>
        </div>

        <div className="space-y-2">
          <h3 className={style.sectionHeading}>Tillar</h3>
          <ul className={style.listStyle}>
            {bulletList(data.languages).map((item, idx) => (
              <li key={idx}>{item || '—'}</li>
            ))}
          </ul>
        </div>
      </div>

      <div className="space-y-5">
        <div className="space-y-2">
          <h3 className={style.sectionHeading}>Tajriba</h3>
          <p className="text-sm leading-6 text-slate-800">
            <Placeholder value={data.experience} placeholder="Ish joylari, vazifalar va natijalar." />
          </p>
        </div>

        <div className="space-y-2">
          <h3 className={style.sectionHeading}>Ta’lim</h3>
          <p className="text-sm leading-6 text-slate-800">
            <Placeholder value={data.education} placeholder="O‘qish joyi, mutaxassislik, sana." />
          </p>
        </div>
      </div>
    </div>
  </div>
);

const CleanLayout = ({ data, style }) => (
  <div className={`print-sheet mx-auto w-full max-w-3xl ${style.card}`}>
    <div className="flex flex-col gap-1 border-b border-slate-200 pb-4">
      <h1 className={style.nameClass}>
        <Placeholder value={`${data.firstName} ${data.lastName}`.trim()} placeholder="Ism Familiya" />
      </h1>
      <p className={style.roleClass}>
        <Placeholder value={data.role} placeholder="Kasb / Lavozim" />
      </p>
    </div>

    <div className="grid gap-3 text-sm text-slate-800 md:grid-cols-2">
      <InfoRow label="Telefon:" value={data.phone} placeholder="+998 90 000 00 00" />
      <InfoRow label="Email:" value={data.email} placeholder="email@example.com" />
      <InfoRow label="Manzil:" value={data.address} placeholder="Shahar, davlat" />
      <InfoRow label="LinkedIn:" value={data.linkedin} placeholder="linkedin.com/in/username" />
      <InfoRow label="GitHub:" value={data.github} placeholder="github.com/username" />
      <InfoRow label="Portfolio:" value={data.portfolio} placeholder="portfolio.com" />
    </div>

    <div className="space-y-4">
      {[
        { title: 'O‘zim haqimda', value: data.about, placeholder: 'Qisqa bio va motivatsiya.' },
        { title: 'Tajriba', value: data.experience, placeholder: 'Ish joylari, vazifalar, natijalar.' },
        { title: 'Ta’lim', value: data.education, placeholder: 'O‘qish joyi, mutaxassislik, sana.' },
      ].map((block) => (
        <div key={block.title} className={style.sectionSpacing}>
          <div className="flex items-center gap-3">
            <div className="h-px flex-1 bg-slate-200" />
            <span className={style.sectionHeading}>{block.title}</span>
            <div className="h-px flex-1 bg-slate-200" />
          </div>
          <p className="text-sm leading-6 text-slate-800">
            <Placeholder value={block.value} placeholder={block.placeholder} />
          </p>
        </div>
      ))}
    </div>

    <div className="grid gap-4 md:grid-cols-2">
      <div className="space-y-2">
        <h3 className={style.sectionHeading}>Ko‘nikmalar</h3>
        <ul className={style.listStyle}>
          {bulletList(data.skills).map((item, idx) => (
            <li key={idx}>{item || '—'}</li>
          ))}
        </ul>
      </div>
      <div className="space-y-2">
        <h3 className={style.sectionHeading}>Tillar</h3>
        <ul className={style.listStyle}>
          {bulletList(data.languages).map((item, idx) => (
            <li key={idx}>{item || '—'}</li>
          ))}
        </ul>
      </div>
    </div>
  </div>
);

const ResumePreview = ({ data, template }) => {
  const style = templateStyles[template?.id] || templateStyles.casual;

  if (style.layout === 'modern' || style.layout === 'split') {
    return <ModernLayout data={data} style={style} />;
  }

  if (style.layout === 'single-clean') {
    return <CleanLayout data={data} style={style} />;
  }

  return <CasualLayout data={data} style={style} />;
};

export default ResumePreview;
