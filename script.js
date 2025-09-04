const modal = document.getElementById("modal");
const modalTitle = document.getElementById("modal-title");
const modalImage = document.getElementById("modal-image");
const modalDescription = document.getElementById("modal-description");
const closeBtn = document.querySelector(".modal-close");

document.querySelectorAll(".project--item").forEach(item => {
  const readMore = item.querySelector(".read-more");
  readMore.addEventListener("click", () => {
    modalTitle.innerText = item.querySelector("h3").innerText;
    modalImage.src = item.querySelector("img").src;
    modalDescription.innerText = item.querySelector("p").innerText;

    modal.classList.add("show");
  });
});

function closeModal() {
  modal.classList.remove("show");
}

// Close modal on clicking X
closeBtn.addEventListener("click", closeModal);

// Close modal by clicking outside content
modal.addEventListener("click", e => {
  if (e.target === modal) closeModal();
});
