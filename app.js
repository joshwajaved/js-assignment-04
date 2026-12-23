
=====================================================================================================
                                JAVASCRIPT ASSIGNMENT 2 (Chapters 61-80)
=====================================================================================================


--------------------- Part 1: Objects & Constructors (Chapters 61-74 - 8 Marks) ---------------------

1. Apna Profile Card (Objects): 
// var student = {
//   name: "JOSHWA",
//   course: "Web Development",
//   city: "Karachi"
// };

// console.log(student.name);
// console.log(student.course);
// console.log(student.city);
// console.log(student["name"]);
// console.log(student["course"]);
// console.log(student["city"]);

2. Ek Simple Method:
// student.greet = function () {
//   return "Hi, I am " + this.name;
// };

// console.log(student.greet());

3. Constructor Se 2 Cards:
// function Book(title, author) {
//   this.title = title;
//   this.author = author;
// }

// var book1 = new Book("JS Guide", "Mark");
// var book2 = new Book("Web Basics", "Sara");

// console.log(book1);
// console.log(book2);

4. Edit & Delete: 
// book1.author = "Mark Myers";
// book1.pages = 250;
// delete book2.author;

// console.log(book1);
// console.log(book2);


--------------------- Part 2: Safe Check (Chapter 75 - 3 Marks) ---------------------

5. Crash Se Bachao:
// var phone = {
//   brand: "Infinix",
//   ring() {
//     return "Ring!";
//   }
// };

// console.log("battery" in phone);

// if (typeof phone.ring === "function") {
//   console.log(phone.ring());
// }


--------------------- Part 3: Browser Control Mini-Lab (Chapters 76-80 - 9 Marks) ---------------------

6. URL Reader (Ch. 76):
document.getElementById("urlBtn").onclick = function () {
  document.getElementById("output").innerHTML =
    "href: " + location.href + "<br>pathname: " + location.pathname;
};

7. Reload / Redirect (Ch. 77):
// document.getElementById("reloadBtn").onclick = function () {
//   location.reload();
// };

// document.getElementById("exampleBtn").onclick = function () {
//   location.assign("https://example.com");
// };

8. Back Button (Ch. 78): 
// document.getElementById("backBtn").onclick = function () {
//   history.back();
// };

9. Popup Note (Ch. 79-80):  
// window.open("", "", "width=360,height=220") kholo aur andar 
// document.write("<h3>Batch 24 Note</h3>") likho. 
// Agar pop-up block ho to console mein "Popup blocked" print karo.
// document.getElementById("noteBtn").onclick = function () {
//   var noteWin = window.open("", "", "width=360,height=220");
//   if (!noteWin) {
//     console.log("Popup blocked");
//   } else {
//     var heading = noteWin.document.createElement("h3");
//     heading.textContent = "Batch 24 Note";
//     noteWin.document.body.appendChild(heading);
//   }
// };
