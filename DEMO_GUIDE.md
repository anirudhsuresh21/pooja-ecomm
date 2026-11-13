# Stakeholder Demonstration Walkthrough Guide — Pooja Bhandar

This step-by-step walkthrough script is designed for presenting the Pooja Bhandar Phase 0 Demo MVP to stakeholders, investors, or design reviewers.

---

## 🎬 10-Minute Presentation Script

### Step 1: Brand Shell & Homepage (2 Minutes)
1. **Open the platform**: Navigate to `http://localhost:3000`.
2. **Point out Brand Identity**:
   - Note the auspicious cream/ivory background (`#FDF8F0`), deep maroon typography (`#6B2737`), saffron CTAs (`#E8640A`), and antique gold highlights (`#C9A84C`).
   - Notice the traditional Om (ॐ) motifs and refined Indian aesthetic.
3. **Announcement Bar**:
   - Point out the top announcement banner cycling festival discounts and customer support contact.
4. **Language Switcher**:
   - Click the language switcher in the header (`हिं | EN`).
   - Notice how navigation links, category headers, section titles, and action buttons immediately translate to Hindi with Devanagari typography.
   - Switch back to English or keep Hindi for the demo.
5. **Hero Carousel**:
   - Swipe or click the carousel arrows to review the 3 promotional slides (Daily Pooja Essentials, Festival Collections, Custom Kit Builder).

---

### Step 2: Search & Product Discovery (2 Minutes)
1. **Search Suggestion Dropdown**:
   - Type `"diya"` or `"brass"` in the top header search bar.
   - Observe the live suggestion dropdown showing matching items with prices and direct links.
2. **Product Catalog (`/products`)**:
   - Click **"Products"** in the navigation bar.
   - Show the 24 authentic items across 8 sacred categories.
3. **Sidebar Filtering**:
   - Select **Category: Brass & Copper Items**. The catalog filters in real-time.
   - Select **Material: Pure Brass**.
   - Select **Price: ₹500 - ₹1,000**.
   - Notice the active filter chips appearing above the grid. Click **"Clear All"** to reset.
4. **Sorting**:
   - Change the sort dropdown to **"Price: Low to High"** or **"Highest Rated"**.

---

### Step 3: Product Detail & Dynamic Recommendations (2 Minutes)
1. **Open a Product**:
   - Click on the **"Brass Deepak Diya (Set of 5)"** or **"Brass Pooja Thali Set"**.
2. **Image Gallery**:
   - Click the secondary thumbnail images to switch the hero display.
   - Click the main image to trigger the zoom detail view.
3. **Pincode Delivery Check**:
   - In the "Check Delivery" box, enter `110001` or `201301` and click **"Check"**.
   - Observe the estimated delivery result with demo delivery calculation.
4. **Frequently Bought Together**:
   - Scroll down to the **"Frequently Bought Together"** section.
   - Observe that the currently viewed Diya dynamically pairs with Cotton Wicks or Ghee.
   - Click **"Add Both to Cart"**. Notice both items are bundled with instant visual confirmation.
5. **Add to Wishlist**:
   - Click the heart icon on the product. Watch the wishlist count badge in the header increment.

---

### Step 4: Custom Pooja Kit Builder (2 Minutes)
1. **Navigate to Kit Builder**:
   - Click **"Pooja Kits"** in the top navigation or click **"Launch Kit Builder"** on the homepage promo.
2. **Select Base Kit**:
   - Choose between **Daily Pooja Kit**, **Diwali Pooja Kit**, or **Satyanarayan Pooja Kit**.
   - Notice the component list and pricing adapt instantly.
3. **Interactive Customization**:
   - In the **Mandatory Items** section, increase the quantity of Desi Cow Ghee or Camphor tablets using the `+` button. Notice the live total price updating in real-time.
   - In the **Optional Add-ons** section, toggle off an item (e.g., Brass Bell). Notice the item is struck through and deducted from the live total.
   - Click **"Save Kit"**. A notification confirms the kit is saved to the browser session.
4. **Add Custom Kit to Cart**:
   - Click **"Add Complete Kit to Cart"**. The entire customized bundle is added with full component specifications.

---

### Step 5: Shopping Cart & Simulated Checkout (1.5 Minutes)
1. **View Shopping Cart (`/cart`)**:
   - Click the Cart icon in the header.
   - Notice the items: the standalone products, the bundled companion, and the customized kit.
   - Expand the custom kit item to see its detailed component breakdown.
2. **Apply Demo Coupon**:
   - In the coupon box, enter `POOJA10` and click **"Apply"**.
   - Notice the 10% demo discount immediately subtracted from the subtotal.
3. **Proceed to Checkout (`/checkout`)**:
   - Click **"Proceed to Checkout"**.
   - Review prefilled customer name, phone, and delivery address.
   - Note the prominent **Phase 0 Demo Mode Disclaimer** stating that no real financial transaction is conducted.
   - Click **"Place Demo Order"**.
4. **Order Confirmation (`/order-confirmation`)**:
   - Observe the generated unique Order ID (e.g., `PB-2026-48291`).
   - Click **"View Order Details"** to open `/account/orders`, showing persistent order history stored in browser storage.

---

### Step 6: Book a Pandit & Admin Control Centre (1.5 Minutes)
1. **Pandit Directory (`/pandits`)**:
   - Click **"Book a Pandit"** in the header.
   - Browse the 6 verified Pandit profiles with languages, years of Vedic experience, and location.
   - Filter by language (e.g., *Sanskrit* or *Hindi*).
2. **Simulated Booking Workflow**:
   - Click **"Book Now"** on **Pt. Ramesh Sharma**.
   - In the booking dialog, select a ceremony (*Satyanarayan Pooja*), choose a date, pick the *Morning* slot, and enter ceremony address.
   - Click **"Confirm Demo Booking"**. Observe the instant confirmation reference and clear demo disclaimer.
3. **Admin Demonstration Dashboard (`/admin`)**:
   - Click **"Admin Demo"** in the footer or navigate to `/admin`.
   - Point out the high-level metrics: Catalog Products, Orders Placed, Sample Gross Revenue, and Low Stock Alerts.
   - Navigate to the **Products** tab. Click the stock status badge on any item to toggle between *In Stock*, *Limited*, and *Out of Stock*.
   - Click **"Add New Product"** to demonstrate quick catalog expansion.
4. **PWA Installation**:
   - Point out that the application is fully installable as an app icon on Android, iOS, or Chrome desktop with offline fallback capabilities (`/offline`).
