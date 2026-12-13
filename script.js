const $ = (s) => document.querySelector(s);

$("#menu").addEventListener("click", () => {
  const open = $("nav").classList.toggle("open");
  $("#menu").setAttribute("aria-expanded", open);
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
    $("#status").textContent =
      "Forma hali serverga ulanmagan, xabar yuborilmadi.";
  };
}
