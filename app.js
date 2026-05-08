// Ship Sitesi - JavaScript

// DOM Elementleri
const shipForm = document.getElementById('ship-form');
const leftInput = document.getElementById('left-input');
const rightInput = document.getElementById('right-input');
const shipButton = document.getElementById('ship-button');
const loginModal = document.getElementById('login-modal');
const usernameInput = document.getElementById('username-input');
const loginButton = document.getElementById('login-button');
const shipList = document.getElementById('ship-list');

// State
let currentUser = null;
let ships = [];
let comments = {};

// Toast Notification
function showToast(message, type = 'success') {
  const toast = document.createElement('div');
  toast.className = `toast ${type}`;
  toast.textContent = message;
  document.body.appendChild(toast);
  
  setTimeout(() => {
    toast.style.opacity = '0';
    setTimeout(() => toast.remove(), 300);
  }, 3000);
}

// Kullanıcı Girişi
function handleLogin() {
  const username = usernameInput.value.trim();
  
  if (!username) {
    showToast('Lütfen kullanıcı adınızı girin!', 'error');
    return;
  }
  
  currentUser = username;
  localStorage.setItem('currentUser', username);
  loginModal.classList.remove('active');
  showToast(`Hoş geldin, ${username}!`, 'success');
}

// Ship Oluştur
function createShip() {
  const leftName = leftInput.value.trim();
  const rightName = rightInput.value.trim();
  
  if (!leftName || !rightName) {
    showToast('Lütfen her iki ismi de girin!', 'error');
    return;
  }
  
  const percentage = Math.floor(Math.random() * 101);
  const shipData = {
    leftName: leftName,
    rightName: rightName,
    percentage: percentage,
    message: getMessageForPercentage(percentage),
    timestamp: Date.now(),
    username: currentUser || 'Misafir'
  };
  
  // Ship ID oluştur
  const shipId = 'ship_' + Date.now();
  shipData.id = shipId;
  
  // Firebase'e kaydet
  try {
    firebase.database().ref('ships/' + shipId).set(shipData)
      .then(() => {
        showToast('Ship başarıyla oluşturuldu! 💘', 'success');
        leftInput.value = '';
        rightInput.value = '';
      })
      .catch((error) => {
        showToast('Hata oluştu: ' + error.message, 'error');
      });
  } catch (e) {
    console.log('Firebase not initialized, using mock data');
    // Mock data - Firebase yoksa
    const mockShip = {
      id: shipId,
      ...shipData
    };
    ships.unshift(mockShip);
    renderShipList();
    showToast('Ship başarıyla oluşturuldu! 💘', 'success');
    leftInput.value = '';
    rightInput.value = '';
  }
}

// Mesaj Oluştur
function getMessageForPercentage(percentage) {
  if (percentage <= 30) return "Pek uyumlu görünmüyor 😭";
  if (percentage <= 60) return "Olabilir gibi 👀";
  if (percentage <= 85) return "Tatlı çift 💖";
  return "Ruh eşi oldunuz 🔥";
}

// Ship Listesini Getir
function fetchShips() {
  try {
    firebase.database().ref('ships').on('value', (snapshot) => {
      const data = snapshot.val();
      if (data) {
        ships = Object.entries(data).map(([id, ship]) => ({
          id: id,
          ...ship
        }));
        // En yeni shipler en üstte
        ships.sort((a, b) => b.timestamp - a.timestamp);
        renderShipList();
      }
    });
  } catch (e) {
    console.log('Firebase not initialized, using mock data');
    // Mock data - Firebase yoksa
    ships = [
      {
        id: 'ship1',
        leftName: 'Ahmet',
        rightName: 'Ayşe',
        percentage: 87,
        message: 'Ruh eşi oldunuz 🔥',
        timestamp: Date.now() - 100000,
        username: 'AhmetUser'
      },
      {
        id: 'ship2',
        leftName: 'Mehmet',
        rightName: 'Fatma',
        percentage: 65,
        message: 'Tatlı çift 💖',
        timestamp: Date.now() - 50000,
        username: 'MehmetUser'
      }
    ];
    renderShipList();
  }
}

// Yorumları Getir
function fetchComments(shipId) {
  try {
    firebase.database().ref('comments/' + shipId).on('value', (snapshot) => {
      const data = snapshot.val();
      if (data) {
        comments[shipId] = Object.entries(data).map(([id, comment]) => ({
          id: id,
          ...comment
        }));
        renderComments(shipId);
      }
    });
  } catch (e) {
    console.log('Firebase comments not available');
  }
}

