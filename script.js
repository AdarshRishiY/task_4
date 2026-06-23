document.getElementById("myForm").addEventListener("submit", function(e){

    e.preventDefault();

    let name = document.getElementById("name").value.trim();
    let email = document.getElementById("email").value.trim();
    let phone = document.getElementById("phone").value.trim();
    let message = document.getElementById("message").value.trim();

    let emailPattern = /^[^ ]+@[^ ]+\.[a-z]{2,3}$/;

    if(name === ""){
        alert("Name is required");
        return;
    }

    if(!email.match(emailPattern)){
        alert("Enter valid email");
        return;
    }

    if(phone.length !== 10 || isNaN(phone)){
        alert("Enter valid 10-digit phone number");
        return;
    }

    if(message === ""){
        alert("Message cannot be empty");
        return;
    }

    alert("Form Submitted Successfully!");

});