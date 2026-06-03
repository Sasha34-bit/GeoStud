const Wave = () => (
  <svg className="pointer-events-none absolute inset-x-0 bottom-0" viewBox="0 0 1440 320" preserveAspectRatio="none">
    <path
      fill="url(#waveGradient)"
      fillOpacity="0.35"
      d="M0,128L80,112C160,96,320,64,480,58.7C640,53,800,75,960,112C1120,149,1280,203,1360,229.3L1440,256L1440,0L1360,0C1280,0,1120,0,960,0C800,0,640,0,480,0C320,0,160,0,80,0L0,0Z"
    ></path>
    <defs>
      <linearGradient id="waveGradient" x1="0" x2="1" y1="0" y2="0">
        <stop offset="0%" stopColor="#58c4ff" />
        <stop offset="100%" stopColor="#58c4ff" />
      </linearGradient>
    </defs>
  </svg>
);

export default Wave;
