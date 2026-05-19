import React from 'react';

const Card = ({ children, flat = false, className = '', ...rest }) => (
  <div className={`${flat ? 'card-flat' : 'card'} ${className}`} {...rest}>
    {children}
  </div>
);

export default Card;
