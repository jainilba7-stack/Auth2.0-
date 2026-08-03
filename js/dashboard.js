const user = JSON.parse(localStorage.getItem("user"));

if (!user) {

    alert("Login Required");
    window.location.href = "login.html";
}

document.getElementById("welcomeText").innerText =
    `Welcome ${user.fullname} 👋`;

document.getElementById("fullname").innerText =
    user.fullname;

document.getElementById("username").innerText =
    user.username;

document.getElementById("email").innerText =
    user.email;

document.getElementById("logoutBtn")
    .addEventListener("click", () => {

        const result = confirm("Are you sure you want to logout?");

        if (result) {

            localStorage.removeItem("user");
            localStorage.removeItem("accessToken");

            window.location.href = "login.html";
        }

    });