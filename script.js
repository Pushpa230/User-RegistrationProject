document.getElementById("regForm").addEventListener("submit", function(e) {
  e.preventDefault();

  let name = document.getElementById("name").value.trim();
  let email = document.getElementById("email").value.trim();
  let password = document.getElementById("password").value.trim();
  let gender = document.getElementById("gender").value;
  let age = document.getElementById("age").value;

  if (!name || !email || !password || !gender || !age) {
    alert("All fields are required!");
    return;
  }

  let userData = {
    name,
    email,
    password,
    gender,
    age
  };

  let users = JSON.parse(localStorage.getItem("users")) || [];

  let xhr = new XMLHttpRequest();
  xhr.open("POST", "https://jsonplaceholder.typicode.com/posts", true);
  xhr.setRequestHeader("Content-Type", "application/json");

  xhr.onload = function () {
    users.push(userData);
    localStorage.setItem("users", JSON.stringify(users));

    document.getElementById("msg").innerText = "Registration Successful!";

    document.getElementById("regForm").reset();

    setTimeout(() => {
      window.location.href = "list.html";
    }, 1500);
  };

  xhr.send(JSON.stringify(userData));
});