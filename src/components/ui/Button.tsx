import React from 'react';

type ButtonProps = React.ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: 'primary' | 'secondary' | 'light';
};

const styles = {
  primary: 'bg-gyned-blue text-white hover:bg-deep-blue',
  secondary: 'border border-gyned-blue text-gyned-blue bg-white hover:bg-light-blue',
  light: 'bg-white text-deep-blue hover:bg-light-blue',
};

export function Button({ variant = 'primary', className = '', type = 'button', ...props }: ButtonProps) {
  return <button type={type} className={'inline-flex min-h-11 items-center justify-center gap-2 rounded-md px-5 py-3 text-sm font-semibold transition-colors disabled:opacity-50 ' + styles[variant] + ' ' + className} {...props} />;
}
