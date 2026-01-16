document.querySelectorAll(".accordion-header").forEach(header => {
  header.addEventListener("click", () => {
    const isOpen = header.nextElementSibling.classList.contains("show");

    // Close all
    document.querySelectorAll(".accordion-body").forEach(body => {
      body.classList.remove("show");
      body.previousElementSibling.querySelector("span").textContent = "⌄";
    });

    // Open clicked one if it was closed
    if (!isOpen) {
      header.nextElementSibling.classList.add("show");
      header.querySelector("span").textContent = "⌃";
    }
  });
});

function scrollToGallery() {
  document.getElementById("gallery").scrollIntoView({
    behavior: "smooth"
  });
}
