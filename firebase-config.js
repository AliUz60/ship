// Firebase Configuration - Burayı kendi Firebase bilgilerinizle değiştirin
const firebaseConfig = {
  apiKey: "AIzaSyDvVy9wAgsZEOZEXLkz3s-0Nq7LqsWUZOA",
  authDomain: "server-af41f.firebaseapp.com",
  databaseURL: "https://server-af41f-default-rtdb.firebaseio.com",
  projectId: "server-af41f",
  storageBucket: "server-af41f.firebasestorage.app",
  messagingSenderId: "194089980508",
  appId: "1:194089980508:web:f27dd26e549c68ee1d4c99",
  measurementId: "G-LF8J58D01N"
};

// Firebase'i başlat
firebase.initializeApp(firebaseConfig);

// Firebase Realtime Database referansı - global olarak
const db = firebase.database();
