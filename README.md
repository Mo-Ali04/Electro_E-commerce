# Electro E-commerce React App

This is a React Vite conversion of the original Electro HTML e-commerce template, maintaining the same Bootstrap styling and theme.

## Features

- **React 18** with Vite for fast development
- **Bootstrap 5** for responsive design
- **React Bootstrap** components
- **Font Awesome** icons
- **Montserrat** Google Font
- Fully responsive design
- Interactive countdown timer for hot deals
- Product cards with hover effects
- Newsletter subscription
- Modern component-based architecture

## Setup Instructions

### 1. Install Dependencies
```bash
cd electro-react
npm install
```

### 2. Copy Assets
Copy the following images from the original project to `src/assets/`:
- All .png files from `../img/` directory
- product-item*.jpg files from `../img/More Products/` directory

### 3. Start Development Server
```bash
npm run dev
```

### 4. Build for Production
```bash
npm run build
```

## Project Structure

```
src/
├── components/
│   ├── Header.jsx          # Top header and main header with search
│   ├── Navigation.jsx      # Main navigation menu
│   ├── CategoryShop.jsx    # Category shop sections
│   ├── NewProducts.jsx     # New products section with tabs
│   ├── ProductCard.jsx     # Individual product card component
│   ├── HotDeal.jsx         # Hot deal section with countdown
│   ├── TopSelling.jsx      # Top selling products section
│   ├── ProductWidget.jsx   # Small product widget component
│   ├── Newsletter.jsx      # Newsletter subscription section
│   └── Footer.jsx          # Footer with links and payment icons
├── assets/                 # Images and static assets
├── App.jsx                 # Main app component
├── main.jsx               # App entry point
└── index.css              # Custom styles (adapted from original)
```

## Color Scheme

The app maintains the original color scheme:
- **Primary**: #D10024 (Red)
- **Headers**: #2B2D42 (Dark Blue)
- **Body Text**: #333 (Dark Gray)
- **Dark Background**: #15161D, #1E1F29
- **Grey Tones**: #E4E7ED, #FBFBFC, #8D99AE, #B9BABC

## Components Overview

### Header
- Top header with contact info and account link
- Main header with logo, search bar, wishlist, and cart
- Responsive design with mobile menu toggle

### Navigation
- Horizontal navigation menu
- Active state styling
- Smooth hover effects

### Product Components
- **ProductCard**: Full product display with image, details, rating, and actions
- **ProductWidget**: Compact product display for sidebar sections
- Interactive buttons with tooltips
- Star ratings system

### HotDeal
- Live countdown timer
- Responsive circular countdown displays
- Call-to-action button

### Newsletter
- Email subscription form
- Social media links
- Background image support

### Footer
- Multi-column layout with links
- Payment method icons
- Copyright information

## Responsive Design

The app is fully responsive with breakpoints:
- **Desktop**: 992px and above
- **Tablet**: 768px to 991px
- **Mobile**: Below 768px

## Browser Support

- Modern browsers (Chrome, Firefox, Safari, Edge)
- ES6+ features used
- CSS Grid and Flexbox for layouts

## Development Notes

- All components are functional components using React hooks
- Bootstrap classes are used for grid system and utilities
- Custom CSS maintains the original design aesthetic
- Font Awesome icons for consistent iconography
- Hover effects and transitions preserved from original

## Future Enhancements

- Add React Router for multi-page navigation
- Implement state management (Redux/Context API)
- Add shopping cart functionality
- Integrate with a backend API
- Add product filtering and search
- Implement user authentication
