const Modal = document.getElementById("myModal");
const ModalText = document.getElementById("modal-text");

const showModal = (text) => {
  ModalText.innerText = text;
  Modal.style.display = "flex";
};
const removeModal = () => {
  Modal.style.display = "none";
};
const closeHandler = (event) => {
  if (event.target === Modal) {
    Modal.style.display = "none";
  }
};
export { showModal, removeModal, closeHandler };
