const menu = document.querySelector(".menu-toggle");
const nav = document.querySelector(".nav-links");

menu.onclick = () => {
  nav.classList.toggle("active");
}

const faqQuestions = document.querySelectorAll(".faq-question");

faqQuestions.forEach(question => {
question.addEventListener("click", () => {

const answer = question.nextElementSibling;

if(answer.style.display === "block"){
answer.style.display = "none";
}else{
answer.style.display = "block";
}

});
});




document.getElementById("loginForm").addEventListener("submit", function(e){

e.preventDefault();

let email = document.getElementById("email").value;
let password = document.getElementById("password").value;

if(email && password){

alert("Login Successful");

// redirect to homepage
window.location.href = "index.html";

}else{

alert("Please enter email and password");

}

});