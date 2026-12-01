export interface ProjectPreviewImage {
  url: string;
  caption: string;
}

export interface ProjectItem {
  id: number;
  slug: string;
  title: string;
  year: string;
  subtitle: string;
  description: string;
  longDescription: string;
  features: string[];
  image: string;
  previewDomain: string;
  previewImages: ProjectPreviewImage[];
  tags: string[];
  repoUrl: string;
}

export const PROJECTS: ProjectItem[] = [
  {
    id: 1,
    slug: "popmart",
    title: "POP MART",
    year: "2025–2026",
    subtitle: "Web Prototype (popmart.id)",
    description:
      "An e-commerce web prototype inspired by popmart.id (React, Vite, Tailwind CSS), tested directly with POP MART store staff and store managers who praised its engaging design and intuitive flow.",
    longDescription:
      "POP MART Web Prototype is an unofficial reimagined web shopping experience inspired by popmart.id, built with React, Vite, and Tailwind CSS. It brings together two tailored experiences in one unified flow: a mobile-first storefront for Customers (featuring IP character highlights, Blind Box & Figures category filters, wishlists, and a Shopping Bag with promo codes) and a desktop Admin Console for monitoring sales analytics, managing 24+ product series, users, orders, and IP character master data. This prototype was also tested directly with POP MART store staff and store managers, receiving positive feedback on its polished look and engaging user experience.",
    features: [
      "Multi-role Customer & Admin authentication with responsive layouts across mobile and desktop",
      "Customer Mobile Store: Featured Highlights, category filters (Blind Box, Figures, Vinyl Plush), wishlist, and Shopping Bag with promo code support",
      "Admin Overview Dashboard: Revenue & sales trend charts and IP character share distribution (Hirono, Molly, Skullpanda, The Monsters)",
      "Full product catalog management (24+ series), IP character master data, user & collector management, and order & transaction tracking",
    ],
    image: "/assets/projects/popmart/popmart-admin-dashboard.jpg",
    previewDomain: "popmart-store.vercel.app",
    previewImages: [
      {
        url: "/assets/projects/popmart/popmart-login.jpg",
        caption: "Customer Mobile — Multi-Role Login Screen",
      },
      {
        url: "/assets/projects/popmart/popmart-home.jpg",
        caption: "Customer Mobile — Featured Highlights & IP Characters Home",
      },
      {
        url: "/assets/projects/popmart/popmart-catalog.jpg",
        caption: "Customer Mobile — Category Catalog (Blind Box, Figures & Vinyl Plush)",
      },
      {
        url: "/assets/projects/popmart/popmart-cart.png",
        caption: "Customer Mobile — Shopping Bag, Promo Code & Checkout Summary",
      },
      {
        url: "/assets/projects/popmart/popmart-admin-login.jpg",
        caption: "Admin Desktop — POP MART Portal Login",
      },
      {
        url: "/assets/projects/popmart/popmart-admin-dashboard.jpg",
        caption: "Admin Desktop — Overview Dashboard, Sales Trends & IP Character Share",
      },
      {
        url: "/assets/projects/popmart/popmart-admin-products.png",
        caption: "Admin Desktop — Product Catalog & Warehouse Stock Management",
      },
      {
        url: "/assets/projects/popmart/popmart-admin-orders.png",
        caption: "Admin Desktop — Order & Transaction Status Management",
      },
      {
        url: "/assets/projects/popmart/popmart-admin-users.png",
        caption: "Admin Desktop — User & Collector Management",
      },
      {
        url: "/assets/projects/popmart/popmart-admin-ip.png",
        caption: "Admin Desktop — Master Categories & IP Characters",
      },
    ],
    tags: ["React", "Vite", "Tailwind CSS", "Web Prototype"],
    repoUrl: "https://github.com/Mikeee636/POPMART.git",
  },
  {
    id: 2,
    slug: "flexy",
    title: "Flexy",
    year: "2025–2026",
    subtitle: "Footwear Archive & E-Commerce",
    description:
      "A minimalist monochrome sneaker & footwear e-commerce platform featuring an interactive catalog, tiered JWT authentication, and a real-time admin console for inventory and sales analytics.",
    longDescription:
      "Flexy is a curated footwear archive and e-commerce platform blending minimalist monochrome aesthetics with full-scale store operations. Customers can browse sneakers by category, gender, brand, and price range, pick EU sizes in real time, and manage their Shopping Bag with promo coupons. On the operations side, Flexy provides a real-time MongoDB-backed Admin Dashboard Console to monitor revenue metrics, manage products, and track stock per SKU complete with low-stock alert thresholds and inventory audit history.",
    features: [
      "Multi-filter footwear catalog exploration (category, gender, price range, brand) & real-time EU size selection",
      "Interactive Shopping Bag with automatic order summary calculation and promo coupon support",
      "Secure user & member access authentication protected by Tiered JWT sessions",
      "Real-time Admin Dashboard Console for revenue metrics, total orders, and sales trends",
      "SKU-level inventory & stock control with minimum Alert Thresholds & audit history logs",
      "Complete product catalog CRUD (retail pricing, active/inactive store visibility toggles)",
    ],
    image: "/assets/projects/flexy/flexy-card-cover.jpg",
    previewDomain: "flexy-footwear.vercel.app",
    previewImages: [
      {
        url: "/assets/projects/flexy/flexy-cover.png",
        caption: "Hero Landing Page — 'Step Into Your Style' Minimalist Monochrome Aesthetic",
      },
      {
        url: "/assets/projects/flexy/flexy-catalog.png",
        caption: "Full Footwear Catalog with Category, Gender, Price & Brand Filters",
      },
      {
        url: "/assets/projects/flexy/flexy-product.png",
        caption: "Product Detail Page, Multi-Angle Gallery & EU Size Selector",
      },
      {
        url: "/assets/projects/flexy/flexy-cart.png",
        caption: "Shopping Bag, Order Summary & Promo Coupon Support",
      },
      {
        url: "/assets/projects/flexy/flexy-auth.png",
        caption: "Member Access & Login Page with Tiered JWT Protection",
      },
      {
        url: "/assets/projects/flexy/flexy-admin.png",
        caption: "Admin Dashboard Console — Metrics Summary & Sales Analytics",
      },
      {
        url: "/assets/projects/flexy/flexy-stock.png",
        caption: "Inventory & Stock Control — SKU Monitoring, Alert Thresholds & Audit History",
      },
      {
        url: "/assets/projects/flexy/flexy-manage.png",
        caption: "Catalog & Product Management — Manage Products, Pricing & Store Status",
      },
    ],
    tags: ["Next.js", "TypeScript", "Tailwind CSS", "MongoDB", "JWT Auth"],
    repoUrl: "https://github.com/Mikeee636/Flexy.git",
  },
  {
    id: 3,
    slug: "payngo",
    title: "Pay&Go",
    year: "2025–2026",
    subtitle: "Smart POS & Retail System",
    description:
      "A smart Point of Sale (POS) and integrated retail management system featuring live webcam QR/Barcode scanning, multi-payment support, and real-time transaction and stock reporting.",
    longDescription:
      "Pay&Go is a modern Point of Sale (POS) and retail store operations system designed to speed up cashier checkout while simplifying inventory oversight for administrators. It includes real-time QR/Barcode scanning directly via webcam on the cashier screen, automatic 11% VAT and change calculation, support for Cash, QRIS, and Debit payments, as well as product, category, staff, and comprehensive sales reporting.",
    features: [
      "Cashier POS transaction menu with real-time QR/Barcode product scanning via active webcam",
      "Automatic cashier cart with discount calculation, 11% VAT, tendered amount, and instant change",
      "Full payment method support (Cash, QRIS, Debit), Cash Drawer trigger, & receipt printing",
      "Administrator Dashboard Summary tracking Total Revenue, transaction counts, units sold, and top-selling items",
      "Product inventory, barcode, category, stock, and cashier/staff account management",
      "Complete Transaction History with invoice search, payment method filters, and sales reports",
    ],
    image: "/assets/projects/payngo/payngo-card-cover.jpg",
    previewDomain: "payngo-pos.vercel.app",
    previewImages: [
      {
        url: "/assets/projects/payngo/payngo-cover.png",
        caption: "Cashier & Administrator Login — Pay&Go Retail System",
      },
      {
        url: "/assets/projects/payngo/payngo-pos-scanner.png",
        caption: "Cashier Menu (POS) — Cart, Active Webcam QR Scanner & Payment",
      },
      {
        url: "/assets/projects/payngo/payngo-dashboard.png",
        caption: "Admin Summary Dashboard — Revenue, Recent Transactions & Top Products",
      },
      {
        url: "/assets/projects/payngo/payngo-products.png",
        caption: "Manage Products — Inventory Table, Barcodes, Stock & Categories",
      },
      {
        url: "/assets/projects/payngo/payngo-history.png",
        caption: "Transaction History — Customer Purchase Records & Invoice Search",
      },
    ],
    tags: ["Laravel", "PHP", "JavaScript", "Tailwind CSS", "QR/Barcode Scanner"],
    repoUrl: "https://github.com/Mikeee636/Pay-Go.git",
  },
  {
    id: 4,
    slug: "dapute",
    title: "Dapute",
    year: "2025–2026",
    subtitle: "Artisan Bakery & Hampers E-Commerce",
    description:
      "A Forest Brutalist artisan pastry & hampers e-commerce platform with Midtrans Snap payment integration, automated Biteship API shipping calculation, and a store operations dashboard.",
    longDescription:
      "Dapute is a full-stack e-commerce application for a made-to-order artisan pastry & bakery brand handling the entire customer journey in one unified flow—from exploring the signature collection catalog and managing a real-time shopping cart with price-snapshot locking, to automated regular and instant shipping rate calculation via Biteship API and multi-channel online payments through Midtrans Snap. Built on Laravel 13 and Livewire 3 using the Action Pattern architecture (one class per business use case) paired with a Forest Brutalist visual identity, Dapute also provides an operations dashboard for Owners and Logistics Admins including Order Queue management, idempotent webhook processing with database row-locking, and monthly financial report exports to PDF and Excel.",
    features: [
      "Dynamic product catalog & real-time Livewire 3 shopping cart (CartDrawer) with price-snapshot locking",
      "Biteship API checkout integration for automated regular & instant shipping quotes, pickup requests, and live tracking",
      "Multi-channel online payments via Midtrans Snap with signature verification & idempotent webhook processing (lockForUpdate)",
      "Interactive Transaction Ledger (Order History) with Track Package, Order Pulse, delivery confirmation, & order cancellation",
      "RBAC-protected Owner & Admin operations dashboard (Spatie Permission) with Order Queue and monthly PDF/Excel financial exports",
      "Clean Action Pattern architecture (Laravel 13) paired with a bold, high-contrast, responsive Forest Brutalist design system",
    ],
    image: "/assets/projects/dapute/dapute-card-cover.jpg",
    previewDomain: "dapute.com",
    previewImages: [
      {
        url: "/assets/projects/dapute/dapute-cover.png",
        caption: "'Dapute Signature' Collection Catalog & Artisan Hampers Filter",
      },
      {
        url: "/assets/projects/dapute/dapute-orders.png",
        caption: "Transaction Ledger — Order History, Order Pulse & Package Tracking",
      },
      {
        url: "/assets/projects/dapute/dapute-checkout.png",
        caption: "Shipping Details — Biteship Courier Selection, Address & Order Blueprint",
      },
    ],
    tags: [
      "Laravel 13",
      "Livewire 3",
      "Tailwind CSS 4",
      "Supabase (PostgreSQL)",
      "Midtrans Snap",
      "Biteship API",
    ],
    repoUrl: "https://github.com/Llorente14/Dapute.git",
  },
];
