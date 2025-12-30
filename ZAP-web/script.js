// Screens
const welcomeScreen = document.querySelector('.welcome-screen');
const authScreen = document.querySelector('.auth-screen');
const homeScreen = document.querySelector('.home-screen');

// Buttons
const signupBtn = document.getElementById('signup-btn');
const loginBtn = document.getElementById('login-btn');
const authSubmit = document.getElementById('auth-submit');
const postBtn = document.getElementById('post-btn');

// Elements
const usernameInput = document.getElementById('username');
const passwordInput = document.getElementById('password');
const userDisplay = document.getElementById('user-display');
const imageUpload = document.getElementById('image-upload');
const feed = document.getElementById('feed');

let currentUser = null;

// Show auth screen
signupBtn.addEventListener('click', () => {
  welcomeScreen.classList.add('hidden');
  authScreen.classList.remove('hidden');
});

loginBtn.addEventListener('click', () => {
  welcomeScreen.classList.add('hidden');
  authScreen.classList.remove('hidden');
});

// Handle login/signup
authSubmit.addEventListener('click', () => {
  const username = usernameInput.value.trim();
  const password = passwordInput.value.trim();

  if (!username || !password) {
    alert('Enter both username and password');
    return;
  }

  currentUser = username;
  userDisplay.textContent = currentUser;

  authScreen.classList.add('hidden');
  homeScreen.classList.remove('hidden');
});
