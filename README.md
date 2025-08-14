# Spice Haven - Cloud Kitchen Website

A responsive, modern website for an Indian cloud kitchen built with HTML, CSS, Tailwind CSS, and vanilla JavaScript.

## 🌟 Features

### Home Page
- **Hero Section**: Eye-catching tagline with Indian cuisine background image
- **Order Now Button**: Smooth hover animations and scroll-to-menu functionality
- **Search Bar**: Real-time search functionality to filter menu items
- **Menu Grid**: Responsive grid layout showcasing 8 authentic Indian dishes

### Menu Section
- **8 Indian Dishes**: Including Butter Chicken, Biryani, Masala Dosa, and more
- **Interactive Cards**: Hover effects with "View Details" overlay
- **Add to Cart**: One-click functionality to add items to cart
- **Search & Filter**: Search by dish name, description, or category

### Cart Functionality
- **Floating Sidebar**: Right-side cart panel with smooth animations
- **Item Management**: Add, remove, and adjust quantities
- **Total Calculation**: Real-time price updates
- **Local Storage**: Cart persists between page refreshes
- **Checkout Button**: Ready for payment gateway integration

### About Us Page
- **Company Story**: Cloud kitchen concept explanation
- **Team Section**: Meet the chefs with photos and descriptions
- **Statistics**: Impressive numbers (5000+ meals delivered, 4.8 rating)
- **Benefits**: Why cloud kitchen is the future of food delivery

### Contact Us Page
- **Contact Form**: Complete form with validation
- **Form Validation**: JavaScript-powered validation for all required fields
- **Contact Information**: Address, phone, email, and operating hours
- **FAQ Section**: Common questions about services
- **Social Media**: Links to social platforms

### Navigation & Footer
- **Sticky Navigation**: Fixed top bar with smooth scrolling
- **Mobile Responsive**: Hamburger menu for mobile devices
- **Footer Links**: Quick access to all pages and social media
- **Smooth Scrolling**: Animated navigation between sections

### **NEW: Seller Dashboard System**
- **Seller Registration & Login**
  - Registration form with seller name, email, phone, password
  - Login form for existing sellers
  - Password show/hide toggle
  - Form validation (all fields required, password min 6 characters)
  - Local storage for seller data

- **Seller Dashboard**
  - Add new menu items (dish name, price, image URL, category, description, spice level, prep time)
  - Edit existing items with modal form
  - Delete items with confirmation
  - Dashboard statistics (total items, views, orders, ratings)
  - Search and filter functionality for seller's items
  - Real-time updates to main menu

- **Integration Features**
  - Items added by sellers automatically appear in main menu
  - Seamless data flow between dashboard and customer-facing pages
  - Local storage for all data persistence

## 🛠️ Technologies Used

- **HTML5**: Semantic markup and structure
- **CSS3**: Custom animations and hover effects
- **Tailwind CSS**: Utility-first CSS framework for responsive design
- **Vanilla JavaScript**: No frameworks, pure ES6+ JavaScript
- **Font Awesome**: Icons for enhanced UI
- **Local Storage**: Cart persistence
- **Intersection Observer**: Scroll-based animations

## 📁 Project Structure

```
pulse/
├── index.html          # Main homepage with menu and cart
├── about.html          # About us page with company story
├── contact.html        # Contact form and information
├── seller.html         # Seller registration and login page
├── dashboard.html      # Seller dashboard for managing menu items
├── style.css           # Custom CSS animations and effects
├── script.js           # JavaScript functionality
└── README.md           # Project documentation
```

## 🚀 Getting Started

1. **Clone or Download** the project files
2. **Open `index.html`** in your web browser
3. **No build process required** - it's ready to use!

### Prerequisites
- Modern web browser (Chrome, Firefox, Safari, Edge)
- Internet connection (for Tailwind CSS CDN and images)

## 🎨 Design Features

### Responsive Design
- **Mobile-first approach**
- **Grid layouts** that adapt to screen size
- **Flexible navigation** with mobile hamburger menu
- **Touch-friendly** buttons and interactions

### Animations & Effects
- **Smooth transitions** on all interactive elements
- **Hover effects** with scale and shadow changes
- **Cart animations** with slide-in/out effects
- **Loading states** and success notifications
- **Staggered animations** for menu items

