# 🔐 Crypt-- · by CryptWarden
## 100% Free Hosting with Groq AI

---

### Step 1 — Get Free Groq API Key (takes 2 mins)
1. Go to https://console.groq.com
2. Sign up with Google
3. Click **API Keys** → **Create API Key**
4. Copy the key (starts with `gsk_...`)

---

### Step 2 — Push to GitHub
```bash
git init
git add .
git commit -m "Crypt-- by CryptWarden"
git branch -M main
git remote add origin https://github.com/YOUR_USERNAME/cryptwarden.git
git push -u origin main
```

### Step 3 — Deploy on Vercel
1. Go to https://vercel.com → sign in with GitHub
2. **Add New Project** → import your repo
3. Framework: **Create React App**
4. Root Directory: leave as `/` (default)
5. Click **Deploy**

### Step 4 — Add Groq API Key in Vercel
1. Vercel dashboard → your project → **Settings → Environment Variables**
2. Add:
   - **Name:** `GROQ_API_KEY`
   - **Value:** `gsk_your_key_here`
   - Check all 3 environments
3. **Save** → **Deployments** → **Redeploy**

### Done! 🎉 Completely free forever!
`https://cryptwarden.vercel.app`

---

### Why Groq?
- ✅ 100% Free (generous free tier)
- ✅ Super fast (fastest AI inference available)
- ✅ Uses Llama 3.3 70B — very smart model
- ✅ No credit card needed
