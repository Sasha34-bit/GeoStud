type GeoStudLogoProps = {
  className?: string;
};

const GeoStudLogo = ({ className = "" }: GeoStudLogoProps) => {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="none" stroke="currentColor" strokeWidth="1.6">
      <path d="M12 2.5c1.8 0 3.5 1.5 3.5 3.5 0 2.6-3.5 6.2-3.5 6.2S8.5 8.6 8.5 6c0-2 1.7-3.5 3.5-3.5Z" stroke="#f0a84b" fill="none" />
      <circle cx="12" cy="6" r="1" fill="#f0a84b" />
      <path d="M3 14l9-4 9 4-9 4-9-4Z" />
      <path d="M7 16v3c0 1.5 3 3 5 3s5-1.5 5-3v-3" />
    </svg>
  );
};

export default GeoStudLogo;
