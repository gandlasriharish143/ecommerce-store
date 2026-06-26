function login() {

    let username = document.getElementById("username").value;
    let password = document.getElementById("password").value;

    if(username === "admin" && password === "admin123"){
        localStorage.setItem("role","admin");
        window.location.href = "index.html";
    }
    else if(username === "user" && password === "user123"){
        localStorage.setItem("role","user");
        window.location.href = "index.html";
    }
    else{
        alert("Invalid Login");
    }
}