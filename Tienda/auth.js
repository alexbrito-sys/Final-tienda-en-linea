// auth.js

// Utilidades de almacenamiento
const LS_USERS_KEY = "tienda_users";
const LS_SESSION_KEY = "tienda_session";

function getUsers() {
  return JSON.parse(localStorage.getItem(LS_USERS_KEY) || "[]");
}

function saveUsers(users) {
  localStorage.setItem(LS_USERS_KEY, JSON.stringify(users));
}

function setSession(session) {
  localStorage.setItem(LS_SESSION_KEY, JSON.stringify(session));
}

function getSession() {
  return JSON.parse(localStorage.getItem(LS_SESSION_KEY) || "null");
}

function clearSession() {
  localStorage.removeItem(LS_SESSION_KEY);
}

// Validaciones simples
function isValidEmail(email) {
  const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/; // patrón básico
  return re.test(String(email).toLowerCase());
}

function isValidPassword(pass) {
  return typeof pass === "string" && pass.length >= 6;
}

// Registro
const formRegister = document.getElementById("formRegister");
if (formRegister) {
  formRegister.addEventListener("submit", (e) => {
    e.preventDefault();
    const nombre = document.getElementById("nombreReg").value.trim();
    const correo = document.getElementById("correoReg").value.trim();
    const pass = document.getElementById("passReg").value;

    const msg = document.getElementById("msgRegister");

    if (!nombre) return (msg.textContent = "Ingresa tu nombre.");
    if (!isValidEmail(correo)) return (msg.textContent = "Correo inválido.");
    if (!isValidPassword(pass)) return (msg.textContent = "La contraseña debe tener al menos 6 caracteres.");

    const users = getUsers();
    const exists = users.some(u => u.correo === correo);
    if (exists) {
      msg.textContent = "Ese correo ya está registrado.";
      return;
    }

    users.push({ nombre, correo, pass });
    saveUsers(users);
    msg.textContent = "Registro exitoso. Ahora puedes iniciar sesión.";
    formRegister.reset();
  });
}

// Login
const formLogin = document.getElementById("formLogin");
if (formLogin) {
  formLogin.addEventListener("submit", (e) => {
    e.preventDefault();
    const correo = document.getElementById("correoLogin").value.trim();
    const pass = document.getElementById("passLogin").value;

    const msg = document.getElementById("msgLogin");

    if (!isValidEmail(correo)) return (msg.textContent = "Correo inválido.");
    if (!isValidPassword(pass)) return (msg.textContent = "Contraseña mínima de 6 caracteres.");

    const users = getUsers();
    const user = users.find(u => u.correo === correo && u.pass === pass);
    if (!user) {
      msg.textContent = "Credenciales incorrectas.";
      return;
    }

    setSession({ correo: user.correo, nombre: user.nombre, logged: true });
    msg.textContent = `Bienvenido, ${user.nombre}. Redirigiendo...`;

    // Redirigir al home (index) tras 800ms
    setTimeout(() => {
      window.location.href = "index.html";
    }, 800);
  });
}

// Mostrar estado de sesión en index (opcional)
document.addEventListener("DOMContentLoaded", () => {
  const session = getSession();
  const nav = document.querySelector("nav");
  if (!nav) return;

  // Limpiar posibles controles previos
  const sesionCtl = document.getElementById("sesionCtl");
  if (sesionCtl) sesionCtl.remove();

  const cont = document.createElement("span");
  cont.id = "sesionCtl";
  cont.style.color = "#fff";
  cont.style.marginLeft = "10px";

  if (session?.logged) {
    cont.innerHTML = `Hola, ${session.nombre} — <a href="#" id="logout" style="color:#0ff;">Salir</a>`;
    nav.appendChild(cont);

    const logout = cont.querySelector("#logout");
    logout.addEventListener("click", (e) => {
      e.preventDefault();
      clearSession();
      window.location.reload();
    });
  } else {
    cont.innerHTML = `<a href="login.html" style="color:#0ff;">Entrar</a> / <a href="register.html" style="color:#0ff;">Registro</a>`;
    nav.appendChild(cont);
  }
});