### Color Scheme
- **Primary**: Orange (#f97316) - representing Indian spices
- **Secondary**: Gray tones for professional look
- **Accents**: Red gradients for hero sections
- **Accessibility**: High contrast ratios

## 🔧 Customization

### Adding New Menu Items
Edit the `menuData` array in `script.js`:

```javascript
{
    id: 9,
    name: "New Dish Name",
    description: "Description of the dish",
    price: 199,
    image: "image-url.jpg",
    category: "Category",
    spicy: "Spice Level",
    prepTime: "15 min"
}
```

### Changing Colors
Modify Tailwind classes in HTML files or customize in `style.css`:

```css
:root {
    --primary-color: #f97316;
    --secondary-color: #ea580c;
}
```

### Adding New Pages
1. Create new HTML file following the existing structure
2. Update navigation links in all HTML files
3. Add page-specific JavaScript if needed

## 📱 Browser Support

- **Chrome**: 80+
- **Firefox**: 75+
- **Safari**: 13+
- **Edge**: 80+

## 🎯 Key JavaScript Functions

### Cart Management
- `addToCart(item)`: Add items to cart
- `removeFromCart(itemId)`: Remove items from cart
- `updateCartQuantity(itemId, quantity)`: Change item quantities
- `saveCart()` / `loadCart()`: Local storage persistence

### Search Functionality
- `handleSearch(event)`: Real-time search filtering
- `renderMenu()`: Dynamic menu rendering

### Form Validation
- `validateForm()`: Comprehensive form validation
- `showFieldError()`: Display field-specific errors
- `isValidEmail()` / `isValidPhone()`: Input validation

### UI Interactions
- `toggleCart()`: Show/hide cart sidebar
- `showNotification()`: Toast notifications
- `showItemDetails()`: Modal for item information

### **NEW: Seller Dashboard Functions**
- `registerSeller(sellerData)`: Creates new seller accounts
- `loginSeller(email, password)`: Authenticates sellers
- `addSellerItem(itemData)`: Adds new menu items to seller's inventory
- `updateSellerItem(itemId, updatedData)`: Edits existing menu items
- `deleteSellerItem(itemId)`: Removes items from seller's inventory
- `renderMyItems()`: Displays seller's items in dashboard
- `updateDashboardStats()`: Updates dashboard statistics
- `filterMyItems(searchTerm, category)`: Search and filter seller's items

## 🌐 Deployment

### Local Development
- Simply open `index.html` in a browser
- Use a local server for testing (recommended):
  ```bash
  # Using Python
  python -m http.server 8000
  
  # Using Node.js
  npx serve .
  
  # Using PHP
  php -S localhost:8000
  ```

### Web Hosting
- Upload all files to your web server
- Ensure all file paths are correct
- Test functionality after deployment

## 🔒 Security Considerations

- **Form Validation**: Client-side validation for user experience
- **XSS Prevention**: Input sanitization in JavaScript
- **HTTPS**: Use HTTPS in production for secure data transmission

## 📈 Performance Features

- **Lazy Loading**: Images load as needed
- **Efficient DOM**: Minimal DOM manipulation
- **CSS Animations**: Hardware-accelerated transitions
- **Local Storage**: Fast cart operations

## 🎨 Accessibility Features

- **Semantic HTML**: Proper heading hierarchy
- **ARIA Labels**: Screen reader support
- **Keyboard Navigation**: Full keyboard support
- **Focus Management**: Clear focus indicators
- **High Contrast**: Accessible color schemes
- **Reduced Motion**: Respects user preferences

## 🚀 Future Enhancements

- **Payment Gateway Integration**: Real checkout functionality
- **User Authentication**: Login/signup system
- **Order Tracking**: Real-time delivery updates
- **Reviews & Ratings**: Customer feedback system
- **Multi-language Support**: Hindi and other Indian languages
- **PWA Features**: Offline functionality and app-like experience

## 🤝 Contributing

1. Fork the project
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

## 📄 License

This project is open source and available under the [MIT License](LICENSE).

## 📞 Support

For questions or support:
- Email: info@spicehaven.com
- Phone: +91 98765 43210

---

**Built with ❤️ for authentic Indian cuisine delivery**
