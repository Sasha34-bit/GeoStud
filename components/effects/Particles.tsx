import dynamic from "next/dynamic";
import { useEffect, useState } from "react";
import type { ISourceOptions } from "@tsparticles/engine";
import { initParticlesEngine } from "@tsparticles/react";
import { loadSlim } from "@tsparticles/slim";

const ParticlesComponent = dynamic(async () => (await import("@tsparticles/react")).Particles, { ssr: false });

const options: ISourceOptions = {
  fullScreen: false,
  particles: {
    number: { value: 40 },
    color: { value: ["#58c4ff", "#9bf6ff"] },
    opacity: { value: 0.3 },
    size: { value: { min: 1, max: 3 } },
    move: { enable: true, speed: 1 },
    links: { enable: true, distance: 120, color: "#ffffff", opacity: 0.05 },
  },
  background: { color: "transparent" },
};

const Particles = () => {
  const [ready, setReady] = useState(false);

  useEffect(() => {
    initParticlesEngine(async (engine) => {
      await loadSlim(engine);
    }).then(() => setReady(true));
  }, []);

  if (!ready) return null;

  return <ParticlesComponent id="hero-particles" options={options} />;
};

export default Particles;
