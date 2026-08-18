# 🪑 Modern Furniture E-Commerce Website

A modern, premium, and fully responsive **Furniture E-Commerce Website** built with **React.js, Vite, JavaScript, CSS3, Framer Motion, React Router DOM, React Icons, and Context API**.

The website provides a complete furniture shopping experience with product browsing, filtering, search, product details, cart, wishlist, checkout, authentication UI, blog, FAQ, account dashboard, and responsive layouts.

---

## ✨ Features

### 🏠 Homepage

* Modern hero section
* Furniture collection showcase
* Category showcase
* Featured products
* Best-selling products
* Flash sale section
* Working countdown timer
* Deals of the day
* Promotional banners
* Customer testimonials
* Latest blog posts
* Instagram gallery
* FAQ accordion
* Newsletter subscription
* Premium footer

### 🛍️ Shopping

* Product listing
* Product categories
* Product search
* Product filtering
* Price filtering
* Rating filtering
* Availability filtering
* Product sorting
* Pagination
* Product quick view
* Product details
* Related products

### 🛒 Cart

* Add products to cart
* Remove products
* Increase/decrease quantity
* Automatic subtotal calculation
* Shipping calculation
* Discount calculation
* Total calculation
* LocalStorage persistence

### ❤️ Wishlist

* Add products to wishlist
* Remove products from wishlist
* Add wishlist products to cart
* Wishlist item count
* LocalStorage persistence

### 💳 Checkout

* Customer information
* Shipping address
* Payment method selection
* Credit/Debit Card UI
* PayPal UI
* Cash on Delivery
* Order summary
* Form validation
* Order success page

### 👤 Authentication

* Login
* Register
* Forgot password
* Remember me
* Social login UI
* Account dashboard

### 📦 Account Dashboard

* Profile
* Orders
* Wishlist
* Addresses
* Payment methods
* Account settings
* Logout

### 📝 Blog

* Featured article
* Blog listing
* Blog categories
* Blog search
* Blog details
* Related posts
* Share buttons
* Author information
* Reading time

### 📞 Contact

* Contact form
* Name
* Email
* Phone
* Subject
* Message
* Business information
* Business hours
* Map placeholder

### ❓ FAQ

Categorized FAQ sections:

* Orders
* Shipping
* Returns
* Payments
* Products
* Account

---

## 🎨 Design

The website uses a premium furniture-store visual style inspired by modern e-commerce designs.

### Color Palette

* Dark Forest Green
* Light Cream
* Soft Beige
* White
* Yellow / Gold
* Dark Text
* Subtle Gray Borders

### Design Characteristics

* Premium furniture presentation
* Large typography
* Spacious layouts
* Rounded cards
* Soft shadows
* Smooth hover effects
* Modern buttons
* Responsive grids
* Clean navigation
* Professional e-commerce UI

---

## 🛠️ Technologies Used

| Technology       | Purpose                     |
| ---------------- | --------------------------- |
| React.js         | Frontend framework          |
| Vite             | Development & build tool    |
| JavaScript ES6+  | Application logic           |
| React Router DOM | Routing                     |
| CSS3             | Styling & responsive design |
| Framer Motion    | Animations                  |
| React Icons      | UI icons                    |
| Context API      | Cart & Wishlist state       |
| LocalStorage     | Data persistence            |

---

## 📁 Project Structure

```text
src/
├── assets/
│
├── components/
│   ├── Navbar.jsx
│   ├── Footer.jsx
│   ├── Hero.jsx
│   ├── ProductCard.jsx
│   ├── CategoryCard.jsx
│   ├── ProductGrid.jsx
│   ├── SearchModal.jsx
│   ├── QuickViewModal.jsx
│   ├── CartDrawer.jsx
│   ├── WishlistButton.jsx
│   ├── Rating.jsx
│   ├── Button.jsx
│   ├── Modal.jsx
│   ├── Toast.jsx
│   └── Loader.jsx
│
├── pages/
│   ├── Home.jsx
│   ├── Shop.jsx
│   ├── ProductDetails.jsx
│   ├── Categories.jsx
│   ├── Collections.jsx
│   ├── Cart.jsx
│   ├── Checkout.jsx
│   ├── OrderSuccess.jsx
│   ├── Wishlist.jsx
│   ├── About.jsx
│   ├── Contact.jsx
│   ├── Blog.jsx
│   ├── BlogDetails.jsx
│   ├── FAQ.jsx
│   ├── Login.jsx
│   ├── Register.jsx
│   ├── ForgotPassword.jsx
│   ├── Account.jsx
│   └── NotFound.jsx
│
├── context/
│   ├── CartContext.jsx
│   └── WishlistContext.jsx
│
├── data/
│   ├── products.js
│   ├── categories.js
│   └── blogs.js
│
├── styles/
│   ├── global.css
│   ├── variables.css
│   └── responsive.css
│
├── App.jsx
└── main.jsx
```

---

## 📄 Main Routes

| Route              | Page              |
| ------------------ | ----------------- |
| `/`                | Home              |
| `/shop`            | Shop              |
| `/product/:id`     | Product Details   |
| `/categories`      | Categories        |
| `/collections`     | Collections       |
| `/cart`            | Cart              |
| `/checkout`        | Checkout          |
| `/order-success`   | Order Success     |
| `/wishlist`        | Wishlist          |
| `/about`           | About             |
| `/contact`         | Contact           |
| `/blog`            | Blog              |
| `/blog/:id`        | Blog Details      |
| `/faq`             | FAQ               |
| `/login`           | Login             |
| `/register`        | Register          |
| `/forgot-password` | Forgot Password   |
| `/account`         | Account Dashboard |
| `*`                | 404 Not Found     |

