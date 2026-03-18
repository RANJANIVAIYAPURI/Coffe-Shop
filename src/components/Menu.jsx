const menuCategories = [
  {
    title: "Signature Coffees",
    items: [
      { name: "Espresso", price: "$3.00", description: "Rich, full-bodied espresso with a creamy crema.", image: "https://picsum.photos/seed/espresso/500/500" },
      { name: "Cappuccino", price: "$4.50", description: "Espresso topped with perfectly frothed milk.", image: "https://picsum.photos/seed/cappuccino/500/500" },
      { name: "Caramel Macchiato", price: "$5.00", description: "Vanilla syrup, steamed milk, espresso, and caramel drizzle.", image: "https://picsum.photos/seed/macchiato/500/500" },
      { name: "Pour Over", price: "$4.00", description: "Single-origin beans brewed to perfection.", image: "https://picsum.photos/seed/pourover/500/500" }
    ]
  },
  {
    title: "Fresh Pastries",
    items: [
      { name: "Butter Croissant", price: "$3.50", description: "Flaky, buttery, and baked fresh daily.", image: "https://picsum.photos/seed/croissant/500/500" },
      { name: "Blueberry Muffin", price: "$3.00", description: "Soft muffin bursting with fresh blueberries.", image: "https://picsum.photos/seed/muffin/500/500" },
      { name: "Chocolate Lemon Tart", price: "$4.50", description: "Zesty lemon filling with a rich chocolate crust.", image: "https://picsum.photos/seed/tart/500/500" },
      { name: "Avocado Toast", price: "$7.00", description: "Sourdough toast topped with fresh avocado and chili flakes.", image: "https://picsum.photos/seed/avocado/500/500" }
    ]
  }
];

export default function Menu() {
  return (
    <section id="menu" className="menu-section">
      <div className="container">
        <div className="section-header text-center gap-2">
          <h2 className="section-title">Our Menu</h2>
          <p className="section-subtitle">Discover your new favorite</p>
        </div>

        {menuCategories.map((category, idx) => (
          <div key={idx} className="menu-category">
            <h3 className="category-title">{category.title}</h3>
            <div className="menu-grid">
              {category.items.map((item, itemIdx) => (
                <div key={itemIdx} className="menu-card fade-in-up stagger-1">
                  <div className="menu-image">
                    <img src={item.image} alt={item.name} />
                  </div>
                  <div className="menu-details">
                    <div className="menu-header">
                      <h4 className="menu-name">{item.name}</h4>
                      <span className="menu-price">{item.price}</span>
                    </div>
                    <p className="menu-desc">{item.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
