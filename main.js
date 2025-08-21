// Ro'yxatdan o'tish
const form = document.getElementById("registerForm");
if (form) {
  form.addEventListener("submit", async (e) => {
    e.preventDefault();
    const firstname = document.getElementById("firstname").value;
    const lastname = document.getElementById("lastname").value;
    const phone = document.getElementById("phone").value;

    const res = await fetch("/register", {
      method: "POST",
      headers: {"Content-Type": "application/json"},
      body: JSON.stringify({firstname, lastname, phone})
    });

    if (res.ok) {
      window.location.href = "success.html"; // muvaffaqiyat sahifasiga o'tadi
    } else {
      alert("Xatolik yuz berdi, qaytadan urinib ko‘ring.");
    }
  });
}