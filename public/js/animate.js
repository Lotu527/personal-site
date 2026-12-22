function animate() {
  const animateElements = document.querySelectorAll('.animate')

  animateElements.forEach((element, index) => {
    setTimeout(() => {
      element.classList.add('show')
    }, index * 150)
  });
}

if (document.readyState === "loading") {
  document.addEventListener("DOMContentLoaded", animate)
} else {
  animate()
}
document.addEventListener("astro:after-swap", animate)
