import React, { useState } from 'react';

const Input = ({
  label,
  icon,
  type = 'text',
  value,
  onChange,
  placeholder,
  name,
  required = false,
  togglePassword = false,
  as = 'input',
  rows = 3
}) => {
  const [show, setShow] = useState(false);
  const inputType = togglePassword ? (show ? 'text' : 'password') : type;

  return (
    <div className="input-group">
      {label && <label className="input-label">{label}</label>}
      <div className="input-wrap">
        {icon && <i className={`${icon} input-icon`}></i>}
        {as === 'textarea' ? (
          <textarea
            name={name}
            value={value}
            onChange={onChange}
            placeholder={placeholder}
            required={required}
            rows={rows}
          />
        ) : (
          <input
            name={name}
            type={inputType}
            value={value}
            onChange={onChange}
            placeholder={placeholder}
            required={required}
          />
        )}
        {togglePassword && (
          <button
            type="button"
            className="input-suffix"
            onClick={() => setShow((s) => !s)}
            aria-label="toggle password visibility"
          >
            <i className={`fas ${show ? 'fa-eye-slash' : 'fa-eye'}`}></i>
          </button>
        )}
      </div>
    </div>
  );
};

export default Input;
