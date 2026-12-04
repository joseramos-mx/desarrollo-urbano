type Props = { className?: string };

/** Escudo genérico provisional. Reemplazar por el escudo oficial del municipio. */
export default function Escudo({ className }: Props) {
  return (
    <svg viewBox="0 0 44 52" aria-hidden="true" className={className}>
      <path
        d="M22 2 L41 8 V26 C41 38 32 46 22 50 C12 46 3 38 3 26 V8 Z"
        fill="#0a4fa0"
        stroke="#6e9bd8"
        strokeWidth="2"
      />
      <path
        d="M12 34 L18 20 L23 28 L27 22 L33 34 Z"
        fill="none"
        stroke="#cfe0f5"
        strokeWidth="2"
        strokeLinejoin="round"
      />
      <path d="M12 38 H33" stroke="#cfe0f5" strokeWidth="1.5" />
    </svg>
  );
}
