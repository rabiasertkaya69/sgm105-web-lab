const button = document.getElementById("testBtn");
const mesaj = document.getElementById("mesaj");
button.addEventListener("click", () => {
  mesaj.textContent = "JavaScript başarıyla çalışıyor!";
});
