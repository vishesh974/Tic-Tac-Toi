let boxes = document.querySelectorAll(".box");
let resetbtn = document.querySelector("#reset");
let newbtn = document.querySelector("#new");
let msg = document.querySelector(".idmseges");
let msgcontainer = document.querySelector(".msg-container");
let turnO = true; //player 1

const winpatterns = [
  [0, 1, 2],
  [0, 3, 6],
  [0, 4, 8],
  [1, 4, 7],
  [2, 5, 8],
  [2, 4, 6],
  [3, 4, 5],
  [6, 7, 8],
];

const resetgame = () => {
  trueO = true;
  enabledbtn();
  msgcontainer.classList.add("hide");
};

boxes.forEach((box) => {
  box.addEventListener("click", () => {
    if (turnO) {
      box.innerText = "O";
      turnO = false;
    } else {
      box.innerText = "X";
      turnO = true;
    }
    box.disabled = true;

    checkwinner();
  });
});

const disabledbtn = () => {
  for (let box of boxes) {
    box.disabled = ture;
  }
};

const enabledbtn = () => {
  for (let box of boxes) {
    box.disabled = false;
    box.innerText = "";
  }
};

const showwinner = (WINNER) => {
  msg.innerText = `Congratulation Winner is ${WINNER}`;
  msgcontainer.classList.remove("hide");
  disabledbtn();
};

const checkwinner = () => {
  for (let pattern of winpatterns) {
    let position1val = boxes[pattern[0]].innerText;
    let position2val = boxes[pattern[1]].innerText;
    let position3val = boxes[pattern[2]].innerText;

    if (position1val != "" && position2val != "" && position3val != "") {
      if (position1val === position2val && position2val === position3val) {
        showwinner(position1val);
      }
    }
  }
};

newbtn.addEventListener("click", resetgame);
resetbtn.addEventListener("click", resetgame);
