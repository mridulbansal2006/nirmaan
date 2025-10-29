import { useState } from 'react';
import SplitText from "./SplitText";
import '../stylings/Menu.css';

export const Menu = () => {
  const [selectedCategory, setSelectedCategory] = useState('all');

  const handleAnimationComplete = () => {
    console.log('All letters have animated!');
  };

  const menuItems = [
    {
      id: 1,
      name: 'Classic Burger',
      category: 'mains',
      description: 'Juicy beef patty with fresh lettuce, tomatoes, pickles, and our special sauce',
      price: '₹299',
      image: '/src/images/burger.jpeg',
      isVeg: false,
      spicyLevel: 1
    },
    {
      id: 2,
      name: 'Korean BBQ Bowl',
      category: 'mains',
      description: 'Marinated Korean BBQ with rice, kimchi, and seasonal vegetables',
      price: '₹349',
      image: '/src/images/Gemini_Generated_Image_bjqbw2bjqbw2bjqb.png',
      isVeg: false,
      spicyLevel: 2
    },
    {
      id: 3,
      name: 'Spicy Korean Ramen',
      category: 'appetizers',
      description: 'Authentic Korean ramen with vegetables, egg, and spicy broth',
      price: '₹249',
      image: '/src/images/WhatsApp Image 2025-09-20 at 18.38.47.jpeg',
      isVeg: true,
      spicyLevel: 3
    },
    {
      id: 4,
      name: 'Bibimbap Special',
      category: 'mains',
      description: 'Traditional Korean rice bowl with mixed vegetables and gochujang sauce',
      price: '₹329',
      image: '/src/images/WhatsApp Image 2025-09-20 at 18.39.01.jpeg',
      isVeg: true,
      spicyLevel: 2
    },
    {
      id: 5,
      name: 'Korean Fried Chicken',
      category: 'appetizers',
      description: 'Crispy fried chicken with sweet and spicy Korean glaze',
      price: '₹399',
      image: '/src/images/WhatsApp Image 2025-09-20 at 18.39.39.jpeg',
      isVeg: false,
      spicyLevel: 2
    },
    {
      id: 6,
      name: 'Kimchi Pancake',
      category: 'appetizers',
      description: 'Savory Korean pancake made with fermented kimchi and scallions',
      price: '₹199',
      image: '/src/images/WhatsApp Image 2025-09-20 at 18.38.33.jpeg',
      isVeg: true,
      spicyLevel: 2
    }
  ];

  const categories = [
    { id: 'all', label: 'All Items' },
    { id: 'appetizers', label: 'Appetizers' },
    { id: 'mains', label: 'Main Course' },
  ];

  const filteredItems = selectedCategory === 'all'
    ? menuItems
    : menuItems.filter(item => item.category === selectedCategory);

  const getSpicyIndicator = (level) => {
    return '🌶️'.repeat(level);
  };

  return (
    <div className="menu-container">
      <SplitText
        text="OUR MENU"
        className="menu-title"
        delay={100}
        duration={0.6}
        ease="power3.out"
        splitType="chars"
        from={{ opacity: 0, y: 40 }}
        to={{ opacity: 1, y: 0 }}
        threshold={0.1}
        rootMargin="-100px"
        textAlign="center"
        onLetterAnimationComplete={handleAnimationComplete}
      />

      <p className="menu-subtitle">Discover the authentic taste of Korean cuisine</p>

      <div className="category-filter">
        {categories.map(category => (
          <button
            key={category.id}
            className={`category-btn ${selectedCategory === category.id ? 'active' : ''}`}
            onClick={() => setSelectedCategory(category.id)}
          >
            {category.label}
          </button>
        ))}
      </div>

      <div className="menu-grid">
        {filteredItems.map(item => (
          <div key={item.id} className="menu-card">
            <div className="menu-card-image-wrapper">
              <img src={item.image} alt={item.name} className="menu-card-image" />
              <div className="menu-card-badges">
                <span className={`badge ${item.isVeg ? 'veg' : 'non-veg'}`}>
                  {item.isVeg ? '🌱 Veg' : '🍗 Non-Veg'}
                </span>
                {item.spicyLevel > 0 && (
                  <span className="badge spicy">
                    {getSpicyIndicator(item.spicyLevel)}
                  </span>
                )}
              </div>
            </div>
            <div className="menu-card-content">
              <h3 className="menu-card-title">{item.name}</h3>
              <p className="menu-card-description">{item.description}</p>
              <div className="menu-card-footer">
                <span className="menu-card-price">{item.price}</span>
                <button className="menu-card-btn">Add to Cart</button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
