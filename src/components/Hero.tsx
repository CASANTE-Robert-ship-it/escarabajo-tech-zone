
export default function Hero() {
  return (
    <section className="hero" id="inicio">

      <div className="hero-content">
        <span className="hero-tag">
          TECNOLOGÍA • GAMING • INNOVACIÓN
        </span>

        <h1>
          EQUIPA TU MUNDO
          <br />
          <span>SUPERA TUS LÍMITES</span>
        </h1>

        <p>
          Descubre accesorios, componentes tecnológicos
          y experiencias de gaming diseñadas para llevar
          tu rendimiento al siguiente nivel.
        </p>

        <div className="hero-buttons">
          <a href="#productos" className="btn-primary">
            Ver productos →
          </a>

          <a href="#categorias" className="btn-outline">
            Explorar categorías
          </a>
        </div>

        <div className="hero-stats">
          <div>
            <strong>PC</strong>
            <span>Gaming</span>
          </div>

          <div>
            <strong>TECH</strong>
            <span>Componentes</span>
          </div>

          <div>
            <strong>GAME</strong>
            <span>Experiencias</span>
          </div>
        </div>
      </div>

      <div className="hero-image">
        <img
          src="https://images.unsplash.com/photo-1760278041741-085d84aae77b?auto=format&fit=crop&fm=jpg&q=85&w=1600"
          alt="Configuración de escritorio tecnológico y gaming"
          loading="eager"
        />

        <div className="image-glow" />
      </div>

    </section>
  );
}
