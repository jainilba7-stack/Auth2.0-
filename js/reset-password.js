const resetPasswordForm = document.getElementById("resetPasswordForm");

const emailInput = document.getElementById("email");

const savedEmail = localStorage.getItem("resetEmail");

if (savedEmail) {
    emailInput.value = savedEmail;
}

resetPasswordForm.addEventListener("submit", async (e) => {

    e.preventDefault();

    const email = emailInput.value.trim();
    const otp = document.getElementById("otp").value.trim();
    const newPassword = document.getElementById("newPassword").value.trim();
    const confirmPassword = document.getElementById("confirmPassword").value.trim();

    if (!email || !otp || !newPassword || !confirmPassword) {

        alert("Please fill all fields.");
        return;
    }

    if (newPassword !== confirmPassword) {

        alert("New Password and Confirm Paassword must match.");
        return;
    }

    const button = resetPasswordForm.querySelector("button");

    button.disabled = true;
    button.innerHTML = "Resetting...";

    try {

        const response = await fetch(`${BASE_URL}/reset-password`, {

            method: "POST",

            headers: {
                "Content-Type": "application/json"
            },

            body: JSON.stringify({
                email,
                otp: Number(otp),
                newPassword
            })

        });

        const data = await response.json();

        if (response.ok) {

            localStorage.removeItem("resetEmail");

            alert(`Password Reset successful \n${data.message}`);

            window.location.href = "login.html";

        } else {

            alert(`Reset Failed\n${data.message}`);

        }

    } catch (error) {

        console.error(error);

        alert("Server Error: Unable to connect to the server.");

    } finally {

        button.disabled = false;
        button.innerHTML = "Reset Password";

    }

});