// Ship Kartlarını Render Et
function renderShipList() {
  shipList.innerHTML = '';
  
  ships.forEach(ship => {
    const card = document.createElement('div');
    card.className = 'ship-card';
    card.innerHTML = `
      <div class="ship-header">
        <div class="ship-users">
          <span>${ship.leftName}</span>
          <span class="heart">❤️</span>
          <span>${ship.rightName}</span>
        </div>
        <div class="ship-meta">
          <span class="ship-percentage">${ship.percentage}%</span>
          <span>${formatDate(ship.timestamp)}</span>
        </div>
      </div>
      <div class="ship-message">"${ship.message}"</div>
      <div class="comments-section">
        <div class="comments-title">💬 Yorumlar (<span id="comment-count-${ship.id}">0</span>)</div>
        <div class="comments-list" id="comments-${ship.id}">
        </div>
        <div class="add-comment">
          <input type="text" placeholder="Yorum yap..." id="comment-input-${ship.id}">
          <button onclick="addComment('${ship.id}')">Yorum Yap 💬</button>
        </div>
      </div>
    `;
    shipList.appendChild(card);
    
    // Yorumları yükle
    fetchComments(ship.id);
  });
}

// Yorumları Render Et
function renderComments(shipId) {
  const commentsList = document.getElementById(`comments-${shipId}`);
  const commentCount = document.getElementById(`comment-count-${shipId}`);
  
  if (!commentsList) return;
  
  const shipComments = comments[shipId] || [];
  commentCount.textContent = shipComments.length;
  
  commentsList.innerHTML = '';
  
  shipComments.forEach(comment => {
    const commentEl = document.createElement('div');
    commentEl.className = 'comment';
    commentEl.innerHTML = `
      <div class="comment-author">${comment.username || 'Misafir'}</div>
      <div class="comment-text">${comment.text}</div>
      <div class="comment-time">${formatDate(comment.timestamp)}</div>
    `;
    commentsList.appendChild(commentEl);
  });
}

// Yorum Ekle
function addComment(shipId) {
  const input = document.getElementById(`comment-input-${shipId}`);
  const text = input.value.trim();
  
  if (!text) {
    showToast('Yorum boş bırakılamaz!', 'error');
    return;
  }
  
  const commentData = {
    text: text,
    timestamp: Date.now(),
    username: currentUser || 'Misafir'
  };
  
  try {
    firebase.database().ref('comments/' + shipId).push(commentData)
      .then(() => {
        showToast('Yorum eklendi! 💬', 'success');
        input.value = '';
      })
      .catch((error) => {
        showToast('Hata oluştu: ' + error.message, 'error');
      });
  } catch (e) {
    console.log('Firebase not available for comments');
    showToast('Yorum eklendi! 💬', 'success');
    input.value = '';
  }
}

// Tarih Formatla
function formatDate(timestamp) {
  const date = new Date(timestamp);
  const now = new Date();
  const diff = now - date;
  
  if (diff < 60000) return 'Az önce';
  if (diff < 3600000) return `${Math.floor(diff / 60000)} dk önce`;
  if (diff < 86400000) return `${Math.floor(diff / 3600000)} sa önce`;
  if (diff < 604800000) return `${Math.floor(diff / 86400000)} gün önce`;
  
  return date.toLocaleDateString('tr-TR', { day: 'numeric', month: 'short', year: 'numeric' });
}

// Event Listeners
shipButton.addEventListener('click', createShip);
loginButton.addEventListener('click', handleLogin);

// Enter tuşu
leftInput.addEventListener('keypress', (e) => {
  if (e.key === 'Enter') rightInput.focus();
});

rightInput.addEventListener('keypress', (e) => {
  if (e.key === 'Enter') createShip();
});

usernameInput.addEventListener('keypress', (e) => {
  if (e.key === 'Enter') handleLogin();
});

// Sayfa yüklendiğinde
window.addEventListener('load', () => {
  // Kullanıcı adını kontrol et
  const savedUsername = localStorage.getItem('currentUser');
  if (savedUsername) {
    currentUser = savedUsername;
    fetchShips();
  } else {
    loginModal.classList.add('active');
  }
});

// Global fonksiyonlar
window.addComment = addComment;
