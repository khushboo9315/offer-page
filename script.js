const boxes = document.querySelectorAll(".box");

boxes.forEach(box => {
  box.addEventListener("click", () => {
    boxes.forEach(b => b.classList.remove("active"));
    box.classList.add("active");
    box.querySelector("input[type='radio']").checked = true;
  });
});

// Set first box active by default
boxes[0].classList.add("active");
