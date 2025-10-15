let popupoverlay = document.querySelector(".popup-overlay");
let popupbox = document.querySelector(".popup-box");
let popupbutton = document.getElementById("add-popup-button");
let cancelpopup = document.getElementById("cancel-popup");
let addbook = document.getElementById("add-book");
let booklist = document.querySelector(".book-list");

let booktitleinput = document.getElementById("book-title-input");
let bookauthorinput = document.getElementById("book-author-input");
let bookdescriptioninput = document.getElementById("book-description-input");

popupbutton.addEventListener("click", function () {
  popupoverlay.style.display = "block";
  popupbox.style.display = "block";
});

cancelpopup.addEventListener("click", function () {
  popupoverlay.style.display = "none";
  popupbox.style.display = "none";
});

addbook.addEventListener("click", function (event) {
  event.preventDefault();

  if (
    booktitleinput.value.trim() === "" ||
    bookauthorinput.value.trim() === "" ||
    bookdescriptioninput.value.trim() === ""
  ) {
    alert("Please fill all fields!");
    return;
  }

  let div = document.createElement("div");
  div.classList.add("book-container");
  div.innerHTML = `
    <h2>${booktitleinput.value}</h2>
    <h5>${bookauthorinput.value}</h5>
    <p class="desc">${bookdescriptioninput.value}</p>
    <button class="delete-btn">Delete</button>
  `;

  booklist.append(div);

  popupoverlay.style.display = "none";
  popupbox.style.display = "none";

  booktitleinput.value = "";
  bookauthorinput.value = "";
  bookdescriptioninput.value = "";
});

booklist.addEventListener("click", function (event) {
  if (event.target.classList.contains("delete-btn")) {
    event.target.parentElement.remove();
  }
});
