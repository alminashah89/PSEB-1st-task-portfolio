// ===== ABOUT SECTION TABS =====
const tabButtons = document.querySelectorAll(".tab-btn");
const tabContents = document.querySelectorAll(".tab-content");

tabButtons.forEach((button) => {
    button.addEventListener("click", () => {
        
        // Remove active from all buttons
        tabButtons.forEach(btn => btn.classList.remove("active"));

        // Remove active from all tab contents
        tabContents.forEach(content => content.classList.remove("active"));

        // Add active to clicked button
        button.classList.add("active");

        // Show the related tab content
        const tabId = button.getAttribute("data-tab");
        document.getElementById(tabId).classList.add("active");
    });
});

// SHRINK HEADER ON SCROLL
window.addEventListener('scroll', () => {
  const navbar = document.querySelector('.navbar');
  if(window.scrollY > 50){
    navbar.style.padding = '15px 80px';
    navbar.style.background = 'rgba(0,0,0,0.95)';
  } else {
    navbar.style.padding = '25px 80px';
    navbar.style.background = 'rgba(0,0,0,0.95)';
  }
});
