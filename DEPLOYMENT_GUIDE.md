# Deployment Guide

## 🚀 Backend Deployment (Render.com)

### Step 1: Render.com'da Account Yaratish
1. https://render.com saytiga o'ting
2. "Sign Up" tugmasini bosing
3. GitHub account bilan sign up qiling (tavsiya etiladi)

### Step 2: Repository'ni GitHub'ga Push Qilish
```bash
cd c:\Users\xanda\OneDrive\Рабочий\ стол\New\ folder\ \(5\)
git add .
git commit -m "JDU Portfolio - Ready for Deployment"
git push origin main
```

### Step 3: Render'da New Web Service Yaratish
1. Render dashboard'da "New +" tugmasini bosing
2. "Web Service" tanlang
3. GitHub repository'ni tanlang
4. Quyidagi sozlamalarni qiling:

**Build Settings:**
- Name: `jdu-portfolio-backend`
- Root Directory: `backend`
- Build Command: `npm install`
- Start Command: `npm run dev`

**Environment Variables:**
```
MONGODB_URI=mongodb+srv://jdu_admin:YOUR_PASSWORD@jdu-portfolio.xxxxx.mongodb.net/jdu-portfolio?retryWrites=true&w=majority
PORT=5000
JWT_SECRET=your_super_secret_jwt_key_change_in_production
NODE_ENV=production
```

### Step 4: Deploy Qilish
1. "Create Web Service" tugmasini bosing
2. Deployment process boshlandi
3. ✅ Deployment tamomlandi - Backend URL olish (`https://your-service.render.com`)

### Step 5: Backend URL'ni Frontend'da Update Qilish
Frontend'da `.env.production` yaratish:
```
REACT_APP_API_URL=https://your-service.render.com/api
```

---

## 🌐 Frontend Deployment (Vercel)

### Step 1: Frontend'da Build Qilish
```bash
cd frontend
npm run build
```

### Step 2: Vercel Account Yaratish
1. https://vercel.com saytiga o'ting
2. GitHub account bilan sign up qiling

### Step 3: Repository'ni Import Qilish
1. Vercel dashboard'da "Import Project" tugmasini bosing
2. GitHub repository'ni tanlang

### Step 4: Deploy Settings
**Framework:** React
**Root Directory:** `frontend`
**Build Command:** `npm run build`
**Output Directory:** `build`

**Environment Variables:**
```
REACT_APP_API_URL=https://your-service.render.com/api
```

### Step 5: Deploy Qilish
1. "Deploy" tugmasini bosing
2. ✅ Frontend deployed - URL olish

---

## 📋 Deployment Checklist

### Backend (Render)
- [ ] `.env` file'da barcha variables o'rnatilgan
- [ ] MONGODB_URI to'g'ri
- [ ] JWT_SECRET o'zgartirilgan
- [ ] Procfile mavjud
- [ ] `npm run dev` ishlab turishini tekshiring
- [ ] Backend health check: `GET /api/health`

### Frontend (Vercel)
- [ ] `.env.production` file'da API URL o'rnatilgan
- [ ] `npm run build` xatosiz ishlab turishini tekshiring
- [ ] Deployment URL'dan http://localhost:3000 o'rniga ishlatish
- [ ] Frontend localhost'dan deploy URL'ga o'zgartirildi

### Database (MongoDB Atlas)
- [ ] Network Access'da Deploy IP's qo'shilgan (yoki 0.0.0.0/0)
- [ ] User credentials to'g'ri
- [ ] Connection string to'g'ri format

---

## 🆘 Troubleshooting

### Backend Connection Error
- MongoDB URI'ni tekshiring
- Network Access'da IP qo'shildi-mi
- .env file'da barcha variables bor-mi

### Frontend API Error
- REACT_APP_API_URL to'g'ri-mi
- Backend health check qilish: `https://your-service.render.com/api/health`
- CORS qo'shilgan-mi backend'da

### Deployment Xatosi
- Package.json'da barcha dependencies bor-mi
- package-lock.json committed-mi
- Node version compatible-mi

---

## 🔗 Deployment Links

**Backend:** https://your-service.render.com
**Frontend:** https://your-app.vercel.app

---

## 📝 Post-Deployment Tasks

1. **Testing**
   - Frontend'da login/register sinash
   - Projects ro'yxatini ko'rish
   - Project details ko'rish
   - Q&A va Forum testlash

2. **Security**
   - HTTPS enabled
   - CORS configured
   - JWT token validation
   - Environment variables hidden

3. **Monitoring**
   - Render logs ko'rish
   - Vercel analytics ko'rish
   - Database performance monitoring

---

## 💡 Production Best Practices

1. **Environment Variables**
   ```
   NODE_ENV=production
   MONGODB_URI=<production-db>
   JWT_SECRET=<strong-random-secret>
   ```

2. **Security**
   - Strong JWT secret o'zgartirib qo'ying
   - CORS'ni specific domains'ga cheklang
   - Rate limiting qo'shib qo'ying

3. **Logging**
   - Production logs monitoring qilish
   - Error tracking (Sentry, etc.)

4. **Database**
   - Regular backups
   - Monitoring va alerting
   - Performance optimization

---

## 🎉 Deployment Tamomlandi!

Tabriklaymiz! Sizning JDU Portfolio Showcase Website'ngiz hozir production'da live! 🚀

**Keying qadam:** Foydalanuvchilar test qilishi va feedback berishi uchun URL share qiling.
