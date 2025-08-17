 // Show a welcome message when the page loads
window.onload = function() {
  alert("Welcome to Ridhora Village Website!");
};

// Smooth scrolling for navigation links
document.addEventListener("DOMContentLoaded", function () {
  const links = document.querySelectorAll("nav a");

  links.forEach(link => {
    link.addEventListener("click", function (e) {
      e.preventDefault();
      const targetId = this.getAttribute("href").substring(1);
      const targetElement = document.getElementById(targetId);

      window.scrollTo({
        top: targetElement.offsetTop - 60, // adjust for
