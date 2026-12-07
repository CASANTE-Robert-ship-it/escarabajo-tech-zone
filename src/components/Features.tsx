
interface Feature {
  icon: string;
  title: string;
  description: string;
}

const features: Feature[] = [
  {
    icon: "🚚",
    title: "Envíos a todo el país",
    description: "Recibe tus productos de forma rápida y segura.",
  },
  {
    icon: "🛡️",
    title: "Compra segura",
    description: "Protección y confianza en todas tus compras.",
  },
  {
    icon: "💳",
    title: "Pagos flexibles",
    description: "Diferentes métodos de pago disponibles.",
  },
  {
    icon: "🎧",
    title: "Soporte técnico",
    description: "Atención personalizada para nuestros clientes.",
  },
];

export default function Features() {
  return (
    <section className="features" aria-label="Beneficios de nuestra tienda">
      {features.map((feature) => (
        <article className="feature-card" key={feature.title}>
          <div className="feature-icon">
            {feature.icon}
          </div>

          <div className="feature-content">
            <h3>{feature.title}</h3>
            <p>{feature.description}</p>
          </div>
        </article>
      ))}
    </section>
  );
}
