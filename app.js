---

### 3. `app.js`
Create a file named `app.js` in your repository and paste this code:

```javascript
// DOM Elements
const authGate = document.getElementById('auth-gate');
const appShell = document.getElementById('app-shell');
const registerForm = document.getElementById('register-form');
const authError = document.getElementById('auth-error');
const logoutBtn = document.getElementById('logout-btn');

// Check if user already registered in localStorage
window.addEventListener('DOMContentLoaded', () => {
  const savedUser = JSON.parse(localStorage.getItem('elysiumUser'));
  if (savedUser) {
    unlockApp(savedUser);
  }
  renderInitialPosts();
  loadDatingProfile(0);
});

// 1. MANDATORY ACCOUNT CREATION HANDLER
registerForm.addEventListener('submit', (e) => {
  e.preventDefault();
  const name = document.getElementById('reg-name').value.trim();
  const email = document.getElementById('reg-email').value.trim();
  const dob = document.getElementById('reg-dob').value;
  const city = document.getElementById('reg-city').value.trim();

  // Verify 18+ Age
  const birthDate = new Date(dob);
  const ageDiff = Date.now() - birthDate.getTime();
  const ageDate = new Date(ageDiff);
  const age = Math.abs(ageDate.getUTCFullYear() - 1970);

  if (age < 18) {
    authError.textContent = 'You must be at least 18 years old to join Elysium Super App.';
    return;
  }

  const user = { name, email, city };
  localStorage.setItem('elysiumUser', JSON.stringify(user));
  authError.textContent = '';
  unlockApp(user);
});

function unlockApp(user) {
  authGate.classList.add('hidden');
  appShell.classList.remove('hidden');

  const initial = user.name.charAt(0).toUpperCase();
  document.getElementById('user-avatar').textContent = initial;
  document.getElementById('user-display-name').textContent = user.name;
  document.getElementById('fb-avatar').textContent = initial;
  document.getElementById('fb-profile-name').textContent = user.name;
  document.getElementById('fb-profile-city').innerHTML = `<i class="fa-solid fa-location-dot"></i> ${user.city}`;
}

logoutBtn.addEventListener('click', () => {
  localStorage.removeItem('elysiumUser');
  appShell.classList.add('hidden');
  authGate.classList.remove('hidden');
});

// 2. SUPER APP NAVIGATION SWITCHER
const navTabs = document.querySelectorAll('.nav-tab');
const moduleViews = document.querySelectorAll('.module-view');

function switchTab(targetId) {
  navTabs.forEach((tab) => {
    tab.classList.toggle('active', tab.dataset.target === targetId);
  });
  moduleViews.forEach((view) => {
    view.classList.toggle('active', view.id === targetId);
  });
}

navTabs.forEach((tab) => {
  tab.addEventListener('click', () => switchTab(tab.dataset.target));
});

// 3. FACEBOOK-STYLE FEED LOGIC
const postsContainer = document.getElementById('fb-posts-container');
const publishPostBtn = document.getElementById('publish-post-btn');

const samplePosts = [
  {
    author: 'Sarah N.',
    time: '15 mins ago',
    text: 'Just booked a weekend SUV through Elysium Rentals! Anyone up for a road trip to Jinja?',
    likes: 24
  },
  {
    author: 'David M.',
    time: '1 hour ago',
    text: 'Loving having Reels, Dating, Chat, and Car Rentals all inside one app. Smooth experience!',
    likes: 41
  }
];

function renderInitialPosts() {
  postsContainer.innerHTML = '';
  samplePosts.forEach((post) => addPostCard(post.author, post.time, post.text, post.likes));
}

function addPostCard(author, time, text, likes = 0) {
  const card = document.createElement('div');
  card.className = 'card';
  card.innerHTML = `
    <div class="post-header">
      <div class="avatar-circle">${author.charAt(0)}</div>
      <div>
        <strong>${author}</strong> <i class="fa-solid fa-circle-check verified-yellow"></i>
        <div style="font-size:0.78rem;color:#6b7280;">${time}</div>
      </div>
    </div>
    <p>${text}</p>
    <div class="post-footer">
      <button onclick="likePost(this)"><i class="fa-solid fa-heart"></i> Like (<span>${likes}</span>)</button>
      <button onclick="switchTab('whatsapp-view')"><i class="fa-solid fa-comment"></i> Message</button>
    </div>
  `;
  postsContainer.prepend(card);
}

publishPostBtn.addEventListener('click', () => {
  const input = document.getElementById('new-post-text');
  const text = input.value.trim();
  if (!text) return;
  const user = JSON.parse(localStorage.getItem('elysiumUser')) || { name: 'Member' };
  addPostCard(user.name, 'Just now', text, 1);
  input.value = '';
});

function likePost(btn) {
  btn.classList.toggle('liked');
  const countSpan = btn.querySelector('span');
  let count = parseInt(countSpan.textContent, 10);
  countSpan.textContent = btn.classList.contains('liked') ? count + 1 : count - 1;
}

// 4. TIKTOK-STYLE REELS LOGIC
const reelsData = [
  {
    title: 'Sunset Drive in Kampala',
    caption: 'Testing the new Elysium SUV rental along Lake Victoria! #ElysiumLife #Travel',
    author: '@amina_travels',
    likes: '1.4K'
  },
  {
    title: 'Coffee Date Night Outfit',
    caption: 'Getting ready for an Elysium Dating match tonight! #ElysiumDating #Vibes',
    author: '@chloe_styles',
    likes: '3.2K'
  },
  {
    title: 'Top 3 Weekend Getaways',
    caption: 'Grab a rental car and explore these hidden gems this weekend.',
    author: '@brian_explorer',
    likes: '980'
  }
];

let currentReel = 0;
document.getElementById('next-reel-btn').addEventListener('click', () => {
  currentReel = (currentReel + 1) % reelsData.length;
  const r = reelsData[currentReel];
  document.getElementById('reel-title').textContent = r.title;
  document.getElementById('reel-caption').textContent = r.caption;
  document.getElementById('reel-author').textContent = r.author;
  document.getElementById('reel-likes').textContent = r.likes;
});

document.getElementById('reel-like-btn').addEventListener('click', function () {
  this.style.color = this.style.color === 'rgb(250, 204, 21)' ? '#ffffff' : '#facc15';
});

// 5. INSTAGRAM HEART TOGGLE
function toggleHeart(btn) {
  const icon = btn.querySelector('i');
  icon.classList.toggle('fa-regular');
  icon.classList.toggle('fa-solid');
}

// 6. TINDER-STYLE DATING SWIPE DECK
const datingProfiles = [
  {
    name: 'Maya, 25',
    distance: '3 km away • Product Designer',
    bio: 'Love road trips, live music, and spontaneous coffee dates.',
    tags: ['Travel', 'Music', 'Foodie']
  },
  {
    name: 'Daniel, 28',
    distance: '5 km away • Software Engineer',
    bio: 'Always down for weekend drives, fitness, and good conversation.',
    tags: ['Tech', 'Cars', 'Fitness']
  },
  {
    name: 'Zara, 24',
    distance: '2 km away • Architect',
    bio: 'Looking for someone to explore new restaurants and art galleries with.',
    tags: ['Art', 'Coffee', 'Movies']
  }
];

let datingIndex = 0;

function loadDatingProfile(idx) {
  const profile = datingProfiles[idx % datingProfiles.length];
  document.getElementById('dating-name').textContent = profile.name;
  document.getElementById('dating-distance').innerHTML = `<i class="fa-solid fa-location-dot"></i> ${profile.distance}`;
  document.getElementById('dating-bio').textContent = profile.bio;
  document.getElementById('dating-tags').innerHTML = profile.tags.map((t) => `<span>${t}</span>`).join('');
}

document.getElementById('btn-pass').addEventListener('click', () => {
  document.getElementById('match-banner').classList.add('hidden');
  datingIndex++;
  loadDatingProfile(datingIndex);
});

document.getElementById('btn-like').addEventListener('click', () => {
  const matched = datingProfiles[datingIndex % datingProfiles.length];
  document.getElementById('match-text').textContent = `You and ${matched.name.split(',')[0]} liked each other!`;
  document.getElementById('match-banner').classList.remove('hidden');
  datingIndex++;
  loadDatingProfile(datingIndex);
});

document.getElementById('btn-super').addEventListener('click', () => {
  const matched = datingProfiles[datingIndex % datingProfiles.length];
  document.getElementById('match-text').textContent = `Super Like sent! ${matched.name.split(',')[0]} matched with you!`;
  document.getElementById('match-banner').classList.remove('hidden');
  datingIndex++;
  loadDatingProfile(datingIndex);
});

// 7. WHATSAPP-STYLE CHAT
function selectChat(contactName, initialMsg) {
  document.getElementById('active-chat-name').textContent = contactName;
  const messagesBox = document.getElementById('chat-messages');
  messagesBox.innerHTML = `<div class="msg received">${initialMsg}</div>`;
}

document.getElementById('chat-form').addEventListener('submit', (e) => {
  e.preventDefault();
  const input = document.getElementById('chat-input');
  const text = input.value.trim();
  if (!text) return;

  const messagesBox = document.getElementById('chat-messages');
  const msgDiv = document.createElement('div');
  msgDiv.className = 'msg sent';
  msgDiv.textContent = text;
  messagesBox.appendChild(msgDiv);
  input.value = '';
  messagesBox.scrollTop = messagesBox.scrollHeight;
});

// 8. CAR RENTAL BOOKING
function bookCar(carName, rate) {
  const user = JSON.parse(localStorage.getItem('elysiumUser')) || { name: 'Member' };
  const banner = document.getElementById('booking-confirmation');
  banner.classList.remove('hidden');
  banner.innerHTML = `
    <i class="fa-solid fa-circle-check text-orange"></i> 
    Booking Confirmed for <strong>${user.name}</strong>: <strong>${carName}</strong> at <strong>$${rate}/day</strong>. 
    Check your Elysium Chat for pickup details!
  `;
}
