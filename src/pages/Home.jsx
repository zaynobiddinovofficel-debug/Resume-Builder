import { Link } from 'react-router-dom';

const Home = () => (
  <main className="section flex flex-col gap-10">
    <div className="card shadow-soft overflow-hidden">
      <div className="grid items-center gap-8 bg-gradient-to-br from-white via-white to-blue-50 px-6 py-10 md:grid-cols-2 md:px-10">
        <div className="space-y-5">
          <p className="text-sm font-semibold uppercase tracking-wide text-blue-700">
            Online Resume Builder
          </p>
          <h1 className="text-4xl font-bold leading-tight text-ink">
            Bir nechta bosqichda <span className="text-blue-600">professional</span> resume yarating.
          </h1>
          <p className="text-base leading-7 text-slate-600">
            Tayyor shablonlardan birini tanlang, formani to‘ldiring va natijani real vaqt rejimida ko‘rib boring.
            Resume’ni print qiling yoki PDF sifatida saqlang.
          </p>
          <div className="flex gap-3">
            <Link to="/templates" className="btn btn-primary">
              Yangi Resume Yaratish
            </Link>
            <Link to="/builder" className="btn btn-ghost">
              Builderga o‘tish
            </Link>
          </div>
        </div>
        <div className="relative">
          <div className="absolute -left-6 -top-6 h-20 w-20 rounded-full bg-blue-100 blur-3xl" />
          <div className="absolute -right-4 bottom-4 h-14 w-14 rounded-full bg-sky-100 blur-2xl" />
          <div className="relative rounded-2xl bg-white p-6 shadow-soft ring-1 ring-slate-100">
            <p className="text-xs uppercase tracking-wide text-slate-500">Live Preview</p>
            <div className="mt-3 rounded-xl border border-slate-200 bg-slate-50 p-4">
              <div className="h-2 w-28 rounded-full bg-blue-200" />
              <div className="mt-3 h-2 w-40 rounded-full bg-slate-200" />
              <div className="mt-6 space-y-2">
                <div className="h-2 rounded-full bg-slate-200" />
                <div className="h-2 w-5/6 rounded-full bg-slate-200" />
                <div className="h-2 w-2/3 rounded-full bg-slate-200" />
              </div>
            </div>
            <p className="mt-4 text-sm text-slate-600">
              3 ta shablon, live preview, localStorage saqlash va print-friendly ko‘rinish.
            </p>
          </div>
        </div>
      </div>
    </div>

    <div className="grid gap-4 md:grid-cols-3">
      {[
        { title: 'Live Preview', desc: 'Formdagi o‘zgarishlar darhol resume ko‘rinishida aks etadi.' },
        { title: 'Print / PDF', desc: 'Browser print orqali PDF sifatida yuklab olish mumkin.' },
        { title: 'Saqlanadi', desc: 'Ma’lumotlar localStorage’da saqlanadi, refreshda ham yo‘qolmaydi.' },
      ].map((item) => (
        <div key={item.title} className="card p-5 shadow-soft">
          <h3 className="text-lg font-bold text-ink">{item.title}</h3>
          <p className="mt-2 text-sm leading-6 text-slate-600">{item.desc}</p>
        </div>
      ))}
    </div>
  </main>
);

export default Home;
