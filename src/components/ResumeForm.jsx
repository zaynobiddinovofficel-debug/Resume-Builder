import InputField from './InputField';

const fields = [
  { name: 'firstName', label: 'Ism', required: true },
  { name: 'lastName', label: 'Familiya', required: true },
  { name: 'role', label: 'Kasb / Lavozim', required: true },
  { name: 'phone', label: 'Telefon raqam', required: true, placeholder: '+998 90 000 00 00' },
  { name: 'email', label: 'Email', required: true, type: 'email' },
  { name: 'address', label: 'Manzil' },
  { name: 'linkedin', label: 'LinkedIn' },
  { name: 'github', label: 'GitHub' },
  { name: 'portfolio', label: 'Portfolio' },
  { name: 'about', label: 'O‘zim haqimda', required: true, textarea: true },
  { name: 'education', label: 'Ta’lim', textarea: true },
  { name: 'experience', label: 'Tajriba', textarea: true },
  { name: 'skills', label: 'Ko‘nikmalar (vergul bilan)', textarea: true },
  { name: 'languages', label: 'Tillar (vergul bilan)', textarea: true },
];

const ResumeForm = ({
  formData,
  onChange,
  onBlur,
  errors = {},
  touched = {},
  attempted = false,
  fieldRefs = {},
}) => (
  <div className="card w-full space-y-4 p-5">
    <div className="flex items-center justify-between">
      <div>
        <p className="text-xs uppercase tracking-wide text-slate-500">Form</p>
        <h3 className="text-xl font-bold text-ink">Ma’lumotlarni kiriting</h3>
      </div>
      <span className="rounded-full bg-blue-50 px-3 py-1 text-xs font-semibold text-blue-700">
        Live preview
      </span>
    </div>
    <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
      {fields.map((field) => {
        const showError = attempted || touched[field.name];
        const error = showError ? errors[field.name] : '';
        return (
          <div
            key={field.name}
            className={field.textarea ? 'md:col-span-2' : ''}
          >
            <InputField
              label={field.label}
              name={field.name}
              value={formData[field.name] || ''}
              onChange={(e) => onChange(field.name, e.target.value)}
              onBlur={() => onBlur(field.name)}
              placeholder={field.placeholder}
              required={field.required}
              type={field.type}
              textarea={field.textarea}
              error={error}
              ref={fieldRefs[field.name]}
            />
          </div>
        );
      })}
    </div>
  </div>
);

export default ResumeForm;
