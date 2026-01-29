# MongoDB Atlas Setup Guide

## 📋 MongoDB Atlas'ga Ro'yxatdan O'tish va Ulanish

### Step 1: Account Yaratish
1. https://www.mongodb.com/cloud/atlas saytiga o'ting
2. "Sign Up" tugmasini bosing
3. Email va parol bilan ro'yxatdan o'ting
4. Email tasdiqlang

### Step 2: Free Cluster Yaratish
1. "Create a Cluster" tugmasini bosing
2. **Provider:** AWS tanlang
3. **Region:** Ko'p foydalanuvchilar uchun `us-east-1` tanlang
4. **Cluster Name:** `jdu-portfolio` kiriting
5. "Create Cluster" tugmasini bosing (5-10 minut kutish kerak)

### Step 3: Database Access (Username/Password)
1. Chap tomonda "Database Access" ni tanlang
2. "Add New Database User" tugmasini bosing
3. **Username:** `jdu_admin` kiriting
4. **Password:** Kuchli parol yarating (masalan: `JDU@Portfolio2024!Strong`)
5. **Built-in Role:** `Atlas admin` tanlang
6. "Add User" tugmasini bosing

### Step 4: Network Access
1. Chap tomonda "Network Access" ni tanlang
2. "Add IP Address" tugmasini bosing
3. **Allow access from anywhere** ni tanlang (0.0.0.0/0)
4. "Confirm" tugmasini bosing

### Step 5: Connection String Olish
1. Clusters bo'limiga qaytarring
2. "Connect" tugmasini bosing
3. "Connect your application" tanlang
4. **Node.js** driver tanlang
5. **Version:** 4.1 or later
6. Connection string ko'chib oling (masalan):
```
mongodb+srv://jdu_admin:<password>@jdu-portfolio.xxxxx.mongodb.net/?retryWrites=true&w=majority
```

**Muhim:** `<password>` ni o'zingizning parolingiz bilan almashtiring!

### Step 6: .env Faylni Yangilash
Backend/.env faylida quyidagilarni o'zgartirib qo'ying:

```dotenv
# MongoDB Atlas Connection
MONGODB_URI=mongodb+srv://jdu_admin:YOUR_PASSWORD@jdu-portfolio.xxxxx.mongodb.net/jdu-portfolio?retryWrites=true&w=majority
PORT=5000
JWT_SECRET=your_super_secret_jwt_key_12345_change_in_production
NODE_ENV=development
```

### Test: Connection Tekshirish
Backend terminal'da:
```bash
npm run dev
```

Agar "MongoDB connected" ko'rsatilsa - ✅ muvaffaqiyatli!

---

## 🔗 Connection String Qismlari Tushuntirish

```
mongodb+srv://USERNAME:PASSWORD@CLUSTER_NAME.mongodb.net/DATABASE_NAME?retryWrites=true&w=majority
```

- **USERNAME:** `jdu_admin` (o'zingizning foydalanuvchi nomi)
- **PASSWORD:** Yaratgan parolingiz
- **CLUSTER_NAME:** `jdu-portfolio` yoki boshqa nom
- **DATABASE_NAME:** `jdu-portfolio` (avtomatik yaratiladi)

---

## 🆘 Agar Muammo Bo'lsa

### "Authentication failed" Xatosi
- ✅ Parolingizni tekshiring
- ✅ Network Access'da IP qo'shildi-mi
- ✅ Connection string to'g'ri-mi

### "Connection timeout"
- ✅ Internet ulanishini tekshiring
- ✅ Network Access bo'limida 0.0.0.0/0 qo'shildi-mi
- ✅ Cluster status "Ready" yoki yo'q tekshiring

### Database yo'q
- Connection string'da `/jdu-portfolio` part borligi tekshiring
- Yoki quyidagi na'muna ishlatib ko'ring:
```
mongodb+srv://jdu_admin:password@cluster.mongodb.net/jdu-portfolio?retryWrites=true&w=majority
```

---

## 💡 Best Practices

1. **Parolni xavfsiz saqlang**
   - .env faylida saqlang
   - GitHub'da commit qilmang

2. **Production uchun**
   - Yangi user yarating (admin o'rniga)
   - IP address'ni cheklang
   - Regular backup yarating

3. **Development uchun**
   - Free cluster yetarli
   - Data reset qiling test qilish vaqtida

---

## 🎯 Keyingi Qadam

MongoDB Atlas'ga ulandikdan so'ng:
1. Seed script'ni ishlatib test data yuklang
2. Frontend'ni testing qiling
3. Deployment'ni tayyorlang

```bash
npm run seed  # Test data yuklash
```

---

**Tayyor! MongoDB Atlas'ga ulandingiz! 🎉**
