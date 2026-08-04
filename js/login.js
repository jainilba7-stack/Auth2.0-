const loginForm = document.getElementById("loginForm");

loginForm.addEventListener("submit", async (e) => {

    e.preventDefault();

    const email = document.getElementById("email").value.trim();
    const password = document.getElementById("password").value.trim();

    if (!email || !password) {

        alert("Please fill all the fields.");
        return;
    }

    const button = loginForm.querySelector("button");

    button.disabled = true;
    button.innerHTML = "Logging In...";

    try {

        const response = await fetch(`${BASE_URL}/login`, {

            method: "POST",

            headers: {
                "Content-Type": "application/json"
            },

            credentials: "include",

            body: JSON.stringify({
                email,
                password
            })

        });

        const data = await response.json();

        if (response.ok) {

            if (data.data?.accessToken) {
                localStorage.setItem("accessToken", data.data.accessToken);
            }

            if (data.data?.user) {
                localStorage.setItem("user", JSON.stringify(data.data.user));
            }

            alert(`Login Successful \nWelcome ${data.data?.user?.fullName || ""}`);

            window.location.href = "index.html";

        } else {

            alert(`Login Failed\n${data.message}`);

        }

    } catch (error) {

        console.error(error);

        alert("Server Error: Unable to connect with the server.");

    } finally {

        button.disabled = false;
        button.innerHTML = "Login";

    }

});