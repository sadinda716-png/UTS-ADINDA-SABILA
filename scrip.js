// Fitur Pencarian sederhana
document.getElementById("searchBox").addEventListener("keyup", function () {
  const val = this.value.toLowerCase();
  document.querySelectorAll(".dokumen").forEach((d) => {
    d.style.display = d.textContent.toLowerCase().includes(val) ? "block" : "none";
  });
});
