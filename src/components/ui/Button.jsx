import { Link } from 'react-router-dom';

const VARIANTS = {
  primary: 'bg-primary text-white hover:bg-primary-light border border-primary hover:border-primary-light',
  secondary: 'bg-white text-primary hover:bg-background border border-white',
  outline: 'bg-transparent text-white hover:bg-white/10 border border-white/40',
  'outline-primary': 'bg-transparent text-primary hover:bg-primary/5 border border-primary',
};

export default function Button({
  children,
  to,
  href,
  variant = 'primary',
  className = '',
  ...props
}) {
  const baseClasses =
    'inline-flex items-center justify-center gap-2 rounded-lg px-5 py-2.5 text-[length:var(--text-small)] font-semibold transition-colors cursor-pointer';
  const classes = `${baseClasses} ${VARIANTS[variant] || VARIANTS.primary} ${className}`;

  if (to) {
    return (
      <Link to={to} className={classes} {...props}>
        {children}
      </Link>
    );
  }

  if (href) {
    return (
      <a href={href} className={classes} {...props}>
        {children}
      </a>
    );
  }

  return (
    <button type="button" className={classes} {...props}>
      {children}
    </button>
  );
}
