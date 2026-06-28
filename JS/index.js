const form = document.getElementById("form");
const logoutBtn = document.getElementById("logout");
const message = document.getElementById("message");
const username = document.getElementById("username");
const email = document.getElementById("email");
const password = document.getElementById("password");
const themeSelect = document.getElementById("theme");

function setCookie(name, value, hours) {
    const date = new Date();
    date.setTime(date.getTime() + hours * 60 * 60 * 1000);
    document.cookie = `${name}=${encodeURIComponent(value)}; expires=${date.toUTCString()}; path=/`;
}

function getCookie(name) {
    const cookies = document.cookie.split("; ");
    for (let cookie of cookies) {
        const [key, value] = cookie.split("=");
        if (key === name) {
            return decodeURIComponent(value);
        }
    }
    return null;
}

function deleteCookie(name) {
    document.cookie = `${name}=; expires=Thu, 01 Jan 1970 00:00:00 UTC; path=/`;
}

function showUser() {
    const user = getCookie("user");
    if (!user) return;
    const data = JSON.parse(user);
    message.innerHTML = ` <h3>Welcome, ${data.username}</h3> <p>Your email: ${data.email}</p> `;
}

function applyTheme(theme) {
    document.documentElement.className = theme;
}

window.addEventListener("DOMContentLoaded", () => {
    const savedTheme = getCookie("theme");
    if (savedTheme) {
        themeSelect.value = savedTheme;
        applyTheme(savedTheme);
    }
    showUser();
});
themeSelect.addEventListener("change", () => {
    const theme = themeSelect.value;
    applyTheme(theme);
    setCookie("theme", theme, 1);
});
form.addEventListener("submit", (e) => {
    e.preventDefault();
    document.getElementById("usernameError").textContent = "";
    document.getElementById("emailError").textContent = "";
    document.getElementById("passwordError").textContent = "";
    let valid = true;
    const usernameValue = username.value.trim();
    const emailValue = email.value.trim();
    const passwordValue = password.value;

    // Username
    if (usernameValue.length < 2 || usernameValue.length > 20) {
        document.getElementById("usernameError").textContent = "2-20 characters";
        valid = false;
    }

    // Email
    if (emailValue === "" || !emailValue.includes("@") || !emailValue.includes(".")) {
        document.getElementById("emailError").textContent = "Invalid email";
        valid = false;
    }
    // Password
    if (passwordValue.length < 6 || !/\d/.test(passwordValue)) {
        document.getElementById("passwordError").textContent = "Min 6 chars + 1 digit";
        valid = false;
    }

    if (!valid) {
        return;
    }
    const user = {username: usernameValue, email: emailValue};
    setCookie("user", JSON.stringify(user), 1);
    message.innerHTML = ` <h3>Welcome, ${user.username}</h3> <p>Your email: ${user.email}</p> `;
});

logoutBtn.addEventListener("click", () => {
    deleteCookie("user");
    username.value = "";
    email.value = "";
    password.value = "";
    message.textContent = "";
});