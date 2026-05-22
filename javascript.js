document.getElementById("contact-form").addEventListener("submit", function(e){
    e.preventDefault();

    let name = document.getElementById("name").value.trim();
    let email = document.getElementById("email").value.trim();
    let phone = document.getElementById("phone").value.trim();
    let subject = document.getElementById("subject").value;
    let message = document.getElementById("message").value.trim();

    if(name === ""){
        alert("Name required ");
        return;
    }

    if(email === ""){
        alert("Email required ");
        return;
    }

    if(!email.includes("@")){
        alert("ENTER VALID EMAIL");
        return;
         }


    if(phone === ""){
        alert("Phone number required hai");
        return;
    }

    if(subject === ""){
        alert("Subject select karo");
        return;
    }

    if(message === ""){
        alert("Message likho");
        return;
    }

    alert(" Congratulations! Form successfully submit! 🚀");
});