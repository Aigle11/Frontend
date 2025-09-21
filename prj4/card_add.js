

const inputs = document.querySelectorAll("#img, #name, #cost, #description");
const labels = document.querySelectorAll("#label");



inputs.forEach((input, i) => {
  labels.forEach((label, ind) => {
    if (i === ind) {
      inputs[i].addEventListener("focus", () => {
        labels[ind].style.display = "block";
      });
      inputs[i].addEventListener("blur", () => {
        labels[ind].style.display = "none";
      });
    }
  });
});



