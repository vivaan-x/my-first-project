const pages = [...document.querySelectorAll(".book-page")];
const controls = [...document.querySelectorAll("[data-direction]")];
const dots = [...document.querySelectorAll("[data-page-target]")];
const book = document.querySelector(".book");
let currentPage = 0;
let isTurning = false;

function showPage(nextPage, direction = "next") {
  if (isTurning || nextPage === currentPage || nextPage < 0 || nextPage >= pages.length) {
    return;
  }

  isTurning = true;
  const outgoing = pages[currentPage];
  const incoming = pages[nextPage];

  book.dataset.turning = direction;
  outgoing.classList.remove("is-active", "turn-in-next", "turn-in-prev");
  outgoing.classList.add(direction === "next" ? "turn-out-next" : "turn-out-prev");

  incoming.classList.remove("turn-out-next", "turn-out-prev");
  incoming.classList.add("is-active", direction === "next" ? "turn-in-next" : "turn-in-prev");

  dots[currentPage].classList.remove("is-active");
  dots[nextPage].classList.add("is-active");
  currentPage = nextPage;

  window.setTimeout(() => {
    pages.forEach((page, index) => {
      if (index !== currentPage) {
        page.classList.remove("is-active", "turn-out-next", "turn-out-prev", "turn-in-next", "turn-in-prev");
      }
    });
    book.removeAttribute("data-turning");
    isTurning = false;
  }, 720);
}

controls.forEach((button) => {
  button.addEventListener("click", () => {
    const direction = button.dataset.direction;
    const nextPage = direction === "next" ? currentPage + 1 : currentPage - 1;
    showPage(nextPage, direction);
  });
});

dots.forEach((dot) => {
  dot.addEventListener("click", () => {
    const nextPage = Number(dot.dataset.pageTarget);
    showPage(nextPage, nextPage > currentPage ? "next" : "prev");
  });
});
