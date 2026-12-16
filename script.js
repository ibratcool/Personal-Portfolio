const $ = (s) => document.querySelector(s);

$("#menu").addEventListener("click", () => {
  const open = $("nav").classList.toggle("open");
  $("#menu").setAttribute("aria-expanded", open);
});

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && $("nav").classList.contains("open")) {
    $("nav").classList.remove("open");
    $("#menu").setAttribute("aria-expanded", "false");
  }
});

if ($("#value")) {
  let count = 0;
  const set = (n) => {
    count = Math.max(0, n);
    $("#value").textContent = count;
    $("#dec").disabled = $("#reset").disabled = count === 0;
  };
  $("#inc").onclick = () => set(count + 1);
  $("#dec").onclick = () => set(count - 1);
  $("#reset").onclick = () => set(0);
}

// Belgilar sanovchi (Men haqimda)
if ($("#text")) {
  $("#text").oninput = (e) => {
    $("#length").textContent = e.target.value.length;
  };
}

// Forma (Kontakt)
if ($("#form")) {
  $("#form").onsubmit = (e) => {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    const subject = encodeURIComponent(data.get("subject") || "Portfolio orqali xabar");
    const body = encodeURIComponent(
      `Ism: ${data.get("name")}\nEmail: ${data.get("email")}\n\n${data.get("message")}`,
    );
    $("#status").textContent = "Pochta ilovangiz ochilmoqda...";
    window.location.href =
      `mailto:ibratabdusalomov3@gmail.com?subject=${subject}&body=${body}`;
  };
}
