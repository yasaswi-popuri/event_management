# EventMaster - Premium Event Management System

## 🎉 Project Overview

EventMaster is a comprehensive event management web application that allows users to plan and organize various types of events including birthdays, weddings, corporate events, and more. The platform features a complete booking flow from event selection to catering choices and feedback submission.

## ✨ Features

### 1. **Landing Page** (`index.html`)
- Beautiful hero section with gradient background
- Feature showcase
- Login/Sign up navigation

### 2. **Authentication System**
- **Login Page** (`login.html`) - User authentication
- **Sign Up Page** (`signup.html`) - New user registration
- Form validation and localStorage integration

### 3. **Event Selection** (`home.html`)
- 8 event types to choose from:
  - Birthday Party
  - Wedding
  - Corporate Event
  - Anniversary
  - Graduation Party
  - Baby Shower
  - Engagement
  - Customized Event
- User greeting and cart badge
- Logout functionality

### 4. **Theme Selection** (`themes.html`)
- Dynamic theme loading based on event type
- Multiple pre-designed themes with pricing
- Custom theme option
- Beautiful card-based UI

### 5. **Catering Menu** (`catering.html`)
- 5 cuisine categories:
  - **Indian** (Veg, Non-Veg, Sweets)
  - **Italian**
  - **Chinese** (Veg, Non-Veg)
  - **Continental**
  - **Desserts & Beverages**
- Guest count input with dynamic pricing
- Real-time cost calculation per guest
- Multi-select food items with visual feedback
- 50+ food items with emojis

### 6. **Cart & Summary** (`cart.html`)
- Complete order summary
- Event details display
- Selected theme information
- Catering items breakdown
- Cost calculation:
  - Theme cost
  - Catering cost (per guest)
  - Service charges (10%)
  - GST (18%)
  - **Total amount**
- Important booking information

### 7. **Feedback Form** (`feedback.html`)
- Event date and venue input
- 5-star rating system
- Service quality selection
- Recommendation radio buttons
- Additional comments textarea
- Contact preference selection
- Booking summary sidebar
- Success modal on submission

## 🎨 Design Features

### Styling Highlights
- **Modern gradient backgrounds** throughout
- **Glassmorphism effects** on navigation
- **Smooth animations** (fadeIn, slideUp, hover effects)
- **Card-based layouts** with shadows
- **Responsive design** for mobile devices
- **Color scheme**:
  - Primary: Purple gradient (#667eea to #764ba2)
  - Secondary: Pink (#ec4899)
  - Accent: Orange/Peach gradient
  - Success: Green (#10b981)

### Interactive Elements
- Hover animations on cards
- Transform effects on buttons
- Active state indicators
- Cart badge counter
- Star rating system
- Tab navigation for cuisines
- Modal popups

## 📁 File Structure

```
kk/
├── index.html          # Landing page
├── login.html          # Login page
├── signup.html         # Sign up page
├── home.html           # Event selection page
├── themes.html         # Theme selection page
├── catering.html       # Catering menu page
├── cart.html           # Cart and summary page
├── feedback.html       # Feedback form page
├── catering.js         # Catering functionality
├── styles.css          # Main stylesheet
├── styles2.css         # Additional styles (cart & feedback)
└── README.md           # This file
```

## 🚀 How to Run

1. **Open the project folder** in your browser
2. **Start with** `index.html` to see the landing page
3. **Click "Get Started"** or "Login" to proceed
4. **Sign up** with any details (stored in localStorage)
5. **Select an event type** from the home page
6. **Choose a theme** for your event
7. **Select catering items** from various cuisines
8. **Adjust guest count** to see dynamic pricing
9. **Review your cart** with complete cost breakdown
10. **Submit feedback** to complete the booking

## 💾 Data Storage

The application uses **localStorage** to store:
- User authentication status
- User name and email
- Event cart data (event type, theme, catering items, guest count)
- Feedback submissions

## 🎯 Key Functionalities

### Authentication Flow
```
index.html → login.html/signup.html → home.html
```

### Booking Flow
```
home.html → themes.html → catering.html → cart.html → feedback.html
```

### Cart Management
- Items persist across pages
- Real-time badge updates
- Dynamic cost calculations
- Clear cart on feedback submission

## 🌟 Special Features

1. **Dynamic Pricing**: All food items calculate cost based on guest count
2. **Multi-Category Food Menu**: 50+ items across 5 cuisines
3. **Visual Feedback**: Selected items highlighted with green gradient
4. **Persistent Cart**: Cart data saved in localStorage
5. **Responsive Navigation**: Sticky navbar with cart badge
6. **Success Modal**: Animated confirmation on feedback submission
7. **Form Validation**: Required fields and password matching
8. **Cost Breakdown**: Transparent pricing with taxes and charges

## 🎨 Color Palette

- **Primary Purple**: `#6366f1` - `#764ba2`
- **Secondary Pink**: `#ec4899` - `#f5576c`
- **Accent Peach**: `#fad0c4` - `#ffd1ff`
- **Success Green**: `#10b981`
- **Warning Orange**: `#f59e0b`
- **Text Dark**: `#1e293b`
- **Text Light**: `#64748b`

## 📱 Responsive Design

The application is fully responsive with breakpoints at:
- **Desktop**: > 768px
- **Mobile**: ≤ 768px

Mobile optimizations:
- Single column layouts
- Stacked navigation
- Hidden user greeting
- Full-width cards
- Vertical tabs

## 🔧 Technologies Used

- **HTML5**: Semantic markup
- **CSS3**: Modern styling with gradients, animations, flexbox, grid
- **JavaScript**: Vanilla JS for interactivity
- **Font Awesome 6.4.0**: Icons
- **localStorage API**: Data persistence

## 📝 Notes

- No backend required - fully client-side application
- All data stored in browser localStorage
- Refresh-safe (data persists on page reload)
- No external dependencies except Font Awesome CDN
- Works offline after initial load

## 🎊 Future Enhancements

Potential features to add:
- Backend integration for real bookings
- Payment gateway integration
- Email notifications
- Admin dashboard
- Image uploads for custom themes
- Calendar integration
- Multiple language support
- Print invoice functionality

---

**Created with ❤️ for EventMaster**

*Version 1.0 - October 2024*
