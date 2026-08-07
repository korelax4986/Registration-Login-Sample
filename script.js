const login = document.getElementsByClassName("login")[0];
const register = document.getElementsByClassName("register")[0];

function showLogin() {
    login.style.display = "flex";
    register.style.display = "none";
}

function showRegister() {
    register.style.display = "flex";
    login.style.display = "none";
}

function showRegisterInfo() {
    const username = document.getElementsByClassName("registerUsername")[0];
    const email = document.getElementsByClassName("registerEmail")[0];
    const password = document.getElementsByClassName("registerPassword")[0];
    alert("Username: " + username.value + "\n" + "Email: " + email.value + "\n" + "Password: " + password.value);
}

function showLoginInfo() {
    const username = document.getElementsByClassName("loginUsername")[0];
    const password = document.getElementsByClassName("loginPassword")[0];
    alert("Username: " + username.value + "\n" + "Password: " + password.value);
}