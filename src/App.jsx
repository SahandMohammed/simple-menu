import './App.css'

const menuData = {
  appetizers: [
    {
      id: 1,
      title: 'Classic Bruschetta',
      description: 'Toasted bread with tomatoes, garlic, and basil',
      price: 8.99,
      image: 'https://via.placeholder.com/300x200/FF6B6B/FFFFFF?text=Bruschetta'
    },
    {
      id: 2,
      title: 'Crispy Spring Rolls',
      description: 'Vegetables wrapped in crispy pastry',
      price: 6.99,
      image: 'https://via.placeholder.com/300x200/4ECDC4/FFFFFF?text=Spring+Rolls'
    },
    {
      id: 3,
      title: 'Garlic Bread',
      description: 'Fresh baked bread with garlic butter',
      price: 5.99,
      image: 'https://via.placeholder.com/300x200/FFE66D/333333?text=Garlic+Bread'
    }
  ],
  mains: [
    {
      id: 4,
      title: 'Grilled Salmon',
      description: 'Fresh salmon with lemon butter sauce',
      price: 24.99,
      image: 'https://via.placeholder.com/300x200/95E1D3/333333?text=Grilled+Salmon'
    },
    {
      id: 5,
      title: 'Ribeye Steak',
      description: '12oz premium ribeye with roasted vegetables',
      price: 32.99,
      image: 'https://via.placeholder.com/300x200/F38181/FFFFFF?text=Ribeye+Steak'
    },
    {
      id: 6,
      title: 'Pasta Carbonara',
      description: 'Creamy pasta with bacon and parmesan',
      price: 18.99,
      image: 'https://via.placeholder.com/300x200/AA96DA/FFFFFF?text=Pasta+Carbonara'
    }
  ],
  desserts: [
    {
      id: 7,
      title: 'Tiramisu',
      description: 'Classic Italian coffee-flavored dessert',
      price: 7.99,
      image: 'https://via.placeholder.com/300x200/FCBAD3/333333?text=Tiramisu'
    },
    {
      id: 8,
      title: 'New York Cheesecake',
      description: 'Creamy cheesecake with berry compote',
      price: 8.99,
      image: 'https://via.placeholder.com/300x200/A8E6CF/333333?text=Cheesecake'
    },
    {
      id: 9,
      title: 'Chocolate Lava Cake',
      description: 'Warm chocolate cake with molten center',
      price: 9.99,
      image: 'https://via.placeholder.com/300x200/FFD3B6/333333?text=Chocolate+Lava'
    }
  ],
  beverages: [
    {
      id: 10,
      title: 'Fresh Orange Juice',
      description: 'Freshly squeezed orange juice',
      price: 4.99,
      image: 'https://via.placeholder.com/300x200/667BC6/FFFFFF?text=Fresh+Juice'
    },
    {
      id: 11,
      title: 'Iced Coffee',
      description: 'Cold brew coffee with ice',
      price: 3.99,
      image: 'https://via.placeholder.com/300x200/DA7297/FFFFFF?text=Iced+Coffee'
    },
    {
      id: 12,
      title: 'Berry Smoothie',
      description: 'Mixed berries with yogurt',
      price: 5.99,
      image: 'https://via.placeholder.com/300x200/8FD14F/FFFFFF?text=Smoothie'
    }
  ]
};

function MenuItem({ item }) {
  return (
    <div className="menu-item">
      <img src={item.image} alt={item.title} />
      <div className="item-info">
        <h3>{item.title}</h3>
        <p className="description">{item.description}</p>
        <span className="price">${item.price.toFixed(2)}</span>
      </div>
    </div>
  );
}

function MenuCategory({ title, items }) {
  return (
    <section className="menu-category">
      <h2>{title}</h2>
      <div className="menu-grid">
        {items.map(item => (
          <MenuItem key={item.id} item={item} />
        ))}
      </div>
    </section>
  );
}

function App() {
  return (
    <div className="container">
      <header>
        <h1>Our Menu</h1>
        <p className="subtitle">Fresh & Delicious</p>
      </header>

      <MenuCategory title="Appetizers" items={menuData.appetizers} />
      <MenuCategory title="Main Courses" items={menuData.mains} />
      <MenuCategory title="Desserts" items={menuData.desserts} />
      <MenuCategory title="Beverages" items={menuData.beverages} />
    </div>
  );
}

export default App
