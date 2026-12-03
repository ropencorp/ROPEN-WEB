/** Sello genérico (no es el logo oficial de las certificaciones de Salesforce). */
export default function CertBadge() {
  return (
    <svg width="38" height="38" viewBox="0 0 38 38" aria-hidden="true" className="flex-none">
      <path
        d="M19 2l4 4 6-1 1 6 5 3-3 5 3 5-5 3-1 6-6-1-4 4-4-4-6 1-1-6-5-3 3-5-3-5 5-3 1-6 6 1z"
        fill="#5b8ab8"
      />
      <path d="M13 19l4 4 8-8" stroke="#fff" strokeWidth="3" fill="none" />
    </svg>
  );
}
