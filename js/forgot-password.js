const forgotPasswordForm = document.getElementById("forgotPasswordForm");

forgotPasswordForm.addEventListener("submit", async (e) => {

    e.preventDefault();

    const email = document.getElementById("email").value.trim();

    if (!email) {

        alert("Please enter your registered email.");
        return;
    }

    const button = forgotPasswordForm.querySelector("button");

    button.disabled = true;
    button.innerHTML = "Sending OTP...";

    try {

        const response = await fetch(`${BASE_URL}/forgot-password`, {

            method: "POST",

            headers: {
                "Content-Type": "application/json"
            },

            body: JSON.stringify({
                email
            })

        });

        const data = await response.json();

        if (response.ok) {

            localStorage.setItem("resetEmail", email);

            alert(`OTP Sent Successfully\n${data.message}`);

            window.location.href = "reset-password.html";

        } else {

            alert(`Failed\n${data.message}`);

        }

    } catch (error) {

        console.error(error);

        alert("Server Error: Unable to connect with server.");

    } finally {

        button.disabled = false;
        button.innerHTML = "Send OTP";

    }

});