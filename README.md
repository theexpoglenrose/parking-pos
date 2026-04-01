# Parking POS - Setup Instructions

## What You Need First (from Stripe Dashboard)
1. Secret Key → Developers → API Keys → Secret key (sk_live_...)
2. Reader ID → Terminal → Readers → Click "Parking Attendant" → copy ID (tmr_...)

---

## Deploy to Render.com (FREE - takes 10 minutes)

### Step 1: Create a GitHub Account
- Go to github.com → Sign Up (free)

### Step 2: Upload This App to GitHub
- Click "+" → New Repository → Name it "parking-pos"
- Upload all files from this folder

### Step 3: Create a Render Account
- Go to render.com → Sign Up with GitHub (free)
- Click "New +" → Web Service
- Connect your parking-pos repository

### Step 4: Configure Render
- Name: parking-pos
- Environment: Node
- Build Command: npm install
- Start Command: node server.js
- Click "Advanced" → Add Environment Variables:
  - STRIPE_SECRET_KEY = (your sk_live key)
  - STRIPE_READER_ID = (your tmr_ reader ID)

### Step 5: Deploy
- Click "Create Web Service"
- Render gives you a URL like: https://parking-pos.onrender.com
- Open that URL on any phone/tablet on the same WiFi as the reader

---

## How It Works
1. Open the app URL on a phone or tablet
2. Tap "TAP TO PAY"
3. The S700 reader activates and shows $10
4. Customer taps their card on the reader
5. Green checkmark = payment done ✅

---

## Important
- The device running the app AND the reader must be on the same WiFi network
- If reader shows "offline" in the app, check that the S700 is powered on and connected to WiFi
