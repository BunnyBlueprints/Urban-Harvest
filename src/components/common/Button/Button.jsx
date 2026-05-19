import React from 'react';

const Button = ({
  children,
  variant = 'default',
  icon,
  iconRight,
  block = false,
  type = 'button',
  onClick,
  className = '',
  ...rest
}) => {
  const variantClass =
    variant === 'primary' ? 'btn btn-primary' :
    variant === 'danger' ? 'btn btn-danger' :
    variant === 'ghost' ? 'btn btn-ghost' : 'btn';
  return (
    <button
      type={type}
      onClick={onClick}
      className={`${variantClass} ${block ? 'btn-block' : ''} ${className}`}
      {...rest}
    >
      {icon && <i className={icon}></i>}
      <span>{children}</span>
      {iconRight && <i className={iconRight}></i>}
    </button>
  );
};

export default Button;
