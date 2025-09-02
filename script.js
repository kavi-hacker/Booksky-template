// selecting popup-box and popup-overlay & add-popup-btn

var popupoverlay = document.querySelector(".popup-overlay");
var popupbox = document.querySelector(".popup-box");
var addpopupbtn = document.getElementById("add-on");



addpopupbtn.addEventListener("click", function(){
    popupbox.style.display="block";
    popupoverlay.style.display="block";
})

//selecting cancel btn:

var cancelbtn = document.getElementById("cancel-popup");
 cancelbtn.addEventListener("click", function(event){
    event.preventDefault()
    popupbox.style.display="none";
    popupoverlay.style.display="none";
 })

 //selecting container, add-book, book-title-input, book-author-input, book-description-input:

 var container = document.querySelector(".container");
 var addbook = document.getElementById("add-book");
 var booktitle = document.getElementById("book-title-input");
 var bookauthor = document.getElementById("book-author-input");
 var bookdesc = document.getElementById("book-description-input");

 addbook.addEventListener("click", function(event){
    event.preventDefault();
    var div = document.createElement("div");
    div.setAttribute("class","book-cont");
    div.innerHTML=`<h2>${booktitle.value}</h2>
    <h5>${bookauthor.value}</h5>
    <p>${bookdesc.value}</p>
    <button class="del">Delete</button>`;
    container.append(div);
    popupbox.style.display="none";
    popupoverlay.style.display="none";

 })

   // Select all delete buttons
 container.addEventListener("click", function (e) {
  if (e.target && e.target.classList.contains("del")) {
    e.target.closest(".book-cont").remove();
  }
});