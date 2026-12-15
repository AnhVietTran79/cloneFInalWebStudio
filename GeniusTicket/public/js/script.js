// Source:
const iconClose = document.querySelector('.icon-close');


//Image slider
const slides = document.querySelectorAll(".slides img");
let slideIndex = 1;
let intervalId = null;

document.addEventListener("DOMContentLoaded", initializeSlider);

function initializeSlider(){
    if(slides.length > 0){
        slides[slideIndex].classList.add("displaySlide");
        intervalId = setInterval(nextSlide, 5000);
    }
}

function showSlide(index){
    if(index >= slides.length){
        slideIndex = 0;
    }
    else if(index < 0){
        slideIndex = slides.length - 1;
    }

    slides.forEach(slide => {
        slide.classList.remove("displaySlide");
    });
    slides[slideIndex].classList.add("displaySlide");
}

function prevSlide(){
    clearInterval(intervalId);
    slideIndex--;
    showSlide(slideIndex);
}

function nextSlide(){
    slideIndex++;
    showSlide(slideIndex);
}



//View password function
const logInputField = document.getElementById('logPassword');
const logInputIcon= document.getElementById('log-pass-icon');
const regInputField = document.getElementById('regPassword');
const regInputIcon= document.getElementById('reg-pass-icon');

function myLogPassword() {
    if(logInputField.type === "password") {
        logInputField.type = "text";
        logInputIcon.name = "eye";
        logInputIcon.style.cursor = "pointer";
    }
    else{
        logInputField.type = "password";
        logInputIcon.name = "eye-off";
        logInputIcon.style.cursor = "pointer";
    }
}

function myRegPassword() {
    if(regInputField.type === "password") {
        regInputField.type = "text";
        regInputIcon.name = "eye";
        regInputIcon.style.cursor = "pointer";
    }
    else{
        regInputField.type = "password";
        regInputIcon.name = "eye-off";
        regInputIcon.style.cursor = "pointer";
    }
}

function changeIcon(value){
    if(value.length > 0){
        logInputIcon.name = "eye";
        regInputIcon.name = "eye";
    } else {
        logInputIcon.name = "eye-off";
        regInputIcon.name = "eye-off";
    }
}




//RESPONSIVE NAVBAR
function showSidebar() {
    document.querySelector('.side-bar').classList.add('active');
}

function hideSidebar() {
    document.querySelector('.side-bar').classList.remove('active');
}




/*PASSWORD VALIDATION*/
function validatePassword(password) {
    const errors = [];
    if (password.length < 8) {
        errors.push("Password must be at least 8 characters long.");
    }
    if (!/[a-z]/.test(password)) {
        errors.push("Password must include at least one lowercase letter.");
    }
    if (!/[A-Z]/.test(password)) {
        errors.push("Password must include at least one uppercase letter.");
    }
    if (!/\d/.test(password)) {
        errors.push("Password must include at least one number.");
    }
    if (!/[!@#$%^&*]/.test(password)) {
        errors.push("Password must include at least one special character.");
    }
    return errors;
}

document.getElementById('regPassword').addEventListener('input', function() {
    const password = this.value;
    const errors = validatePassword(password);
    const errorDiv = document.querySelector('.input-box .error');
    errorDiv.innerHTML = errors.join('<br>');
});



/*SEARCH BAR FOR FORUM*/
function search_posts() {
    let input = document.getElementById('search-posts').value
    input = input.toLowerCase();
    let x = document.getElementsByClassName('post-title');
    let y = document.getElementsByClassName('post-container');
    let z = document.getElementsByClassName('post-content-text');

    for (i = 0; i < x.length; i++) {
        if (!x[i].innerHTML.toLowerCase().includes(input) &&
        !z[i].innerHTML.toLowerCase().includes(input)) {
            y[i].style.display = "none";
        }
        else {
            y[i].style.display = "block";
        }
    }
}

/*DATE FILTER FOR FORUM*/ 
function filterByDate() {
    let inputDate = document.getElementById('filter-date').value;
    let posts = document.getElementsByClassName('post-container');

    if (!inputDate) {
        for (let i = 0; i < posts.length; i++) {
            posts[i].style.display = "block";
        }
        return;
    }

    let filterDate = new Date(inputDate);

    for (let i = 0; i < posts.length; i++) {
        let postDateStr = posts[i].getAttribute('data-date'); 
        let postDate = new Date(postDateStr); 

        let postDateOnly = postDate.toISOString().split('T')[0];
        let filterDateOnly = filterDate.toISOString().split('T')[0];

        if (postDateOnly >= filterDateOnly) {
            posts[i].style.display = "block"; 
        } else {
            posts[i].style.display = "none";
        }
    }
}