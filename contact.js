const form = document.getElementById("contactForm");
const nameInput = document.getElementById("name");
const emailInput = document.getElementById("email");
const messageInput = document.getElementById("message");

const nameError = document.getElementById("nameError");
const emailError = document.getElementById("emailError");
const messageError = document.getElementById("messageError");
const successMsg = document.getElementById("successMsg");
const charCount = document.getElementById("charCount");

messageInput.addEventListener("input", () => {
    charCount.textContent = messageInput.value.length + " / 200";
});

form.addEventListener("submit", function(e){
    e.preventDefault();

    let valid = true;

    nameError.textContent = "";
    emailError.textContent = "";
    messageError.textContent = "";
    successMsg.style.display = "none";

    if(nameInput.value.trim().length < 3){
        nameError.textContent = "Name must be at least 3 characters";
        valid = false;
    }

    const emailPattern = /^[^ ]+@[^ ]+\.[a-z]{2,3}$/;
    if(!emailInput.value.match(emailPattern)){
        emailError.textContent = "Enter valid email address";
        valid = false;
    }

    if(messageInput.value.trim().length < 10){
        messageError.textContent = "Message must be at least 10 characters";
        valid = false;
    }

    if(valid){
        successMsg.style.display = "block";
        form.reset();
        charCount.textContent = "0 / 200";
    }
});

