
Optimus V6 Complete
===================

This is a Render-ready Node.js + Express + EJS project scaffold matching the user's Optimus V6 summary.

Seeded admin credentials (for local testing only):
  username: admin
  password: AdminPass123

DB file: /data/store.db (SQLite)
Start: `npm install` then `npm start` (or deploy to Render, it uses process.env.PORT)

Notes:
- Passwords are checked using SHA-256 in server.js to match seeded DB.
- Wishlist and cart are session-based (simple implementation).
- This project includes placeholders and basic implementations for the requested features: wishlist, vouchers (table), referral codes (not yet wired), free shipping logic (not yet wired), upselling/cross-selling placeholders in templates.
- Customize and harden before production use (password hashing, input validation, CSRF protection, etc.).
"# Thread-theory-v6" 
