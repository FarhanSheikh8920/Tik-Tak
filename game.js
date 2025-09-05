//boxes functions
let boxes = document.querySelectorAll(".box");
let reset = document.querySelector("#reset");

let turn = "x"; // true: X, false: O
const winPattern = [
  [0, 1, 2], [3, 4, 5], [6, 7, 8],
  [0, 3, 6], [1, 4, 7], [2, 5, 8],
  [0, 4, 8], [2, 4, 6]
];

boxes.forEach((box) => {
  box.addEventListener("click", () => {
    if (turn) {
      box.innerText = 'x';
      turn = false;
    }
    else {
      box.innerText = 'o';
      turn = true;
    }
    box.disabled = "true";
    cheakwinner();
  })
})
const cheakwinner = () => {
  for (pattern of winPattern) {
    console.log(pattern[0], pattern[1], pattern[2]);
    let pos1 = boxes[pattern[0]].innerText;
    let pos2 = boxes[pattern[1]].innerText;
    let pos3 = boxes[pattern[2]].innerText;
    if (pos1 != "" && pos1 === pos2 && pos2 === pos3) {
      alert("you are winner" + pos1);
      break;
    }
  }
};
reset.addEventListener("click", () => {
  boxes.forEach((box) => {
    box.innerText = "";
    box.disabled = false;
  });
  turn = "x"; // reset turn to X
});
