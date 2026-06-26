function togglePassword(inputId, iconId) {
  const input = document.getElementById(inputId);
  const icon = document.getElementById(iconId);

  if (input && icon) {
    icon.addEventListener("click", function () {
      if (input.type === "password") {
        input.type = "text";
        icon.classList.remove("fa-eye");
        icon.classList.add("fa-eye-slash");
      } else {
        input.type = "password";
        icon.classList.remove("fa-eye-slash");
        icon.classList.add("fa-eye");
      }
    });
  }
}

togglePassword("loginPassword", "toggleLoginPassword");
togglePassword("password", "togglePassword");
togglePassword("confirmPassword", "toggleConfirmPassword");

function getUsers() {
  const usersData = localStorage.getItem("users");
  if (usersData) {
    try {
      const users = JSON.parse(usersData);
      if (Array.isArray(users)) {
        return users;
      }
    } catch (e) {}
  }
  return [];
}

function saveUsers(users) {
  localStorage.setItem("users", JSON.stringify(users));
}

function findUserByEmail(email) {
  if (!email) return null;
  const users = getUsers();
  return users.find(function (user) {
    return user.email.toLowerCase() === email.toLowerCase();
  }) || null;
}

function setCurrentUser(email) {
  localStorage.setItem("currentUserEmail", email.toLowerCase());
  localStorage.setItem("loggedIn", "true");
}

function clearCurrentUser() {
  localStorage.removeItem("currentUserEmail");
  localStorage.removeItem("loggedIn");
}

function getCurrentUser() {
  const email = localStorage.getItem("currentUserEmail");
  return findUserByEmail(email);
}

const registerForm = document.getElementById("registerForm");

if (registerForm) {
  registerForm.addEventListener("submit", function (event) {
    event.preventDefault();

    const name = document.getElementById("fullName").value.trim();
    const email = document.getElementById("email").value.trim();
    const mobile = document.getElementById("mobile").value.trim();
    const password = document.getElementById("password").value;
    const confirmPassword = document.getElementById("confirmPassword").value;

    var emailPattern = /^[^ ]+@[^ ]+\.[a-z]{2,3}$/;

    if (name === "") {
      alert("Enter Full Name");
      return;
    }

    if (!emailPattern.test(email)) {
      alert("Enter Valid Email");
      return;
    }

    if (mobile.length != 10 || isNaN(mobile)) {
      alert("Enter Valid Mobile Number");
      return;
    }

    if (password.length < 6) {
      alert("Password should contain at least 6 characters");
      return;
    }

    if (password !== confirmPassword) {
      alert("Passwords do not match");
      return;
    }

    if (findUserByEmail(email)) {
      alert("This email is already registered. Please login instead.");
      return;
    }

    const users = getUsers();
    const user = {
      name: name,
      email: email,
      mobile: mobile,
      password: password,
    };

    users.push(user);
    saveUsers(users);

    alert("Registration Successful. Please login.");

    window.location.href = "index.html";
  });
}

const loginForm = document.getElementById("loginForm");

if (loginForm) {
  loginForm.addEventListener("submit", function (event) {
    event.preventDefault();

    const email = document.getElementById("loginEmail").value.trim();
    const password = document.getElementById("loginPassword").value;

    var savedUser = findUserByEmail(email);

    if (!savedUser) {
      alert("Please register first or use a valid email.");
      window.location.href = "register.html";
      return;
    }

    if (password === savedUser.password) {
      setCurrentUser(savedUser.email);
      alert("Login Successful");
      window.location.href = "Home.html";
    } else {
      alert("Invalid Email or Password");
    }
  });
}

const currentPage = window.location.pathname.split("/").pop().toLowerCase();
if (currentPage === "home.html") {
  const loginStatus = localStorage.getItem("loggedIn");
  const currentUser = getCurrentUser();

  if (loginStatus !== "true" || !currentUser) {
    clearCurrentUser();
    alert("Please Login First");
    window.location.href = "index.html";
  }
}

const userName = document.getElementById("userName");

if (userName) {
  const currentUser = getCurrentUser();

  if (currentUser) {
    userName.innerHTML = currentUser.name;
  }
}

const logoutBtn = document.getElementById("logoutBtn");

if (logoutBtn) {
  logoutBtn.addEventListener("click", function () {
    clearCurrentUser();

    alert("Logged Out Successfully");
    window.location.href = "index.html";
  });
}

window.history.forward();

function noBack() {
  window.history.forward();
}