function togglePassword() {
    let pass = document.getElementById("password");
    let btn = document.getElementById("btn");

    if (pass.type === "password") {
        pass.type = "text";
        btn.innerText = "Hide";
    } else {
        pass.type = "password";
        btn.innerText = "Show"; 
    }
}
