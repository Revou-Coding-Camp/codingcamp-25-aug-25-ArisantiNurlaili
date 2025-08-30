// Set Welcome Text with Name from Form
function setWelcomeName(name) {
  let welcomeText = document.getElementById("welcome-text");
  if (name && welcomeText) {
    welcomeText.innerText = `Hi ${name}, Welcome To Website`;
  }
}

// Form Validation & Show Result
document.addEventListener("DOMContentLoaded", () => {
  const form = document.getElementById("contactForm");

  if (form) {
    form.addEventListener("submit", function (e) {
      e.preventDefault();

      let name = document.getElementById("name").value.trim();
      let email = document.getElementById("email").value.trim();
      let phone = document.getElementById("phone").value.trim();
      let message = document.getElementById("messageInput").value.trim();

      if (!name || !email || !phone || !message) {
        alert("Semua field harus diisi!");
        return;
      }

      // Update Welcome Text
      setWelcomeName(name);

      // Tampilkan hasil di formResult
      document.getElementById("resName").innerText = name;
      document.getElementById("resEmail").innerText = email;
      document.getElementById("resPhone").innerText = phone;
      document.getElementById("resMessage").innerText = message;
    });
  }
});
