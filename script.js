document.documentElement.classList.add("js");
const io = new IntersectionObserver(list => list.forEach(e => {
  if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); }
}), {threshold: .1});
document.querySelectorAll(".rv").forEach(el => io.observe(el));
const nav = document.querySelector("nav");
document.getElementById("menu").onclick = () => nav.classList.toggle("open");
const form = document.getElementById("form");
if (form) form.onsubmit = e => {
  e.preventDefault();
  const f = new FormData(form);
  const msg = `Name: ${f.get("n")}\nPhone: ${f.get("p")}\nService: ${f.get("s")}\nRequirement: ${f.get("m")}`;
  window.open("https://wa.me/917455027538?text=" + encodeURIComponent(msg), "_blank");
};
