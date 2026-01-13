(function () {
  emailjs.init("uGXvsvRqBRphph3i0"); // 🔴 replace
})();

const form = document.getElementById("consultation-form");
const statusText = document.getElementById("form-status");
const button = form.querySelector("button");

form.addEventListener("submit", function (e) {
  e.preventDefault();

  statusText.textContent = "Sending...";
  button.disabled = true;

  emailjs.sendForm(
    "service_lavhg4q",   // 🔴 replace
    "template_yk70y1v",  // 🔴 replace
    form
  )
  .then(() => {
    statusText.textContent = "✅ Consultation sent successfully!";
    statusText.style.color = "green";
    form.reset();
    button.disabled = false;
  })
  .catch(() => {
    statusText.textContent = "❌ Failed to send. Please try again.";
    statusText.style.color = "red";
    button.disabled = false;
  });
});

uGXvsvRqBRphph3i0
service_lavhg4q
template_yk70y1v