// ---- Edit this to the real owner email ----
var OWNER_EMAIL = "hello@whimmsy.in";
var q = new URLSearchParams(location.search);
// mobile nav
var burger = document.querySelector(".burger"), ul = document.querySelector("nav ul");
burger.addEventListener("click", function () {
  var o = ul.classList.toggle("open"); burger.setAttribute("aria-expanded", o);
});
// scroll reveal
var io = "IntersectionObserver" in window ? new IntersectionObserver(function (es) {
  es.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); } });
}, { threshold: .1 }) : null;
document.querySelectorAll(".reveal").forEach(function (el) { io ? io.observe(el) : el.classList.add("in"); });
// collection filter
var btns = document.querySelectorAll(".filters button");
function filter(f) {
  var n = 0;
  btns.forEach(function (b) { b.classList.toggle("on", b.dataset.f === f); });
  document.querySelectorAll("#products .card").forEach(function (c) {
    var show = f === "all" || c.dataset.cat === f; c.style.display = show ? "" : "none"; if (show) n++;
  });
  var e = document.getElementById("empty"); if (e) e.classList.toggle("show", n === 0);
}
if (btns.length) {
  btns.forEach(function (b) { b.addEventListener("click", function () { filter(b.dataset.f); }); });
  filter(q.get("cat") || "all");
}
// contact form
var form = document.getElementById("contactForm");
if (form) {
  if (q.get("topic")) document.getElementById("topic").value = q.get("topic");
  if (q.get("product")) document.getElementById("message").value = "Hi! I'd like to know more about: " + q.get("product").replace(/-/g, " ") + ".";
  form.addEventListener("submit", function (ev) {
    ev.preventDefault();
    var m = document.getElementById("formMsg"), n = form.name.value.trim(), em = form.email.value.trim(), ms = form.message.value.trim();
    m.classList.add("show");
    if (!n || !/^\S+@\S+\.\S+$/.test(em) || !ms) { m.textContent = "Please fill in your name, a valid email and a message."; return; }
    var t = document.getElementById("topic").selectedOptions[0].text;
    location.href = "mailto:" + OWNER_EMAIL + "?subject=" + encodeURIComponent("Whimmsy enquiry: " + t) +
      "&body=" + encodeURIComponent(ms + "\n\n- " + n + " (" + em + ")");
    m.textContent = "Thanks, " + n + "! Your email app should open with the message ready.";
  });
}
