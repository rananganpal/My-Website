function loginUser() {
    // You can add real validation if you want
    let user = document.getElementById("username").value;
    let pass = document.getElementById("password").value;

    if (user === "" || pass === "") {
        alert("Please enter username & password!");
        return;
    }

    // Open new page after login
    window.location.href = "game.html";
}