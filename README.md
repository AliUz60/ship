# Ship 💘 - Uyum Testi Sitesi

Modern ve şık bir ship oluşturma sitesi. Firebase Realtime Database ile çalışan gerçek zamanlı bir platform.

## Özellikler

- ✨ Modern ve şık tasarım
- 🎨 Koyu tema + neon efektler
- 💘 Kalp animasyonları
- 📱 Mobil uyumlu
- 🔥 Gerçek zamanlı veri güncellemesi
- 💬 Yorum sistemi
- 🎯 Rastgele uyum yüzdesi
- 📊 Mesaj önerileri
- 🎪 Smooth animasyonlar

## Kurulum

1. Firebase projesi oluşturun: https://console.firebase.google.com/
2. Realtime Database oluşturun
3. `firebase-config.js` dosyasını kendi Firebase bilgilerinizle doldurun
4. `index.html` dosyasını tarayıcınızda açın

## Firebase Yapılandırması

`firebase-config.js` dosyasını açın ve kendi Firebase bilgilerinizi ekleyin:

```javascript
const firebaseConfig = {
  apiKey: "YOUR_API_KEY",
  authDomain: "YOUR_PROJECT.firebaseapp.com",
  projectId: "YOUR_PROJECT_ID",
  storageBucket: "YOUR_PROJECT.appspot.com",
  messagingSenderId: "YOUR_SENDER_ID",
  appId: "YOUR_APP_ID",
  measurementId: "YOUR_MEASUREMENT_ID"
};
```

## Veritabanı Yapısı

```
ships/
  - shipId/
    - leftName: "Ahmet"
    - rightName: "Ayşe"
    - percentage: 87
    - message: "Ruh eşi oldunuz 🔥"
    - timestamp: 1234567890

comments/
  - shipId/
    - commentId/
      - username: "Ahmet"
      - text: "Harika bir ship!"
      - timestamp: 1234567890
```

## Uyum Mesajları

- %0-30: "Pek uyumlu görünmüyor 😭"
- %31-60: "Olabilir gibi 👀"
- %61-85: "Tatlı çift 💖"
- %86-100: "Ruh eşi oldunuz 🔥"

## Teknik Detaylar

- **Frontend:** HTML, CSS, JavaScript
- **Backend:** Firebase Realtime Database
- **Font:** Poppins (Google Fonts)
- **Styling:** CSS Variables, Glassmorphism, Neon Effects
- **Animations:** CSS Keyframes

## Kullanım

1. İki ismi girin
2. "SHIPLE 💘" butonuna basın
3. Sonucu görün
4. Diğer shipleri görün
5. Yorum yapın

## Lisans

MIT License
