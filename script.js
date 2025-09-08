document.addEventListener("DOMContentLoaded", () => {
  const form = document.getElementById("registroForm");

  form.addEventListener("submit", function (e) {
    e.preventDefault(); // Evita que se envíe sin validar

    const email = document.getElementById("email").value.trim();
    const password = document.getElementById("password").value.trim();
    const confirmar = document.getElementById("confirmar").value.trim();

    // Validar que el correo no esté vacío
    if (email === "") {
      alert("El campo Email no puede estar vacío.");
      return;
    }

    // Validar formato de correo (expresión regular básica)
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      alert("Por favor ingrese un correo válido.");
      return;
    }

    // Validar longitud de contraseña
    if (password.length < 8) {
      alert("La contraseña debe tener al menos 8 caracteres.");
      return;
    }

    // Validar que las contraseñas coincidan
    if (password !== confirmar) {
      alert("Las contraseñas no coinciden.");
      return;
    }

    // Si pasa todas las validaciones
    alert("Registro exitoso 😁🎊🎉");
    form.reset(); // Limpia el formulario
    
  });
});