---

## 📦 Product Data

The project includes realistic furniture products from different categories:

* Chairs
* Sofas
* Tables
* Beds
* Lighting
* Office Furniture
* Outdoor Furniture
* Dining Furniture
* Storage Furniture

Each product contains:

```javascript
{
  id,
  name,
  category,
  price,
  oldPrice,
  discount,
  rating,
  reviews,
  image,
  images,
  description,
  colors,
  sizes,
  stock
}
```

---

## ⚡ Getting Started

### 1. Clone the Repository

```bash
git clone YOUR_GITHUB_REPOSITORY_URL
```

### 2. Open the Project

```bash
cd furniture-ecommerce-react
```

### 3. Install Dependencies

```bash
npm install
```

### 4. Start Development Server

```bash
npm run dev
```

The application will run on the local Vite development server.

---

## 🏗️ Build for Production

Create a production build:

```bash
npm run build
```

Preview the production build:

```bash
npm run preview
```

---

## 🔄 Application Functionality

### Cart Flow

```text
Product
   ↓
Add to Cart
   ↓
Cart Context
   ↓
LocalStorage
   ↓
Cart Page
   ↓
Checkout
   ↓
Order Success
```

### Wishlist Flow

```text
Product
   ↓
Wishlist Button
   ↓
Wishlist Context
   ↓
LocalStorage
   ↓
Wishlist Page
```

### Product Flow

```text
Shop
 ↓
Search / Filter / Sort
 ↓
Product Card
 ↓
Quick View OR Product Details
 ↓
Add to Cart / Wishlist
```

---

## 🎬 Animations

Framer Motion is used to provide modern and smooth interactions.

Animations include:

* Page transitions
* Fade-in animations
* Slide animations
* Scroll reveal animations
* Product card hover effects
* Image zoom
* Button hover animations
* Wishlist heart animation
* Cart badge animation
* Quick-view modal animation
* Mobile menu animation
* Toast notifications

Animations are designed to remain subtle and professional.

---

## 📱 Responsive Design

The website is fully responsive and optimized for:

* Desktop
* Laptop
* Tablet
* Mobile

Mobile features include:

* Hamburger menu
* Mobile navigation drawer
* Responsive product grid
* Filter drawer
* Touch-friendly controls
* Responsive checkout
* Responsive cart
* Responsive footer
* Mobile-friendly typography

---

## ♿ Accessibility

The project follows modern accessibility practices:

* Semantic HTML
* Accessible buttons
* Form labels
* Image alt text
* Keyboard navigation
* Focus states
* ARIA labels where required
* Responsive touch targets
* Good color contrast

---

## 🚀 Performance

The application is optimized using:

* Vite
* Reusable React components
* Lazy-loaded images
* React lazy loading where appropriate
* Efficient state management
* CSS transitions
* Minimal unnecessary dependencies
* Responsive image handling

---

## 🔍 SEO

The project includes:

* Page-specific titles
* Meta descriptions
* Semantic HTML
* Proper heading hierarchy
* Image alt attributes
* Clean URLs
* SEO-friendly page structure

---

## 🔔 Notifications

The application provides modern toast notifications for:

* Product added to cart
* Product removed
* Wishlist updated
* Newsletter subscription
* Form submission
* Order completion

---

## 💾 LocalStorage

Cart and wishlist data are persisted using browser LocalStorage.

This allows users to keep their:

* Cart items
* Wishlist items

after refreshing the page.

---

## 🧩 Reusable Components

The application follows a reusable component architecture.

Important reusable components include:

* `Navbar`
* `Footer`
* `ProductCard`
* `CategoryCard`
* `ProductGrid`
* `QuickViewModal`
* `SearchModal`
* `CartDrawer`
* `WishlistButton`
* `Rating`
* `Button`
* `Modal`
* `Toast`
* `Loader`

This structure makes the application easier to maintain and extend.

---

## 🔮 Future Improvements

The project can be extended with:

* Backend API
* Node.js / Express.js
* MongoDB database
* Real user authentication
* JWT authentication
* Real payment gateway
* Stripe integration
* PayPal integration
* Admin dashboard
* Product management
* Order management
* User management
* Inventory management
* Cloud image storage
* Real-time order tracking
* Email notifications
* Customer reviews API

---

## 🌐 Deployment

The application can be deployed on platforms such as:

* Vercel
* Netlify
* GitHub Pages
* Firebase Hosting

For production deployment:

```bash
npm run build
```

Then deploy the generated `dist` folder using your preferred hosting platform.

---

## 📸 Screenshots

Add project screenshots here:

```text
screenshots/
├── home.png
├── shop.png
├── product-details.png
├── cart.png
├── checkout.png
├── wishlist.png
└── mobile.png
```

Example:

```markdown
![Home Page](./screenshots/home.png)
![Shop Page](./screenshots/shop.png)
![Product Details](./screenshots/product-details.png)
```

---

## 👨‍💻 Author

**Muhammad Jawad**

Web Developer | React.js Developer | MERN Stack Developer

### Skills

* React.js
* JavaScript
* HTML5
* CSS3
* Responsive Web Design
* UI/UX
* Git & GitHub
* REST APIs
* Node.js
* MongoDB

---

## 📜 License

This project is created for educational, portfolio, and demonstration purposes.

You are free to modify and customize the project for your own learning and portfolio needs.

---

## ⭐ Support

If you like this project, consider giving it a ⭐ on GitHub.

**Built with ❤️ using React.js**
