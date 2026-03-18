const safeParse = (value, fallback) => {
  try {
    return value ? JSON.parse(value) : fallback;
  } catch (err) {
    console.warn('Storage parse error', err);
    return fallback;
  }
};

export const loadState = (key, fallback) => {
  if (typeof window === 'undefined') return fallback;
  const raw = localStorage.getItem(key);
  return safeParse(raw, fallback);
};

export const saveState = (key, value) => {
  if (typeof window === 'undefined') return;
  localStorage.setItem(key, JSON.stringify(value));
};

export const FORM_KEY = 'resume_form';
export const TEMPLATE_KEY = 'resume_template';
