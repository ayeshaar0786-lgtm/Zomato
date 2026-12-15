/* ---------- 1. FOOD SEARCH (filters the "Popular food items" list) ---------- */
const searchBar = document.querySelector(".search-bar");
const searchInput = document.querySelector(".restaurant-field input");
const foodItems = document.querySelectorAll("#food-list .directory-grid span");
const foodGrid = document.querySelector("#food-list .directory-grid");
 
// message shown when nothing matches
const noResult = document.createElement("p");
noResult.className = "section-intro";
noResult.textContent = "No dish found. Try another name, like pizza or biryani.";
noResult.hidden = true;
foodGrid.after(noResult);
 
function filterFood() {
  const query = searchInput.value.trim().toLowerCase();
  let visible = 0;
 
  foodItems.forEach(item => {
    const match = item.textContent.toLowerCase().includes(query);
    item.style.display = match ? "" : "none";
    if (match) visible++;
  });
 
  noResult.hidden = visible > 0;
}
 
// filter while typing
searchInput.addEventListener("input", filterFood);
 
// on Enter: filter and scroll to the food list
searchBar.addEventListener("submit", event => {
  event.preventDefault();
  filterFood();
  document.getElementById("food-list").scrollIntoView({ behavior: "smooth" });
});
 
/* ---------- 2. APP FORM (email or phone check) ---------- */
const appForm = document.querySelector(".app-form");
const contactInput = document.getElementById("contact");
const shareButton = appForm.querySelector("button");
const formNote = document.querySelector(".form-note");
 
function isValidContact(value) {
  const email = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  const phone = value.replace(/[\s-]/g, "");          // spaces and dashes hata do
  const phonePattern = /^(\+92|0)?3\d{9}$/;            // Pakistani mobile: 03XXXXXXXXX
  return email.test(value) || phonePattern.test(phone);
}
 
function showMessage(text, color) {
  formNote.textContent = text;
  formNote.style.color = color;
}
 
function handleShare(event) {
  if (event) event.preventDefault();
  const value = contactInput.value.trim();
 
  if (value === "") {
    showMessage("Please enter your email address or phone number.", "#b3261e");
  } else if (!isValidContact(value)) {
    showMessage("Enter a valid email (name@mail.com) or phone (03XXXXXXXXX).", "#b3261e");
  } else {
    showMessage("Done! App link sent to " + value + " (demo only, nothing is really sent).", "#1b7a3d");
    contactInput.value = "";
  }
}
 
shareButton.addEventListener("click", handleShare);
appForm.addEventListener("submit", handleShare);   // Enter key bhi chale
 
/* ---------- 3. NAVBAR: highlight the section you are viewing ---------- */
const navLinks = document.querySelectorAll(".nav-links a");
const sections = [...navLinks].map(link => document.querySelector(link.getAttribute("href")));
 
window.addEventListener("scroll", () => {
  const y = window.scrollY + 200;
  sections.forEach((section, i) => {
    const inView = section && section.offsetTop <= y && section.offsetTop + section.offsetHeight > y;
    navLinks[i].style.fontWeight = inView ? "700" : "400";
  });
});
 