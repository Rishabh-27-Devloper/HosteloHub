# HosteloHub

**HosteloHub** is a full-stack hostel discovery, room booking, and property management platform designed for students and hostel administrators. It combines a service-layered Python (Flask + SQLite) backend with a dual frontend architecture: server-rendered Admin & Student web portals and a dedicated React Single Page Application (`hostelo-student-web`).

---

## 🏗️ System Architecture

```text
HosteloHub/
├── backend/                              # Python Flask server, SQLite DB, services & Jinja2 portals
│   ├── instance/
│   │   └── main_base.db                  # Pre-configured SQLite database
│   ├── routes/
│   │   ├── admin.py                      # Admin panel controllers (hostels, bookings, analytics)
│   │   └── user.py                       # Student controllers (auth, booking, wallet, referrals)
│   ├── services/
│   │   ├── admin_dashboard.py            # Administrative metrics, revenue & management logic
│   │   ├── public_dashboard.py           # Public landing page & featured hostel queries
│   │   └── user_service.py               # Booking workflows, wallet ledger, referrals & wishlists
│   ├── static/
│   │   ├── assets/                       # Brand logos (Logo.jpeg, logo_orange.png)
│   │   ├── css/                          # Modular stylesheets (main.css, home.css, style.css)
│   │   ├── hostels/                      # Uploaded & seeded hostel photo galleries by ID
│   │   └── user_script.js                # Client-side UI interactivity for student views
│   ├── templates/
│   │   ├── admin/                        # 10 Admin Jinja2 templates (dashboard, analytics, etc.)
│   │   └── user/                         # 18 Student Jinja2 templates (hostels, wallet, etc.)
│   ├── extentions.py                     # Flask extension initializations (SQLAlchemy, etc.)
│   ├── main.py                           # Application entry point & blueprint registration
│   ├── models.py                         # Relational ORM models
│   └── seed_data.py                      # Database seeding script for initial hostel & user data
│
└── frontend/
    └── hostelo-student-web/              # React SPA for student hostel browsing & booking
        ├── public/                       # Static assets, icons & PWA manifest.json
        └── src/
            ├── services/
            │   ├── api.js                # Base HTTP client & backend URL configuration
            │   ├── get.service.js        # Reusable GET request abstraction
            │   ├── hostel.service.js     # Hostel catalog & detail API methods
            │   ├── landing.service.js    # Landing page & featured listings API methods
            │   └── static.js             # Static media path helpers & constants
            ├── App.js                    # Core React application & routing
            ├── index.css                 # Application-wide styling
            └── index.js                  # React DOM entry point
```
# ✨ Core Features
## 🎓 Student Experience (user portal & hostelo-student-web)
 * Hostel Discovery & Filtering: Browse verified hostels with multi-image galleries (hostels.html, hostel-detail.html) and save properties to a personal Wishlist (wishlist.html).
 * End-to-End Booking Management: Book hostel accommodations (booking.html) and track current or past reservations (bookings.html).
 * Digital Wallet & Referrals: Integrated Wallet (wallet.html) for managing balances/transactions alongside a Referral System (referral.html) for student rewards.
 * Onboarding & Profile Controls: Account authentication (login.html), step-by-step profile completion (complete-profile.html), profile view (profile.html), and account settings (settings.html).

## 🛡️ Admin Management Portal (admin portal)
 * Executive Dashboard & Analytics: Real-time platform overview (dashboard.html) and deep-dive performance/occupancy metrics (analytics.html).
 * Hostel Inventory & Media Management: Full CRUD workflows (hostels.html, hostel-form.html, hostel-detail.html) with multi-image upload support stored under static/hostels/<hostel_id>/.
 * Bookings, Students & Moderation: Manage incoming student reservations (bookings.html), inspect registered student records (students.html), moderate property reviews (reviews.html), and configure global platform settings (settings.html).

## 🛠️ Tech Stack
| Layer | Technologies |
|---|---|
| Backend Framework | Python 3 (3.13), Flask |
| Database & ORM | SQLite (instance/main_base.db), Flask-SQLAlchemy |
| Student SPA | React (Create React App), JavaScript (ES6+), CSS3 |
| Server-Rendered UI | Jinja2 Templates, HTML5, CSS3, Vanilla JavaScript |

# 🚀 Getting Started
Prerequisites
 * Python 3.10+
 * Node.js (v18+) & npm

1. Clone the Repository
```bash
git clone [https://github.com/Rishabh-27-Devloper/HosteloHub.git](https://github.com/Rishabh-27-Devloper/HosteloHub.git)
cd HosteloHub
```
2. Backend Setup
```bash
cd backend
python -m venv venv
# Activate virtual environment:
# Windows:
venv\Scripts\activate
# macOS / Linux:
source venv/bin/activate

# Install core dependencies (verify exact packages against your environment)
pip install flask flask-sqlalchemy flask-cors werkzeug

(Optional) Initialize or re-seed the SQLite database (instance/main_base.db is already included):
python seed_data.py

Start the Flask server:
python main.py
```
3. React Student Frontend Setup
Open a separate terminal in frontend/hostelo-student-web:
```bash
cd frontend/hostelo-student-web
npm install
npm start
```
The React development server runs at http://localhost:3000 and connects to the backend API configured in src/services/api.js.
🤝 Contributing
 * Fork the repository
 * Create your feature branch (git checkout -b feature/your-feature)
 * Commit your changes (git commit -m "Add your feature")
 * Push to the branch (git push origin feature/your-feature)
 * Open a Pull Request
