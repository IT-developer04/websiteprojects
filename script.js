document.addEventListener("DOMContentLoaded", () => {
  const form = document.getElementById("myForm");
  const button = document.getElementById("sendBtn");
  const message = document.createElement("div");
  message.id = "formMessage";
  form.after(message);

  button.addEventListener("click", () => {
    const name = document.getElementById("name").value.trim();
    const contact = document.getElementById("Contact").value.trim();
    const city = document.getElementById("city").value.trim();
    const number = document.getElementById("number").value.trim();
    const duty = document.getElementById("duty")

    if (name && contact && city && number ) {
      showMessage("✅ Successfully sent! We will contact you soon.", true);
      form.reset();
    } else {
      showMessage("❌ Please fill out all fields.", false);
    }
  });

  function showMessage(text, success) {
    message.textContent = text;
    message.style.color = success ? "#00ffcc" : "#ff4b4b";
    message.style.textAlign = "center";
    message.style.fontSize = "18px";
    message.style.marginTop = "20px";
    message.style.opacity = 1;
    message.style.animation = "fadeInMessage 0.8s forwards";
    setTimeout(() => (message.style.opacity = 0), 3000);
  }

  const style = document.createElement("style");
  style.textContent = `
    @keyframes fadeInMessage {
      0% { opacity: 0; transform: translateY(10px); }
      100% { opacity: 1; transform: translateY(0); }
    };
  document.head.appendChild(style);`
});
document.getElementById("calcBtn").addEventListener("click", function () {
  const price = Number(document.getElementById("destination").value);
  const people = Number(document.getElementById("travellers").value);

  if (people > 0) {
    const total = price * people;
    document.getElementById("totalPrice").textContent = `
      Total Cost: $ ${total.toLocaleString("en-US")};`
  } else {
    document.getElementById("totalPrice").textContent = `
      "Please enter number of travelers";`
  }
});
