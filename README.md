# Restaurant-Landing-Page


# 🍔 Burger Bliss

A modern, fully responsive, and interactive front-end template for a fast-food restaurant. Built with HTML, CSS, vanilla JavaScript, and Bootstrap 5, it features a dynamic shopping cart, category-based menu filtering, and smooth scroll animations to deliver a premium user experience.

---

## ✨ Features

* **Fully Responsive Design:** Optimized for all devices using Bootstrap 5.
* **Dynamic Shopping Cart:** Add, remove, and adjust quantities of items. Cart data persists using browser `localStorage`.
* **Menu Filtering:** Smooth, animated category filtering (Burgers, Pizza, Chicken, Wraps, etc.) without page reloads.
* **Interactive Forms:** Simulated UI for Reservation, Contact, and Newsletter subscriptions with validation states and success animations.
* **Scroll Animations:** Elements fade and slide into view as the user scrolls, powered by the AOS library.
* **Countdown Timer:** Real-time ticking countdown for limited-time offers.
* **Dynamic Statistics Counters:** Numbers animate from zero to their target values when scrolled into view.
* **Custom Lightbox:** Simple, zero-dependency image preview for the food portfolio section.

---

## 🛠️ Technologies Used

* **HTML5** & **CSS3** (Custom properties, Flexbox, CSS Grid)
* **JavaScript (ES6+)** & **jQuery 3.7.1** (For DOM manipulation and animations)
* **Bootstrap 5.3.3** (Grid system, components, utility classes)
* **Bootstrap Icons 1.11.3** (Scalable vector icons)
* **AOS 2.3.4** (Animate On Scroll library)
* **Google Fonts** (Playfair Display for headings, DM Sans for body text)

---

## 🚀 Getting Started

This is a static web project. No build tools or backend servers are required to run it locally.

### Prerequisites

A modern web browser (Chrome, Firefox, Safari, Edge).

### Installation

1. **Clone the repository:**
```bash
git clone (https://github.com/mohammedshafrin/Restaurant-Landing-Page.git)

```


2. **Navigate to the project directory:**
```bash
cd burger-bliss

```


3. **Run the project:**
Simply open the `index.html` file in your preferred web browser, or use an extension like VS Code Live Server for hot-reloading.

---

## 📁 File Structure

```text
burger-bliss/
│
├── index.html       # The main HTML structure
├── style.css        # All custom styles and CSS variables
├── script.js        # Logic for cart, filters, timers, and animations
└── README.md        # Project documentation

```

---

## 🎨 Customization

To adapt this template for your own restaurant:

1. **Colors & Typography:** Open `style.css` and update the CSS variables inside the `:root` pseudo-class to match your brand palette.
2. **Menu Items:** Update the HTML structure within the `#menuGrid` section in `index.html`. Ensure you maintain the `data-name`, `data-price`, and `data-category` attributes so the cart and filters continue to work.
3. **Images:** Replace the placeholder ThemeWagon image URLs with your own assets.

---

## 📝 License

This project is licensed under the [MIT License](https://opensource.org/licenses/MIT). You are free to use, modify, and distribute this project as you see fit.
