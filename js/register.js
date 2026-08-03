const registerForm = document.getElementById("registerForm");

registerForm.addEventListener("submit", async (e) => {

    e.preventDefault();

    const fullname = document.getElementById("fullname").value.trim();
    const username = document.getElementById("username").value.trim();
    const email = document.getElementById("email").value.trim();
    const password = document.getElementById("password").value.trim();

    if (!fullname || !username || !email || !password) {

        alert("Please fill all the fields.");
        return;
    }

    const button = registerForm.querySelector("button");

    button.disabled = true;
    button.innerHTML = "Creating Account...";

    try {

        const response = await fetch(`${BASE_URL}/register`, {

            method: "POST",

            headers: {
                "Content-Type": "application/json"
            },

            body: JSON.stringify({
                fullname,
                username,
                email,
                password
            })

        });

        const data = await response.json();

        if (response.ok) {

            alert(`Registration Successful 🎉\n${data.message}`);

            localStorage.setItem("email", email);

            window.location.href = "verify-otp.html";

        } else {

            alert(`Registration Failed\n${data.message}`);

        }

    } catch (error) {

        console.log(error);

        alert("Server Error: Unable to connect with the server.");

    } finally {

        button.disabled = false;
        button.innerHTML = "Register";

    }

});