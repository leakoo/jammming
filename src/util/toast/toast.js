import "./toast.css";

const toast = (text) => {

  let container = document.querySelector(".toast-container");
  if (!container) {
    container = document.createElement("div");
    container.className = "toast-container";
    document.body.appendChild(container);
  }

  const p = document.createElement("p");
  p.className = "toast";
  p.textContent = text;
  container.appendChild(p);

  setTimeout(() => {
    p.classList.add("hide");
    setTimeout(() => p.remove(), 300);
  }, 3000);

};

export default toast;