# Kōhī - Japanese-Inspired Café Website

A beautiful, minimal, and modern website for a Japanese-inspired café. Features a clean design with smooth animations, responsive layout, and WhatsApp integration.

## Features

- **Responsive Design** - Works perfectly on desktop, tablet, and mobile devices
- **Smooth Animations** - Elegant scroll-reveal effects throughout the site
- **WhatsApp Integration** - Direct contact via WhatsApp with customizable number
- **Reservation Modal** - Interactive reservation form that opens WhatsApp
- **Gallery Section** - Showcase café photos with beautiful image displays
- **Menu Display** - Clean presentation of signature brews, artisan plates, and desserts
- **Reviews Section** - Customer testimonials and ratings
- **Contact Section** - Address, phone, email, and map integration
- **Sticky Navigation** - Header stays visible while scrolling
- **Mobile Menu** - Hamburger menu for mobile devices

## File Structure

```
Cafe/
├── index.html          # Main HTML file
├── style.css           # All styling and design
├── script.js           # JavaScript for interactions and WhatsApp
├── cafe.jpg.png        # Background image
└── README.md           # This file
```

## Customization

### 1. WhatsApp Number
Edit the number in `script.js`:
```javascript
const WHATSAPP_NUMBER = "919342204450";  // Change to your number
```

### 2. Business Name
Change the café name in `script.js`:
```javascript
const BUSINESS_NAME = "Kōhī";  // Change to your café name
```

### 3. Contact Information
Update in `index.html` (around line 400):
- Address
- Phone number
- Email
- Opening hours

### 4. Menu Items
Edit menu items and prices in `index.html` (around line 150-270):
- Signature Brews
- Artisan Plates
- Desserts

### 5. Colors
Modify color scheme in `style.css` (lines 1-12):
```css
:root{
  --bg: #F6F1E9;        /* Background color */
  --ink: #1A1A1A;       /* Text color */
  --gold: #C7A14A;      /* Accent color */
  --espresso: #3B2A26;  /* Dark accent */
}
```

### 6. Images
- **Background**: Replace `cafe.jpg.png` with your image
- **Hero Card**: Line 226 in `style.css`
- **Gallery**: Lines 383-420 in `style.css` - replace Unsplash URLs with your images

### 7. Google Maps
Add your location embed code in `index.html` (around line 425)

## How to Use

1. **Download all files** to a folder
2. **Customize** the content (see above)
3. **Open** `index.html` in a web browser
4. **Deploy** to any web hosting service:
   - GitHub Pages
   - Netlify
   - Vercel
   - Your own server

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)
- Mobile browsers

## Dependencies

None! This is a pure HTML/CSS/JavaScript project with no external dependencies except for:
- Google Fonts (Cormorant Garamond & Poppins)

## License

Free to use and modify for your café or business.

## Credits

- Design & Code: Modern minimal café template
- Images: Unsplash (replace with your own)
- Fonts: Google Fonts

## Support

For questions or customization help, contact via WhatsApp using the number in the website.

---

**Ready to launch your café website!** 🍵☕
