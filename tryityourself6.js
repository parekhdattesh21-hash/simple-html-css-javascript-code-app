alert("Welcome to Online Book Store");

function changeHeading() {
    document.getElementById("heading").innerHTML = "MCA Digital Library";
}
function showBooks() {
    var books = document.getElementsByClassName("book");

    books[0].innerHTML = "Java Programming";
    books[1].innerHTML = "Python Programming";
    books[2].innerHTML = "Web Development";
}
function favouriteBooks() {
    var books = document.getElementsByClassName("book");

    books[0].innerHTML = "Java Programming";
    books[1].innerHTML = "Python Programming";
    books[2].innerHTML = "Web Development";

    for (var i = 0; i < books.length; i++) {
        books[i].style.color = "blue";
    }

    document.getElementById("bookList").innerHTML =
        "Java Programming, Python Programming, Web Development";

    document.getElementById("total").innerHTML =
        "Total Books: " + books.length;
}
function searchBook() {
    var book = document.getElementById("search").value;

    document.getElementById("searchResult").innerHTML = "Typed Book Name: " + book;

    document.getElementById("characters").innerHTML = "Characters Entered: " + book.length;
}
function showCategory() {
    var category = document.getElementById("category").value;

    document.getElementById("categoryResult").innerHTML = "Selected Category: " + category;
}
function changeColor() {
    document.getElementById("card").style.backgroundColor = "yellow";
}

function restoreColor() {
    document.getElementById("card").style.backgroundColor = "lightblue";
}
function changeBorder() {
    document.getElementById("name").style.borderColor = "blue";
}

function restoreBorder() {
    document.getElementById("name").style.borderColor = "gray";
}

function submitForm() {
    var name = document.getElementById("name").value.trim();
    var email = document.getElementById("email").value.trim();

    if (name == "" || email == "") {
        document.getElementById("message").innerHTML = "Please fill all fields";
    } else {
        document.getElementById("message").innerHTML = "Enquiry Submitted Successfully";
    }

    return false;
}
