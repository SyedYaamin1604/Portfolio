const Cube = ({ className }) => (
  <div className={`cube ${className}`}>
    {[1, 2, 3, 4, 5, 6].map((n) => (
      <i key={n} />
    ))}
  </div>
);

const Hero3D = () => (
  <div className="hero-3d" aria-hidden="true">
    <div className="grid-floor" />
    <Cube className="cube-a" />
    <Cube className="cube-b" />
  </div>
);

export default Hero3D;
