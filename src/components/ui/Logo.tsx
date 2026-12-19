interface LogoProps {
  variant?: 'dark' | 'light'
  className?: string
  onClick?: () => void
}

export function Logo({ variant = 'dark', className = '', onClick }: LogoProps) {
  return (
    <a
      href="#home"
      onClick={onClick}
      aria-label="AIVC Global (Food & Exports), home"
      className={`inline-flex shrink-0 items-center transition-opacity hover:opacity-80 ${className}`}
    >
      <img
        src={
          variant === 'light'
            ? '/aivc-logo-light.webp'
            : '/aivc-logo-dark.webp'
        }
        alt="AIVC Global Food & Exports"
        width={variant === 'light' ? 339 : 340}
        height={118}
        className="h-10 w-auto sm:h-11"
      />
    </a>
  )
}
