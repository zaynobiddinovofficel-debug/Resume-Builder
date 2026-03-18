import React from 'react';

const InputField = React.forwardRef(
  (
    {
      label,
      name,
      value,
      onChange,
      onBlur,
      placeholder = '',
      required = false,
      type = 'text',
      textarea = false,
      error,
    },
    ref,
  ) => {
    const commonProps = {
      name,
      id: name,
      value,
      onChange,
      onBlur,
      placeholder,
      ref,
      className: 'input',
    };

    return (
      <div className="flex flex-col gap-1">
        <label htmlFor={name} className="label">
          {label}
          {required ? <span className="text-red-500 ml-1">*</span> : null}
        </label>
        {textarea ? (
          <textarea rows={4} {...commonProps} />
        ) : (
          <input type={type} {...commonProps} />
        )}
        {error ? <p className="text-sm text-red-600">{error}</p> : null}
      </div>
    );
  },
);

InputField.displayName = 'InputField';

export default InputField;
