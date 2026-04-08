const menuItems = [
  {
    img: "https://images.unsplash.com/photo-1604382354936-07c5d9983bd3?w=500&q=80",
    title: "Chicken Parm",
    price: "$9",
    desc: "Fresh house-made mozzarella blend with house tomato sauce."
  },
  {
    img: "https://images.unsplash.com/photo-1574071318508-1cdbab80d002?w=500&q=80",
    title: "Chicken Alfredo",
    price: "$9",
    desc: "House alfredo sauce, chicken, house-made mozzarella blend."
  },
  {
    img: "https://images.unsplash.com/photo-1565299507177-b0ac66763828?w=500&q=80",
    title: "Spaghetti & Meatballs",
    price: "$9",
    desc: "Classic thin crust full of house sauce and fresh toppings."
  },
  {
    img: "https://images.unsplash.com/photo-1513104890138-7c749659a591?w=500&q=80",
    title: "Baked Mac & Cheese",
    price: "$9",
    desc: "Three cheeses custom sauce, fresh toppings daily."
  }
]

export default function MenuSection() {
  return (
    <section className="section menu-section">
      <div className="section-title">Our Menu</div>
      <div className="menu-grid">
        {menuItems.map((item, index) => (
          <div key={index} className="menu-card">
            <img src={item.img} alt={item.title}/>
            <div className="menu-card-body">
              <div className="menu-card-header">
                <h3>{item.title}</h3>
                <span className="price-badge">{item.price}</span>
              </div>
              <p>{item.desc}</p>
            </div>
          </div>
        ))}
      </div>
      <div className="menu-center">
        <button className="btn-orange">View Our Complete Menu</button>
      </div>
    </section>
  )
}