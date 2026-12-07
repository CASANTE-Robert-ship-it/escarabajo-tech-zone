
interface Category {
  id: number;
  title: string;
  description: string;
  image: string;
}

const categories: Category[] = [
  {
    id: 1,
    title: "Computadoras",
    description: "Equipos para trabajar y jugar",
    image:
      "https://images.unsplash.com/photo-1587831990711-23ca6441447b",
  },
  {
    id: 2,
    title: "Componentes PC",
    description: "Potencia y rendimiento",
    image:
      "https://images.unsplash.com/photo-1591488320449-011701bb6704",
  },
  {
    id: 3,
    title: "Periféricos Gamer",
    description: "Teclados, mouse y auriculares",
    image:
      "https://images.unsplash.com/photo-1615663245857-ac93bb7c39e7",
  },
  {
    id: 4,
    title: "Accesorios Tech",
    description: "Todo lo que necesitas",
    image:
      "https://images.unsplash.com/photo-1498049794561-7780e7231661",
  },
];

export default function Categories() {
  return (
    <section className="categories" id="categorias">

      <div className="section-heading">
        <span>EXPLORA NUESTRO UNIVERSO</span>

        <h2>
          Nuestras <strong>Categorías</strong>
        </h2>

        <p>
          Encuentra la tecnología que necesitas para
          llevar tu experiencia al siguiente nivel.
        </p>
      </div>

      <div className="categories-grid">
        {categories.map((category) => (
          <a
            href="#productos"
            className="category-card"
            key={category.id}
          >
            <img
              src={category.image}
              alt={category.title}
              loading="lazy"
            />

            <div className="category-overlay">
              <span>0{category.id}</span>
              <h3>{category.title}</h3>
              <p>{category.description}</p>
              <strong>Explorar categoría →</strong>
            </div>
          </a>
        ))}
      </div>

    </section>
  );
}
