const messages = {
  firstName: 'Ismingizni kiriting!',
  lastName: 'Familiyangizni kiriting!',
  role: 'Kasb yoki lavozimni kiriting!',
  phone: 'Telefon raqamingizni kiriting!',
  email: 'Email manzilini kiriting!',
  about: 'O‘zingiz haqingizda qisqacha yozing!',
};

const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export const validateForm = (data) => {
  const errors = {};

  Object.entries(messages).forEach(([field, message]) => {
    if (!data[field] || !data[field].trim()) {
      errors[field] = message;
    }
  });

  if (data.email && !emailPattern.test(data.email)) {
    errors.email = 'Email formati noto‘g‘ri!';
  }

  return errors;
};

export const isFormValid = (data) => Object.keys(validateForm(data)).length === 0;
