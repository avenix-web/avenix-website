import { cn } from '../../utils/cn';

/**
 * Shared button used across CTAs. Renders as <a> when `href` is provided.
 */
export default function Button({
  children,
  href,
  onClick,
  variant = 'primary',
  className = '',
  icon: Icon,
  type = 'button',
  ...rest
}) {
  const classes = cn(variant === 'primary' ? 'btn-primary' : 'btn-secondary', className);

  const content = (
    <>
      {children}
      {Icon && <Icon className="text-lg transition-transform duration-300 group-hover:translate-x-1" />}
    </>
  );

  if (href) {
    return (
      <a href={href} className={cn(classes, 'group')} {...rest}>
        {content}
      </a>
    );
  }

  return (
    <button type={type} onClick={onClick} className={cn(classes, 'group')} {...rest}>
      {content}
    </button>
  );
}
