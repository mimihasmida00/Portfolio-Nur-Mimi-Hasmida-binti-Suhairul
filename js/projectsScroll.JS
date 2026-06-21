const contents = document.querySelectorAll(".project-content");

const observer = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add("show");
    }
  });
}, {
  threshold: 0.5
});

contents.forEach(el => observer.observe(el));