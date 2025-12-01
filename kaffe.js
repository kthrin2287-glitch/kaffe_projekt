document.getElementById('contactForm').addEventListener('submit', function(e) {
  e.preventDefault();
  // Enkel validering
  var name = document.getElementById('name').value.trim();
  var email = document.getElementById('email').value.trim();
  var message = document.getElementById('message').value.trim();
  var status = document.getElementById('formStatus');

  if (name.length < 2) {
    status.textContent = "Ange ett giltigt namn.";
    status.style.color = "#D7263D"; // ljusröd text
    return;
  }
  if (!email.includes('@') || !email.includes('.')) {
    status.textContent = "Ange en giltig e-postadress.";
    status.style.color = "#D7263D";
    return;
  }
  if (message.length < 5) {
    status.textContent = "Skriv ett meddelande (minst 5 tecken).";
    status.style.color = "#D7263D";
    return;
  }

  status.textContent = "Tack för ditt meddelande!";
  status.style.color = "#297373"; // mörkgrön text
  this.reset();
});

